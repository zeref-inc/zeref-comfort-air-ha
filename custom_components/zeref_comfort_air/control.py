"""Local opt-in control. Only explicit administrator bindings can actuate outputs."""
import asyncio
from homeassistant.components import persistent_notification
import logging
import math
from datetime import datetime
from zoneinfo import ZoneInfo
import time
from datetime import timedelta

try:
    import probatio as schema
except ImportError:
    import voluptuous as schema
from homeassistant.components import websocket_api as ws
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

KEY = "zeref_comfort_air.controller"
LOG = logging.getLogger(__name__)
# metric, allowed domains, rising trigger, range
KINDS = {
    "purify": ("sensor", ("fan","switch"), True, 0, 1000),
    "vent": ("sensor", ("fan","switch"), True, 300, 10000),
    "humid": ("sensor", ("humidifier","switch"), False, 0, 100),
    "dry": ("sensor", ("humidifier","switch"), True, 0, 100),
    "light": ("sensor", ("light","switch"), False, 0, 100000),
}

def decision(kind, value, low, high, occupied):
    if kind == "light" and not occupied:
        return "off"
    if low < value < high:
        return None
    return "on" if (value >= high) == KINDS[kind][2] else "off"

class Controller:
    def __init__(self,hass):
        self.hass = hass
        self.store = Store(hass,1,KEY)
        self.rules = {}
        self.last = {}
        self.owned = {}
        self.status = {}
        self.lock = asyncio.Lock()
        self.closed = False
        self.adopted = set()
        self.stations = {}
        self.since={}
        self.paused={}
        self.journal={}
        self.previous=None
        self.alert_store=Store(hass,1,KEY+".alerts")

    async def start(self):
        self.alerts=await self.alert_store.async_load() or {}
        self.rules = await self.store.async_load() or {}
        self.stop = async_track_time_interval(self.hass,self.tick,timedelta(seconds=30))

    def identity(self,key):
        row = er.async_get(self.hass).async_get(key)
        if not row or not row.unique_id:
            raise ValueError
        return [row.platform,row.unique_id,row.device_id]

    def matches(self, entity, saved, source=True):
        current = self.identity(entity)
        if current == saved:
            return True
        # The only allowed change is an explicitly adopted measurement.
        return (source and current[0] == "zeref_comfort_air"
                and saved == ["esphome", *current[1:]]
                and (current[2], current[1]) in self.adopted)

    def validate(self,dev,rules):
        if not isinstance(dev,str) or not dev or not isinstance(rules,dict) or not rules.keys()<=KINDS.keys():
            raise ValueError
        used = {r["target"] for k,items in self.rules.items() if k!=dev for r in items.values()}
        out = {}
        for kind,r in rules.items():
            _,domains,_,lo,hi=KINDS[kind]
            if not isinstance(r,dict):
                raise ValueError
            src,dst=r["source"],r["target"]
            a,b,delay=r["low"],r["high"],r["delay"]
            if not (isinstance(src,str) and isinstance(dst,str) and src.startswith("sensor.") and dst.split(".")[0] in domains and dst not in used):
                raise ValueError
            if any(type(x) not in (int,float) or not math.isfinite(x) for x in (a,b,delay)) or not (lo<=a<b<=hi and 1<=delay<=60):
                raise ValueError
            if r.get("profile") not in ("home","quiet","custom","night"):
                raise ValueError
            item={k:r[k] for k in ("source","target","low","high","delay","profile")}
            if kind=="light":
                item["presence"]=r["presence"]
                if not item["presence"].startswith("binary_sensor."):
                    raise ValueError
            item["ids"]={k:self.identity(item[k]) for k in ("source","target","presence") if k in item}
            if any(v[0] not in ("esphome", "zeref_comfort_air") or v[2]!=dev for k,v in item["ids"].items() if k!="target"):
                raise ValueError
            if item["ids"]["target"][2]==dev:
                raise ValueError
            used.add(dst)
            out[kind]=item
        if "humid" in out and "dry" in out and (out["humid"]["high"]>=out["dry"]["low"] or
            (43 if out["humid"]["profile"]=="night" else out["humid"]["high"]) >= (57 if out["dry"]["profile"]=="night" else out["dry"]["low"])):
            raise ValueError
        return out

    def notify(self):
        issues=[]
        for dev,item in self.alerts.items():
            for idx,key in enumerate(item["sources"]):
                state=self.hass.states.get(key)
                try:
                    valid=(self.matches(key, item["ids"][idx]) and state and 0<=time.time()-state.last_reported.timestamp()<300)
                    value=float(state.state) if valid else math.nan
                except (TypeError,ValueError):
                    value=math.nan
                code=(dev,idx)
                if not math.isfinite(value) or value>=[1000,20][idx]:
                    self.since.setdefault(code,time.monotonic())
                    if time.monotonic()-self.since[code]>=300:
                        issues.append((item["name"],["CO₂","PM2.5"][idx],["≥ 1000 ppm","≥ 20 µg/m³"][idx] if math.isfinite(value) else "—"))
                else:
                    self.since.pop(code,None)
        if issues!=self.previous:
            if issues:
                persistent_notification.async_create(self.hass,"\n\n".join(f"{n} · {metric} {value}" for n,metric,value in issues),title="Zeref Home",notification_id="zeref_home")
            else:
                persistent_notification.async_dismiss(self.hass,"zeref_home")
            self.previous=issues

    async def tick(self,_):
        if self.closed or self.lock.locked():
            return
        async with self.lock:
            self.notify()
            for dev,rules in self.rules.items():
                for kind,r in rules.items():
                    if self.paused.get(dev,0)>time.time():
                        continue
                    target=r["target"]
                    prior=self.status.get(target)
                    try:
                        self.status[target]=await self.apply(kind,r,rules)
                    except Exception:
                        self.status[target]="error"
                        LOG.exception("Zeref control failed for %s",target)

                    if self.status[target]!=prior:
                        self.log(dev,target,self.status[target])

    def log(self,dev,target,status):
        rows=self.journal.setdefault(dev,[])
        rows.insert(0,[int(time.time()),target,status])
        del rows[20:]

    async def apply(self,kind,r,rules):
        if any(not self.matches(r[k], v, k!="target") for k,v in r["ids"].items()):
            return "changed"
        get=self.hass.states.get
        dst=r["target"]
        target=get(dst)
        if not target or target.state not in ("on","off"):
            return "missing"
        now=time.monotonic()
        if target.state=="off":
            self.owned.pop(dst,None)
        src=get(r["source"])
        presence=get(r["presence"]) if kind=="light" else None
        def fresh(s):
            return s and s.state not in ("unknown","unavailable") and 0<=time.time()-s.last_reported.timestamp()<300
        bad=not fresh(src) or (kind=="light" and (not presence or presence.state not in ("on","off")))
        try:
            value=float(src.state) if not bad else math.nan
        except ValueError:
            value=math.nan
        unit=src.attributes.get("unit_of_measurement","") if src else ""
        local=datetime.now(ZoneInfo(self.hass.config.time_zone))
        low,high,delay=r["low"],r["high"],r["delay"]
        if r["profile"]=="night" and (local.hour>=22 or local.hour<7):
            q={"purify":(20,30,10),"vent":(850,1100,10),"humid":(38,43,10),"dry":(57,63,15),"light":(5,30,2)}
            low,high,delay=q[kind]
        stale=not math.isfinite(value) or value<0 or unit!={"vent":"ppm","purify":"µg/m³","humid":"%","dry":"%","light":"lx"}[kind]
        if stale:
            if dst not in self.owned:
                return "missing"
            want="off"
        else:
            want=decision(kind,value,low,high,presence and presence.state=="on")
        if not want or target.state==want:
            return "stable"
        elapsed=min(now-self.last.get(dst,-1e9),time.time()-target.last_changed.timestamp())
        if elapsed<60*delay:
            return "waiting"
        opposite={"humid":"dry","dry":"humid"}.get(kind)
        if want=="on" and opposite in rules:
            other=get(rules[opposite]["target"])
            if not other or other.state!="off":
                return "waiting"
        if self.closed:
            return "waiting"
        self.last[dst]=now
        await self.hass.services.async_call(dst.split(".")[0],"turn_"+want,{"entity_id":dst},blocking=True)
        if want=="on":
            self.owned[dst]=now
        else:
            self.owned.pop(dst,None)
        return want

