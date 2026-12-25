"""Switches backed by confirmed device state."""
from homeassistant.components.switch import SwitchEntity

from .native import ZerefEntity, setup_platform


class Switch(ZerefEntity, SwitchEntity):
    @property
    def is_on(self):
        return {"ON": True, "OFF": False}.get(self.raw)

    async def async_turn_on(self, **kwargs):
        await self.send("ON")

    async def async_turn_off(self, **kwargs):
        await self.send("OFF")


async_setup_entry = setup_platform("switch", Switch)
