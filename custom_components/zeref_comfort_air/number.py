"""Bounded numeric settings."""
from homeassistant.components.number import NumberEntity
from homeassistant.exceptions import ServiceValidationError

from .fields import RANGES, UNITS
from .native import ZerefEntity, setup_platform


class Number(ZerefEntity, NumberEntity):
    def __init__(self, station, slot):
        super().__init__(station, slot)
        self._attr_native_unit_of_measurement = UNITS[slot]
        self._attr_native_min_value, self._attr_native_max_value, self._attr_native_step = RANGES[slot]

    @property
    def native_value(self):
        try:
            n = float(self.raw)
        except (ValueError, TypeError):
            return None
        lo, hi, _ = RANGES[self.slot]
        return n if lo <= n <= hi else None

    async def async_set_native_value(self, value):
        lo, hi, step = RANGES[self.slot]
        if not lo <= value <= hi or abs(value / step - round(value / step)) > 1e-5:
            raise ServiceValidationError("Invalid Zeref setting")
        await self.send(f"{value:g}")


async_setup_entry = setup_platform("number", Number)
