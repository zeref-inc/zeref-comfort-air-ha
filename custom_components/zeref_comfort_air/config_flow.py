"""One panel per HA instance, independent of ESPHome device onboarding."""
from homeassistant.config_entries import ConfigFlow, ConfigSubentryFlow
from homeassistant.core import callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig, TextSelectorType

from .api import ApiError, ZerefApi
from .control import schema
from .migration import plan

from . import DOMAIN


class ZerefFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @classmethod
    @callback
    def async_get_supported_subentry_types(cls, config_entry):
        return {"station": StationFlow}

    async def _claim_panel(self):
        # Reuse the unique ID from 0.1.0, including manual installations.
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

    async def async_step_zeroconf(self, discovery_info):
        if not ((discovery_info.type == "_esphomelib._tcp.local." and
                 (discovery_info.properties.get("project_name") or "").lower() == "zeref.comfort_air")
                or (discovery_info.type == "_zeref._tcp.local." and
                    (discovery_info.hostname or "").lower().startswith("zeref-comfort-air-"))):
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


class StationFlow(ConfigSubentryFlow):
    """One explicitly paired native station per MAC, under the existing panel."""

    async def async_step_user(self, user_input=None):
        return await self._pair("user", user_input)

    async def async_step_reconfigure(self, user_input=None):
        return await self._pair("reconfigure", user_input)

    async def _pair(self, step, user_input):
        entry = self._get_entry()
        saved = self._get_reconfigure_subentry() if step == "reconfigure" else None
        errors = {}
        if user_input is not None:
            try:
                api = ZerefApi(async_get_clientsession(self.hass), user_input["host"],
                               user_input["password"], saved.unique_id if saved else None)
                await api.state()
                params = {"host": user_input["host"].strip(), "password": user_input["password"]}
                if saved:
                    return self.async_update_and_abort(entry, saved, data_updates=params)
                if any(s.unique_id == api.mac for s in entry.subentries.values()):
                    return self.async_abort(reason="already_configured")
                self.pending = {**params, "mac": api.mac, **plan(self.hass, api.mac)}
                return await self.async_step_confirm()
            except ApiError as err:
                errors["base"] = str(err)
        return self.async_show_form(
            step_id=step,
            data_schema=schema.Schema({
                schema.Required("host", default=saved.data["host"] if saved else ""): str,
                schema.Required("password"): TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD)),
            }), errors=errors,
        )

    async def async_step_confirm(self, user_input=None):
        data = self.pending
        mac = data["mac"]
        if user_input is None:
            return self.async_show_form(
                step_id="confirm",
                description_placeholders={
                    "mac": mac,
                    "total": str(len(data.get("rows", []))),
                    "count": str(len(data.get("adopted", {}))),
                },
            )
        if any(s.unique_id == mac for s in self._get_entry().subentries.values()):
            return self.async_abort(reason="already_configured")
        try:
            api = ZerefApi(async_get_clientsession(self.hass), data["host"], data["password"], mac)
            await api.state()
            proposed = {k: v for k, v in data.items() if k not in ("mac", "host", "password")}
            if plan(self.hass, mac) != proposed:
                return self.async_abort(reason="conflict")
        except ApiError:
            return self.async_abort(reason="conflict")
        return self.async_create_entry(title="Zeref API · " + mac, data=data, unique_id=mac)
