"""Local schedule values with second precision."""
from datetime import time

from homeassistant.components.time import TimeEntity

from .native import ZerefEntity, setup_platform


class Time(ZerefEntity, TimeEntity):
    @property
    def native_value(self):
        try:
            return time.fromisoformat(self.raw)
        except (TypeError, ValueError):
            return None

    async def async_set_value(self, value):
        await self.send(value.strftime("%H:%M:%S"))


async_setup_entry = setup_platform("time", Time)
