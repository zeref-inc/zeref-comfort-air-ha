"""Presence and light sensor health."""
from homeassistant.components.binary_sensor import BinarySensorEntity

from .native import ZerefEntity, setup_platform


class Binary(ZerefEntity, BinarySensorEntity):
    @property
    def is_on(self):
        return {"ON": True, "OFF": False}.get(self.raw)


async_setup_entry = setup_platform("binary_sensor", Binary)
