"""Native diagnostic commands. Thermal control stays in the admin WebSocket."""
from homeassistant.components.button import ButtonEntity

from .native import ZerefEntity, setup_platform


class Button(ZerefEntity, ButtonEntity):
    async def async_press(self):
        await self.send("press")


async_setup_entry = setup_platform("button", Button)
