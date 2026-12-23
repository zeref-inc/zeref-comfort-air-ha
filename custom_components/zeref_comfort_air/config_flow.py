"""One panel per HA instance, independent of ESPHome device onboarding."""
from homeassistant.config_entries import ConfigFlow

from . import DOMAIN


class ZerefFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def _claim_panel(self):
        # Reuse the unique ID from 0.1.0, including manual installations.
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

    async def async_step_zeroconf(self, discovery_info):
        if (discovery_info.type != "_esphomelib._tcp.local." or
                (discovery_info.properties.get("project_name") or "").lower() != "zeref.comfort_air"):
            return self.async_abort(reason="not_zeref")
        await self._claim_panel()
        self.context["title_placeholders"] = {"name": "Zeref Comfort Air"}
        return await self.async_step_confirm()

    async def async_step_confirm(self, user_input=None):
        if user_input is None:
            return self.async_show_form(step_id="confirm")
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Zeref Comfort Air", data={})

    async def async_step_user(self, user_input=None):
        await self._claim_panel()
        if user_input is None:
            return self.async_show_form(step_id="user")
        return self.async_create_entry(title="Zeref Comfort Air", data={})
