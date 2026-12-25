"""Zeref measurements and diagnostic states."""
import math

from homeassistant.components.sensor import SensorEntity, SensorStateClass

from .fields import NUMERIC, UNITS
from .native import ZerefEntity, setup_platform


class Sensor(ZerefEntity, SensorEntity):
    def __init__(self, station, slot):
        super().__init__(station, slot)
        if slot in NUMERIC:
            self._attr_native_unit_of_measurement = UNITS.get(slot)
            # Keep the ESPHome Recorder contract for distance, radar and ring diagnostics.
            if slot not in (43, 93, 94) and not 66 <= slot <= 81:
                self._attr_state_class = SensorStateClass.MEASUREMENT
        self._attr_device_class = {
            3: "carbon_dioxide", 4: "pm25", 5: "pm10", 6: "pm1",
            10: "temperature", 11: "humidity", 13: "illuminance",
            16: "pm25", 17: "pm10", 18: "duration", 43: "distance", 55: "signal_strength",
        }.get(slot)

    @property
    def native_value(self):
        if self.slot not in NUMERIC:
            return self.raw
        try:
            n = float(self.raw)
        except (TypeError, ValueError):
            return None
        return n if math.isfinite(n) else None


async_setup_entry = setup_platform("sensor", Sensor)
