"""Station language, mode, profiles and scenes."""
from homeassistant.components.select import SelectEntity

from .fields import OPTIONS
from .native import ZerefEntity, setup_platform


class Select(ZerefEntity, SelectEntity):
    def __init__(self, station, slot):
        super().__init__(station, slot)
        self._attr_options = OPTIONS[slot]

    @property
    def current_option(self):
        return self.raw if self.raw in self.options else None

    async def async_select_option(self, option):
        await self.send(option)


async_setup_entry = setup_platform("select", Select)
