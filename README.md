# Zeref Comfort Air for Home Assistant

[Русский](#ru) · [Polski](#pl) · [English](#en)

![Panel with sample readings](preview.png)

<a id="en"></a>
## English

Local sidebar panel for Zeref Comfort Air devices. Includes air score details, 24-hour particle trends, presence, lamp, LED ring, quiet hours, calibration and diagnostics. The panel works with the built-in ESPHome integration. Target versions are Home Assistant 2026.12.2, Zeref firmware 0.8.2 and panel 0.2.2.

1. [Open this custom repository in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=zeref-inc&repository=zeref-comfort-air-ha&category=integration). Alternatively add `https://github.com/zeref-inc/zeref-comfort-air-ha` as an **Integration** in HACS → Custom repositories.
2. Download Zeref Comfort Air and restart Home Assistant. For manual installs, copy only `custom_components/zeref_comfort_air` to `/config/custom_components/` and restart. Choose one installation method.
3. Add each device through ESPHome. Confirm the discovered **Zeref Comfort Air** panel once. If discovery is unavailable, add the integration manually in Settings → Devices & services. Open the sidebar and choose your device. The device language is shared with the built-in web panel.
4. Back up before updating. Restart HA and refresh your browser after updates. To remove the panel, remove the Zeref integration entry and uninstall its files. Keep the ESPHome entry to retain the sensors.

The device must expose its language selector. The external web link requires LAN access. Normal service permissions apply. Factory reset erases device settings and Wi-Fi. The live score is a Zeref metric, separate from the 24-hour PM comparison.

<a id="ru"></a>
## Русский

Добавьте адрес этого репозитория в HACS → Пользовательские репозитории, тип Integration. Скачайте Zeref Comfort Air и перезапустите HA. Подключите датчики через ESPHome, затем подтвердите обнаружение Zeref один раз. Если mDNS недоступен, добавьте интеграцию через «Настройки → Устройства и службы». В боковом меню выберите датчик. Не удаляйте запись ESPHome при обновлении панели. Сброс стирает настройки устройства.

<a id="pl"></a>
## Polski

W HACS dodaj adres tego repozytorium jako integrację niestandardową. Pobierz Zeref Comfort Air i uruchom ponownie Home Assistant. Dodaj każde urządzenie przez ESPHome, a następnie potwierdź wykrycie panelu Zeref. Jeśli mDNS nie działa, dodaj integrację w Ustawienia → Urządzenia i usługi. Wybierz czujnik w panelu bocznym. Reset fabryczny usuwa ustawienia urządzenia.

[Dark theme](dark.png) · [Mobile](mobile.png) · [Report a problem](https://github.com/zeref-inc/zeref-comfort-air-ha/issues)

Community integration. All screenshots use simulated readings. Do not include passwords, API keys, Wi-Fi details or unredacted logs in issues.
