"""Zeref API v1. Only a configured private LAN station can receive credentials."""
from __future__ import annotations

import asyncio
from base64 import b64encode
from ipaddress import IPv4Address, IPv4Network
import json
import re
import time

from aiohttp import ClientError, ClientSession

PROJECT = "zeref.comfort_air"
MODEL = "C6 r1"
NETWORKS = tuple(map(IPv4Network, ("192.168.0.0/16", "10.0.0.0/8", "172.16.0.0/12")))
MAC_PATTERN = re.compile(r"(?:[a-f0-9]{2}:){5}[a-f0-9]{2}")
MAX_BYTES = 16384


class ApiError(Exception):
    """Stable error code, no request body, password or response in the log."""


def panel_authorization(password: str) -> str:
    """Authenticate an existing owner or the original ESPHome panel password."""
    if not isinstance(password, str) or not 1 <= len(password) <= 127:
        raise ApiError("invalid_auth")
    try:
        raw = password.encode("utf-8")
    except UnicodeEncodeError:
        raise ApiError("invalid_auth") from None
    # Match Owner::legacy_web. Spaces at either end are significant.
    if len(raw) > 127 or not raw.strip(b" ") or any(c < 32 or c == 127 for c in raw):
        raise ApiError("invalid_auth")
    return "Basic " + b64encode(b"admin:" + raw).decode("ascii")


def address(host: str) -> str:
    try:
        ip = IPv4Address(host.strip())
    except (ValueError, AttributeError) as err:
        raise ApiError("invalid_host") from err
    if not any(ip in net for net in NETWORKS):
        raise ApiError("invalid_host")
    return str(ip)


def parse_info(obj):
    if (not isinstance(obj, dict) or obj.get("project") != PROJECT
            or obj.get("model") != MODEL or type(obj.get("schema")) is not int
            or obj["schema"] != 1 or not isinstance(obj.get("version"), str)
            or not re.fullmatch(r"[a-zA-Z0-9.+-]{1,32}", obj["version"])
            or not isinstance(mac := obj.get("mac"), str)
            or not MAC_PATTERN.fullmatch(mac) or mac == "00:00:00:00:00:00"
            or int(mac[:2], 16) & 1):
        raise ApiError("invalid_device")
    return mac


def parse_state(obj, mac):
    if (not isinstance(obj, dict) or type(obj.get("schema")) is not int
            or obj["schema"] != 1 or not isinstance(v := obj.get("values"), dict)
            or v.get("101") != mac or v.get("102") != "ESP32-C6 r1"
            or not isinstance(obj.get("version"), str)
            or not re.fullmatch(r"[a-zA-Z0-9.+-]{1,32}", obj["version"])
            or not {"3", "4", "10", "11", "42", "82"} <= v.keys()
            or v["82"] not in ("Русский", "Polski", "English")):
        raise ApiError("invalid_device")
    for key, value in v.items():
        if (not re.fullmatch(r"0|[1-9][0-9]{0,3}", key)
                or value is not None and (not isinstance(value, str) or len(value) > 255)):
            raise ApiError("invalid_device")
    return {int(k): value for k, value in v.items()}


class ZerefApi:
    def __init__(self, session: ClientSession, host: str, password: str, mac=None):
        self.session = session
        self.origin = "http://" + address(host)
        self._auth = panel_authorization(password)
        self.read_only = True
        self.mac = mac
        self.version = None

    async def _request(self, path, *, form=None, public=False):
        headers = {"Accept": "application/json"}
        if not public:
            if not self.mac:
                raise ApiError("invalid_device")
            headers["X-Zeref-Device"] = self.mac
            headers["Authorization"] = self._auth
        if form is not None:
            headers["X-Zeref-Setup"] = "1"
        try:
            async with asyncio.timeout(5):
                async with self.session.request(
                    "GET" if form is None else "POST", self.origin + "/api/v1/" + path,
                    headers=headers, data=form,
                    allow_redirects=False, auto_decompress=False,
                ) as response:
                    if response.status in (401, 403):
                        raise ApiError("invalid_auth")
                    if response.status != 200 or response.content_type != "application/json":
                        raise ApiError("rejected" if form is not None else "invalid_device")
                    body = bytearray()
                    async for chunk in response.content.iter_chunked(2048):
                        body.extend(chunk)
                        if len(body) > MAX_BYTES:
                            raise ApiError("invalid_device")
                    return json.loads(body)
        except (ClientError, TimeoutError, OSError):
            raise ApiError("cannot_connect") from None
        except (ValueError, RecursionError):
            raise ApiError("invalid_device") from None

    async def identify(self):
        info = await self._request("info", public=True)
        mac = parse_info(info)
        if self.mac is not None and mac != self.mac:
            raise ApiError("wrong_device")
        self.mac = mac
        return info

    async def state(self):
        info = await self.identify()
        snapshot = await self._request("state")
        values = parse_state(snapshot, self.mac)
        if snapshot["version"] != info["version"]:
            raise ApiError("invalid_device")
        diagnostics = snapshot.get("diagnostics", {})
        if not isinstance(diagnostics, dict):
            raise ApiError("invalid_device")
        # Only trial images report this field. Even "ready" still needs the owner.
        self.read_only = "trial" in diagnostics and diagnostics["trial"] != "kept"
        self.version = snapshot["version"]
        return values

    async def _post(self, path, **form):
        if self.read_only:
            raise ApiError("rejected")
        await self.identify()
        if await self._request(path, form=form) is not True:
            raise ApiError("rejected")

    async def sync(self, zone):
        await self._post("time", value=str(int(time.time())), zone=zone)

    async def set(self, slot, value):
        if slot == 109:
            await self._post("probe")
        else:
            await self._post("set", slot=str(slot), value=value)

    async def thermal(self, command):
        if not command.startswith("read-"):
            await self._post("thermal", command=command)
            return None
        run = command[5:]
        if not re.fullmatch(r"[1-9][0-9]{0,9}", run):
            raise ApiError("rejected")
        await self.identify()
        result = await self._request("thermal?run=" + run)
        series = result.get("series") if isinstance(result, dict) else None
        if (not isinstance(series, str) or series.split(";", 1)[0] != run + ",0"
                or series.count(";") > 224):
            raise ApiError("invalid_device")
        return {"series": series}
