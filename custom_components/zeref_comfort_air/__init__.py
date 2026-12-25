"""Automatic local Zeref sidebar panel."""
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import EVENT_CORE_CONFIG_UPDATE
from homeassistant.core import callback

from .fields import PLATFORMS
from .native import stations
from .thermal import thermal
from .sleep import sleep_sources, track_renames
from .control import Controller, KEY, alerts, control, ws

DOMAIN = "zeref_comfort_air"
ZONE = DOMAIN + ".time_zone"
PANEL = "zeref-comfort-air"
ICON = "/zeref-assets/icon.js"
ICON_URL = ICON + "?v=0.8.0"
MODULE = "/zeref-assets/panel.js"


async def async_setup(hass, config):
    """Register the static file once per HA process, including across reloads."""
    ws.async_register_command(hass, thermal)
    await track_renames(hass)
    ws.async_register_command(hass, sleep_sources)
    ws.async_register_command(hass, control)
    ws.async_register_command(hass, alerts)
    await hass.http.async_register_static_paths([
        StaticPathConfig(ICON, str(Path(__file__).with_name("icon.js")), False),
        StaticPathConfig(MODULE, str(Path(__file__).with_name("panel.js")), False)
    ])
    return True


async def async_setup_entry(hass, entry):
    """Retain the shared panel and add platforms for paired native stations."""
    entry.runtime_data = await stations(hass, entry)
    engine = Controller(hass)
    engine.stations = entry.runtime_data
    engine.adopted = {
        (station.sub.data.get("device"), uid)
        for station in entry.runtime_data.values()
        for uid in station.sub.data.get("adopted", {}).values()
    }
    if entry.runtime_data:
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await engine.start()
    hass.data[KEY] = engine
    frontend.add_extra_js_url(hass, ICON_URL)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL,
        webcomponent_name="zeref-air-panel",
        sidebar_title="Zeref Comfort Air",
        sidebar_icon="zeref:comfort-air",
        module_url=MODULE + "?v=0.8.0",
        embed_iframe=False,
        require_admin=False,
    )

    @callback
    def sync_zone(event=None):
        """ESPHome subscribes to this state, including on reconnection."""
        hass.states.async_set(ZONE, hass.config.time_zone)

        if event is not None:
            for station in entry.runtime_data.values():
                hass.async_create_task(station.async_request_refresh())

    entry.async_on_unload(entry.add_update_listener(reload_stations))
    entry.async_on_unload(hass.bus.async_listen(EVENT_CORE_CONFIG_UPDATE, sync_zone))
    sync_zone()
    return True


async def reload_stations(hass, entry):
    """Apply changes to paired stations without restarting HA."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_remove_entry(hass, entry):
    """Only explicit removal releases the station's cached HA zone."""
    hass.states.async_set(ZONE, "manual")


async def async_unload_entry(hass, entry):
    """Remove only our own sidebar entry."""
    if entry.runtime_data and not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    engine = hass.data.pop(KEY, None)
    if engine:
        engine.closed = True
        engine.stop()
    frontend.remove_extra_js_url(hass, ICON_URL)
    frontend.async_remove_panel(hass, PANEL)
    return True
