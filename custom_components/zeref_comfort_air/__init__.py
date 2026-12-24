"""Automatic local Zeref sidebar panel."""
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig

from .thermal import thermal
from .sleep import sleep_sources, track_renames
from .control import Controller, KEY, alerts, control, ws

DOMAIN = "zeref_comfort_air"
PANEL = "zeref-comfort-air"
ICON = "/zeref-assets/icon.js"
ICON_URL = ICON + "?v=0.5.1"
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
    """Use HA's existing entities and service permissions."""
    engine = Controller(hass)
    await engine.start()
    hass.data[KEY] = engine
    frontend.add_extra_js_url(hass, ICON_URL)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL,
        webcomponent_name="zeref-air-panel",
        sidebar_title="Zeref Comfort Air",
        sidebar_icon="zeref:comfort-air",
        module_url=MODULE + "?v=0.5.1",
        embed_iframe=False,
        require_admin=False,
    )
    return True


async def async_unload_entry(hass, entry):
    """Remove only our own sidebar entry."""
    engine = hass.data.pop(KEY, None)
    if engine:
        engine.closed = True
        engine.stop()
    frontend.remove_extra_js_url(hass, ICON_URL)
    frontend.async_remove_panel(hass, PANEL)
    return True
