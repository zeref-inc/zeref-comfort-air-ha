"""One serialized transport per native station, shared by every HA platform."""
import asyncio
from datetime import timedelta
import logging
from time import monotonic

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity, DataUpdateCoordinator, UpdateFailed

from .api import ApiError, ZerefApi
from .fields import DOMAIN, FIELDS
from .migration import handover, uid

LOG = logging.getLogger(__name__)


class Station(DataUpdateCoordinator):
    def __init__(self, hass, entry, sub):
        super().__init__(hass, LOG, config_entry=entry, name=sub.title,
                         update_interval=timedelta(seconds=5))
        self.sub = sub
        self.api = ZerefApi(async_get_clientsession(hass), sub.data["host"],
                            sub.data["password"], sub.unique_id)
        self.lock = asyncio.Lock()
        self.data = {}
        self.last_sync = 0
        self.zone = None
        self.fast_until = 0

    async def _async_update_data(self):
        try:
            async with self.lock:
                values = await self.api.state()
                now = monotonic()
                zone = self.hass.config.time_zone
                if self.api.read_only:
                    # Sync immediately on the first writable snapshot after a trial.
                    self.zone = None
                elif zone != self.zone or now - self.last_sync >= 300:
                    try:
                        await self.api.sync(zone)
                    except ApiError as err:
                        # An unsupported IANA zone must not hide valid readings.
                        if str(err) != "rejected":
                            raise
                        LOG.warning("Zeref station rejected time zone %s", zone)
                    self.last_sync, self.zone = now, zone
                active = ",run," in (values.get(95) or "") or now < self.fast_until
                self.update_interval = timedelta(seconds=1 if active else 5)
                return values
        except ApiError as err:
            raise UpdateFailed(str(err)) from err

    async def write(self, slot, value):
        try:
            async with self.lock:
                await self.api.set(slot, value)
        except ApiError as err:
            raise HomeAssistantError(str(err)) from err
        await self.async_refresh()

    async def thermal(self, command):
        async with self.lock:
            response = await self.api.thermal(command)
            if response is None:
                self.fast_until = monotonic() + 35
        if response is None:
            await self.async_refresh()
        return response


async def stations(hass, entry):
    result = {}
    for sub in entry.subentries.values():
        if sub.subentry_type != "station":
            continue
        try:
            station = Station(hass, entry, sub)
            handover(hass, entry, sub)
        except (ApiError, ValueError) as err:
            LOG.error("Zeref station %s not attached, check its registry and pairing (%s)",
                      sub.unique_id, type(err).__name__)
            continue
        result[sub.subentry_id] = station
    await asyncio.gather(*(s.async_refresh() for s in result.values()))
    return result


class ZerefEntity(CoordinatorEntity):
    _attr_has_entity_name = True

    def __init__(self, station, slot):
        super().__init__(station)
        self.slot = slot
        self._attr_name = FIELDS[slot].name
        self._attr_unique_id = uid(station.sub.data, slot)
        mac = station.api.mac
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, mac)}, connections={("mac", mac)},
            name="Zeref Comfort Air " + mac.replace(":", "")[-6:],
            manufacturer="Zeref", model="C6 r1", sw_version=station.api.version,
            configuration_url=station.api.origin,
        )

    @property
    def raw(self):
        return self.coordinator.data.get(self.slot)

    @property
    def available(self):
        return super().available and (FIELDS[self.slot].domain == "button" or
                                      self.raw not in (None, "", "unavailable", "unknown"))

    async def send(self, value):
        await self.coordinator.write(self.slot, value)


def setup_platform(domain, cls):
    async def async_setup_entry(hass, entry, async_add_entities):
        for sid, station in entry.runtime_data.items():
            async_add_entities(
                [cls(station, n) for n, field in FIELDS.items() if field.domain == domain],
                config_subentry_id=sid,
            )

    return async_setup_entry
