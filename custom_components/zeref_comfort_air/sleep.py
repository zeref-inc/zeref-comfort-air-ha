"""Read bounded, permission-checked availability for the Zeref history panel."""
from datetime import datetime, timedelta, timezone
import math
import re

from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components.recorder import get_instance, history, statistics
from homeassistant.helpers import device_registry as dr, entity_registry as er

from .control import schema, ws

# Only the four night channels can supply earlier statistics. Never use a room
# name, a partial MAC or a friendly-name substring to identify a station.
CHANNELS = {
    "co2": ("CO2", "CO₂"),
    "pm": ("PM2.5",),
    "temp": ("Air temperature", "Температура воздуха", "Temperatura powietrza"),
    "rh": ("Relative humidity", "Относительная влажность", "Wilgotność względna"),
}
PLATFORMS = ("esphome", "zeref_comfort_air")
RADAR = ("Zeref Occupancy ratio",)
PRESENCE = ("Presence", "Присутствие человека", "Obecność osoby")
SUFFIX = {
    "co2": ("co2", "co_2"),
    "pm": ("pm2_5", "pm25"),
    "temp": ("air_temperature", "temperatura_vozdukha", "temperatura_powietrza"),
    "rh": ("relative_humidity", "otnositelnaia_vlazhnost", "wilgotnosc_wzgledna"),
}
SENSOR_NAMES = {name.casefold(): key for key, names in CHANNELS.items() for name in names}
LEGACY_NAMES = {
    f"{sep}sensor{sep}{suffix}": key
    for key, suffixes in SUFFIX.items() for suffix in suffixes for sep in ("-", "_")
}
MAC = re.compile(r"(?:[a-fA-F0-9]{2}:){5}[a-fA-F0-9]{2}|[a-fA-F0-9]{12}")


RENAMES = "zeref_comfort_air.sleep_aliases"


def station(registry, device_id):
    return device_id and any(
        item.platform in PLATFORMS and item.device_id == device_id
        and item.original_name in ("Zeref UI language", "Язык панели", "Język panelu")
        for item in registry.entities.values()
    )


def remember(registry, aliases, data):
    """Follow an explicit entity_id change. Drop the link if that ID is reused."""
    eid = data.get("entity_id")
    if not eid or not eid.startswith("sensor."):
        return False
    old = data.get("old_entity_id")
    changed = False
    if data.get("action") == "create" or old:
        for record in aliases.values():
            if eid in record["ids"]:
                record["ids"].remove(eid)
                changed = True
    row = registry.async_get(eid)
    if (not old or not row or row.platform not in PLATFORMS
            or not any(row.original_name in names for names in CHANNELS.values())
            or not station(registry, row.device_id)):
        return changed
    prior = aliases.get(row.id, {})
    names = prior.get("ids", []) if prior.get("device") == row.device_id else []
    aliases[row.id] = {"device": row.device_id, "ids": [old, *[x for x in names if x != old]][:8]}
    return True


async def track_renames(hass):
    """One listener, like the process-wide websocket handlers."""
    from homeassistant.core import callback
    from homeassistant.helpers.storage import Store

    store = Store(hass, 1, RENAMES)
    aliases = hass.data[RENAMES] = await store.async_load() or {}
    registry = er.async_get(hass)

    @callback
    def changed(event):
        if remember(registry, aliases, event.data):
            store.async_delay_save(lambda: aliases, 1)

    hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, changed)


def sensor_id(uid):
    """Return the MAC, sub-device and channel for a known ESPHome sensor."""
    if "/" not in uid:
        mac = MAC.match(uid)
        if mac and (key := LEGACY_NAMES.get(uid[mac.end():].lower())):
            return mac.group().lower().replace(":", ""), "0", key
        return None
    # aioesphomeapi v3 uses the display name, including spaces and Unicode.
    parts = uid.split("/")
    if len(parts) != 4:
        return None
    mac, slot, domain, name = parts
    key = SENSOR_NAMES.get(name.casefold())
    if (not MAC.fullmatch(mac) or not re.fullmatch(r"0|[1-9][0-9]*", slot)
            or domain != "sensor" or not key):
        return None
    return mac.lower().replace(":", ""), slot, key


