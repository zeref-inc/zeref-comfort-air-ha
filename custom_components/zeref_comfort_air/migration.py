"""Explicit, one-way ESPHome handover through HA's public registries."""
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.entity import entity_sources

from .api import ApiError
from .fields import BY_NAME, DOMAIN, FIELDS


def _devices(hass, mac):
    return [dev for dev in dr.async_get(hass).devices
            if ("mac", mac) in dev.connections
            and (entry := hass.config_entries.async_get_entry(dev.config_entry_id))
            and entry.domain in ("esphome", DOMAIN)]


def _rows(registry, device):
    return er.async_entries_for_device(registry, device, include_disabled_entities=True)


def _check_source(hass, source_id):
    source = hass.config_entries.async_get_entry(source_id)
    if not source or source.domain != "esphome" or not source.disabled_by:
        raise ApiError("disable_esphome")


def plan(hass, mac):
    """No mutation during pairing. Reject ambiguous stations and duplicate slots."""
    devices = _devices(hass, mac)
    if not devices:
        return {}
    if len(devices) != 1:
        raise ApiError("conflict")
    dev = devices[0]
    _check_source(hass, dev.config_entry_id)
    registry = er.async_get(hass)
    adopted = {}
    ids = []
    for row in _rows(registry, dev.id):
        if (row.platform != "esphome" or row.config_entry_id != dev.config_entry_id
                or row.entity_id in entity_sources(hass) or row.config_subentry_id):
            raise ApiError("conflict")
        ids.append(row.id)
        slot = BY_NAME.get((row.domain, row.original_name))
        if slot is None:
            continue
        if str(slot) in adopted:
            raise ApiError("conflict")
        if "/" in row.unique_id:
            # aioesphomeapi uses its own component names for HA sensor and text.
            parts = row.unique_id.lower().split("/", 3)
            domains = {"text_sensor": "sensor", "text_info": "text"}
            if (len(parts) != 4 or parts[0].replace(":", "") != mac.replace(":", "")
                    or parts[1] != "0" or domains.get(parts[2], parts[2]) != row.domain):
                raise ApiError("conflict")
        adopted[str(slot)] = row.unique_id
    if not {"3", "4", "10", "11", "82"} <= adopted.keys():
        raise ApiError("conflict")
    return {"device": dev.id, "source": dev.config_entry_id,
            "adopted": adopted, "rows": sorted(ids)}


def uid(data, slot):
    field = FIELDS[slot]
    return data.get("adopted", {}).get(str(slot), f'{data["mac"]}/0/{field.domain}/{field.name}')


def handover(hass, entry, sub):
    """Move rows before the device. HA removes rows left with an old owner on move."""
    data = sub.data
    mac = data["mac"]
    devices = _devices(hass, mac)
    registry = er.async_get(hass)
    if not devices:
        if data.get("device"):
            raise ApiError("conflict")
        return
    if len(devices) != 1:
        raise ApiError("conflict")
    dev = devices[0]
    if dev.config_entry_id == entry.entry_id and dev.config_subentry_id == sub.subentry_id:
        if data.get("device", dev.id) != dev.id:
            raise ApiError("conflict")
        return
    if dev.id != data.get("device") or dev.config_entry_id != data.get("source"):
        raise ApiError("conflict")
    _check_source(hass, dev.config_entry_id)
    rows = _rows(registry, dev.id)
    if sorted(row.id for row in rows) != data["rows"]:
        raise ApiError("conflict")
    move = []
    for row in rows:
        if row.platform == DOMAIN and row.config_entry_id == entry.entry_id and row.config_subentry_id == sub.subentry_id:
            continue  # interrupted after a subset of the entity moves
        if (row.platform != "esphome" or row.config_entry_id != dev.config_entry_id
                or row.entity_id in entity_sources(hass)
                or registry.async_get_entity_id(row.domain, DOMAIN, row.unique_id)):
            raise ApiError("conflict")
        slot = BY_NAME.get((row.domain, row.original_name))
        if slot is not None and row.unique_id != data["adopted"].get(str(slot)):
            raise ApiError("conflict")
        move.append(row)
    moved = []
    try:
        # Keep each unique_id and entity_id, including unsupported services. Those
        # stay registered without a state until the new firmware implements them.
        for row in move:
            registry.async_update_entity_platform(
                row.entity_id, DOMAIN, new_config_entry_id=entry.entry_id,
                new_config_subentry_id=sub.subentry_id)
            moved.append(row)
        dr.async_get(hass).async_update_device(
            dev.id, new_config_entry_id=entry.entry_id, new_config_subentry_id=sub.subentry_id,
            new_identifiers=dev.identifiers | {(DOMAIN, mac)})
    except ValueError as err:
        for row in reversed(moved):
            registry.async_update_entity_platform(
                row.entity_id, "esphome", new_config_entry_id=dev.config_entry_id,
                new_config_subentry_id=None)
        raise ApiError("conflict") from err
