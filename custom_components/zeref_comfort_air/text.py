"""Room name, time zone and revision-checked airing commands."""
from homeassistant.components.text import TextEntity

from .native import ZerefEntity, setup_platform


class Text(ZerefEntity, TextEntity):
    _attr_native_min = 1

    def __init__(self, station, slot):
        super().__init__(station, slot)
        self._attr_native_max = {84: 63, 85: 60, 92: 255}[slot]

    @property
    def native_value(self):
        return self.raw

    async def async_set_value(self, value):
        await self.send(value)


async_setup_entry = setup_platform("text", Text)