def resolve(registry, devices, requested, can_read, aliases=None):
    """Match both transports and retired channels with the same device identity."""
    device_id = None
    for key, eid in requested.items():
        row = registry.async_get(eid)
        if (not row or not eid.startswith("sensor.") or row.platform not in PLATFORMS
                or row.original_name not in CHANNELS[key] or not row.device_id
                or row.disabled_by or not can_read(eid)):
            return None
        if device_id is not None and row.device_id != device_id:
            return None
        device_id = row.device_id
    device = devices.async_get(device_id)
    if not device or not station(registry, device_id):
        return None
    macs = {value.lower().replace(":", "") for kind, value in device.connections
            if kind == "mac" and MAC.fullmatch(value)}
    # A single ESPHome connection can expose several sub-devices. Only the
    # root device can be linked to old IDs that don't encode a device number.
    identities = {}
    for key, eid in requested.items():
        uid = registry.async_get(eid).unique_id
        if "/" in uid:
            identity = sensor_id(uid)
            if identity and identity[0] in macs and identity[2] == key:
                identities[identity] = eid
        else:
            for mac in macs:
                identities[mac, "0", key] = eid
    candidates = {eid: set() for eid in requested.values()}
    signals = {"ratio": [], "binary": []}
    for row in registry.entities.values():
        eid = row.entity_id
        if row.device_id != device_id or row.platform not in PLATFORMS or not can_read(eid):
            continue
        if eid.startswith("sensor."):
            if row.original_name in RADAR and not row.disabled_by:
                signals["ratio"].append(eid)
            for key, current in requested.items():
                if eid != current and row.original_name in CHANNELS[key] and row.disabled_by:
                    candidates[current].add(eid)
        elif eid.startswith("binary_sensor.") and row.original_name in PRESENCE and not row.disabled_by:
            signals["binary"].append(eid)
    for row in registry.deleted_entities.values():
        eid = row.entity_id
        if (row.platform not in PLATFORMS or not eid.startswith("sensor.")
                or registry.async_get(eid) or not can_read(eid)):
            continue
        # A retired registry entry no longer carries original_name or device_id.
        # Require the metric in its ESPHome unique ID, not just its entity name.
        current = identities.get(sensor_id(row.unique_id))
        if current:
            candidates[current].add(eid)
    previous = {}
    for eid, retired in candidates.items():
        record = (aliases or {}).get(registry.async_get(eid).id, {})
        linked = []
        if record.get("device") == device_id:
            linked = [old for old in record["ids"] if not registry.async_get(old) and can_read(old)]
        # Recorded renames have explicit order. More than one untracked
        # predecessor is ambiguous, so never guess their relative priority.
        if len(retired) == 1:
            linked.extend(retired.difference(linked))
        if linked:
            previous[eid] = linked
    return (previous,
            {k: v[0] for k, v in signals.items() if len(v) == 1})


def intervals(states, start, end, binary=False):
    """Coalesce available time and positive presence without sending raw states."""
    spans, hits = [], []
    for i, state in enumerate(states):
        left = max(start, state.last_updated.timestamp())
        right = min(end, states[i + 1].last_updated.timestamp()) if i + 1 < len(states) else end
        if right <= left:
            continue
        if binary:
            if state.state not in ("on", "off"):
                continue
            positive = state.state == "on"
        else:
            try:
                value = float(state.state)
            except (TypeError, ValueError):
                continue
            if not math.isfinite(value):
                continue
            positive = value > 0
        if spans and left == spans[-1][1]:
            spans[-1][1] = right
        else:
            spans.append([left, right])
        if positive:
            if hits and left == hits[-1][1]:
                hits[-1][1] = right
            else:
                hits.append([left, right])
    return spans, hits


def read_availability(hass, current, previous, signals, week, end):
    """Run database queries in Recorder's executor, never on the event loop."""
    start = end - timedelta(hours=194 if week else 24)
    if previous:
        ids = set(previous) | {eid for names in previous.values() for eid in names}
        # Recorder rejects statistic_type together with explicit statistic_ids.
        meta = statistics.get_metadata(hass, statistic_ids=ids)
        def unit(eid):
            if eid not in meta:
                return None
            metadata = meta[eid][1]
            if not metadata.get("mean_type", metadata.get("has_mean", True)):
                return None
            return (metadata.get("unit_of_measurement") or "").replace("μ", "µ")
        previous = {eid: [name for name in names if unit(name) == unit(eid)]
                    for eid, names in previous.items() if unit(eid)}
    previous = {k: v for k, v in previous.items() if v}
    ids = list(signals.values())
    if week:
        ids.extend(current)
        ids.extend(eid for names in previous.values() for eid in names)
    data = history.get_significant_states(
        hass, start, end, entity_ids=ids, include_start_time_state=True,
        significant_changes_only=False, no_attributes=True,
    ) if ids else {}
    available, hits, radar = {}, [], None
    for eid in ids:
        if not data.get(eid):
            continue
        spans, positive = intervals(data[eid], start.timestamp(), end.timestamp(),
                                    eid == signals.get("binary"))
        if eid in signals.values():
            hits.extend(positive)
            if eid == signals.get("ratio"):
                radar = spans
        else:
            available[eid] = spans
    return {"previous": previous, "valid": available, "hits": hits, "radar": radar}


@ws.websocket_command({
    schema.Required("type"): "zeref_comfort_air/sleep_sources",
    schema.Required("week"): bool,
    **{schema.Required(key): str for key in CHANNELS},
})
@ws.async_response
async def sleep_sources(hass, connection, msg):
    requested = {key: msg[key] for key in CHANNELS}
    def allowed(eid):
        return connection.user.permissions.check_entity(eid, POLICY_READ)
    resolved = resolve(er.async_get(hass), dr.async_get(hass), requested, allowed,
                       hass.data.get(RENAMES))
    if not resolved:
        connection.send_error(msg["id"], "invalid", "Station channels unavailable")
        return
    previous, signals = resolved
    data = await get_instance(hass).async_add_executor_job(
        read_availability, hass, list(requested.values()), previous, signals,
        msg["week"], datetime.now(timezone.utc),
    )
    connection.send_result(msg["id"], data)