@ws.websocket_command({schema.Required("type"):"zeref_comfort_air/control",schema.Required("device"):str,schema.Optional("rules"):dict,schema.Optional("pause"):bool})
@ws.require_admin
@ws.async_response
async def control(hass,connection,msg):
    engine=hass.data.get(KEY)
    if not engine or engine.closed:
        connection.send_error(msg["id"],"unavailable","Zeref unavailable")
        return
    dev=msg["device"]
    async with engine.lock:
        if "pause" in msg:
            engine.paused[dev]=time.time()+3600 if msg["pause"] else 0
            engine.log(dev,"HA","paused" if msg["pause"] else "resumed")
        if "rules" in msg:
            try:
                new=engine.validate(dev,msg["rules"])
            except (ValueError,TypeError,KeyError,AttributeError,OverflowError):
                connection.send_error(msg["id"],"invalid","Invalid binding or overlapping control thresholds")
                return
            data=dict(engine.rules)
            old=data.pop(dev,{})
            if new:
                data[dev]=new
            await engine.store.async_save(data)
            engine.rules=data
            for item in old.values():
                if item not in new.values():
                    engine.owned.pop(item["target"],None)
        rules=engine.rules.get(dev,{})
        connection.send_result(msg["id"],{"paused":engine.paused.get(dev,0)>time.time(),"journal":engine.journal.get(dev,[]),"rules":{k:{a:b for a,b in r.items() if a!="ids"} for k,r in rules.items()},"status":{k:engine.status.get(r["target"],"waiting") for k,r in rules.items()}})

@ws.websocket_command({schema.Required("type"):"zeref_comfort_air/alerts",schema.Optional("rooms"):dict})
@ws.require_admin
@ws.async_response
async def alerts(hass,connection,msg):
    engine=hass.data.get(KEY)
    if not engine or engine.closed:
        connection.send_error(msg["id"],"unavailable","Zeref unavailable")
        return
    async with engine.lock:
        if "rooms" in msg:
            try:
                new={}
                for dev,item in msg["rooms"].items():
                    ids=[engine.identity(x) for x in item["sources"]]
                    if len(ids)!=2 or not all(v[0] in ("esphome", "zeref_comfort_air") and v[2]==dev for v in ids):
                        raise ValueError
                    name="".join(c for c in item["name"] if c.isalnum() or c in " ._-()")[:80]
                    new[dev]={"ids":ids,"name":name,"sources":item["sources"]}
            except (TypeError,ValueError,KeyError,AttributeError):
                connection.send_error(msg["id"],"invalid","Invalid rooms")
                return
            await engine.alert_store.async_save(new)
            engine.alerts=new
            engine.since.clear()
            engine.notify()
        connection.send_result(msg["id"],list(engine.alerts))
