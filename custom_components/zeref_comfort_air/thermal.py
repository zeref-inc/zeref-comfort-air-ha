"""One transient ESPHome request, scoped to the current station and run."""
import re

from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_call_later
from homeassistant.core import callback

from .control import schema, ws

REQUEST = "zeref_comfort_air.thermal_request"


def validate_request(registry, states, device, entity, command):
    row = registry.async_get(entity)
    if (not device or not row or row.device_id != device or row.platform != "esphome"
            or row.original_name != "Zeref Thermal status" or not entity.startswith("sensor.")):
        return False
    state = states.get(entity)
    if state is None:
        return False
    fields = state.state.split(",")
    if len(fields) != 11 or not re.fullmatch(r"[1-9][0-9]{0,9}", fields[0]):
        return False
    run = fields[0]
    # Every station subscribes to REQUEST. Refuse ambiguous addressing.
    for other in states.async_all("sensor"):
        if other.entity_id == entity or not other.state.startswith(run + ","):
            continue
        entry = registry.async_get(other.entity_id)
        if entry and entry.platform == "esphome" and entry.original_name == row.original_name:
            return False
    if command in ("stop-" + run, "read-" + run):
        return True
    if fields[8] != "ready" or fields[1] == "run":
        return False
    if command == "arm-" + run:
        return fields[9] == "0"
    return fields[9] != "0" and command == "start-" + run + "-" + fields[9]


@ws.websocket_command({
    schema.Required("type"): "zeref_comfort_air/thermal",
    schema.Required("device"): str,
    schema.Required("entity"): str,
    schema.Required("command"): str,
})
@ws.require_admin
@ws.async_response
async def thermal(hass, connection, msg):
    command = msg["command"]
    if not validate_request(er.async_get(hass), hass.states, msg["device"], msg["entity"], command):
        connection.send_error(msg["id"], "invalid", "Station or test state changed")
        return
    # No writable button or text entity exposed through general HA services.
    hass.states.async_set(REQUEST, command, force_update=True)
    issued = hass.states.get(REQUEST)

    @callback
    def expire(_now):
        if hass.states.get(REQUEST) is issued:
            hass.states.async_remove(REQUEST)

    async_call_later(hass, 3, expire)
    connection.send_result(msg["id"])
