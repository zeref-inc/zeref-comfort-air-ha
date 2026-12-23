<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="custom_components/zeref_comfort_air/brand/dark_logo.png">
    <img src="custom_components/zeref_comfort_air/brand/logo.png" width="104" alt="Zeref">
  </picture>
  <h1>Comfort Air for Home Assistant</h1>
  <p>Air quality, room comfort and lighting in one local panel.</p>

[![Release](https://img.shields.io/github/v/release/zeref-inc/zeref-comfort-air-ha?color=007e9f)](https://github.com/zeref-inc/zeref-comfort-air-ha/releases/latest)
[![Checks](https://github.com/zeref-inc/zeref-comfort-air-ha/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/zeref-inc/zeref-comfort-air-ha/actions/workflows/check.yml)
[![License](https://img.shields.io/github/license/zeref-inc/zeref-comfort-air-ha)](LICENSE)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2026.12.2%2B-18bcf2)](https://www.home-assistant.io/integrations/marketplace/)

[English](#en) · [Русский](#ru) · [Polski](#pl) · [Changelog](CHANGELOG.md)

</div>

![Zeref Comfort Air panel with simulated readings](preview.png)

[Dark theme](dark.png) · [Phone layout](mobile.png) · [Report an issue](https://github.com/zeref-inc/zeref-comfort-air-ha/issues)

<a id="en"></a>
## English

[System · firmware 0.9.3](system.png) · [0.2.4](CHANGELOG.md)

Zeref Comfort Air is an ESPHome room monitor. The panel combines CO₂, particulate matter, VOC, NOx, temperature, humidity and presence readings. See the factor limiting the Zeref score, compare 24-hour particle levels, and adjust the LED ring, automatic lamp, quiet hours and radar. Select another device without leaving the panel. Russian, Polish and English are available. The language setting is shared with the device web interface.

### Thermal Test

With firmware 0.10.1, select **Light & sound → Thermal Test**. An administrator can prepare, confirm and stop the 105-minute test. Check the power limits first and supervise the entire cycle. The test measures air near SEN66. It cannot certify enclosure safety. Optionally compare a °C sensor from Recorder after the run. Export JSON before rebooting or starting again.

### Install with Marketplace

Use an administrator account on Home Assistant 2026.12.2 or later. Pair each device through **ESPHome**. The panel uses those entities. Keep the device language selector enabled.

1. Open **Settings → Marketplace → Add from link**. Connect GitHub if prompted.
2. Paste `https://github.com/zeref-inc/zeref-comfort-air-ha`. Choose **Integration** if asked, then **Add**.
3. Open **Zeref Comfort Air**, install the stable release and restart Home Assistant if requested.
4. Confirm the discovered Zeref panel once, or add **Zeref Comfort Air** in **Settings → Devices & services**. Open the sidebar and select your monitor.

Already installed through Marketplace? Go to **Settings → Updates**, update the integration and restart Home Assistant. Keep the existing ESPHome and Zeref entries. No device reflash is required. The web link works on your LAN. Screenshots show simulated readings. The Zeref score is a custom 0–100 scale, separate from the 24-hour comparison.

<a id="ru"></a>
## Русский

[Система · прошивка 0.9.3](system.png) · [0.2.4](CHANGELOG.md)

Zeref Comfort Air измеряет CO₂, концентрацию частиц, VOC, NOx, температуру и влажность, определяет присутствие. Панель показывает, что влияет на индекс воздуха, и сводку за сутки. Можно настроить кольцо, светильник, расписание тишины и радар. Одна панель обслуживает несколько датчиков. Выбор языка синхронизируется с веб-интерфейсом устройства.

### Тест нагрева

С прошивкой 0.10.1 открой **Свет и звук → Тест нагрева**. Администратор может подготовить, подтвердить и остановить тест. Проверь питание и наблюдай за всеми 105 минутами. SEN66 измеряет воздух, по этим данным нельзя судить о безопасности корпуса. После завершения можно выбрать эталон в °C из Recorder. Сохрани JSON до перезапуска или нового теста.

### Установка через Marketplace

Нужны права администратора и Home Assistant от 2026.12.2. Подключите каждый датчик через **ESPHome**. Оставьте включённой сущность выбора языка.

1. Откройте **Настройки → Marketplace → Добавить по ссылке**. При запросе подключите GitHub.
2. Вставьте `https://github.com/zeref-inc/zeref-comfort-air-ha`. При необходимости выберите тип **Интеграция**. Нажмите **Добавить**.
3. Откройте **Zeref Comfort Air**, установите стабильную версию и перезапустите HA, если появится запрос.
4. Подтвердите обнаруженную панель один раз. Если она не появилась, откройте **Настройки → Устройства и службы → Добавить интеграцию → Zeref Comfort Air**. Выберите датчик в боковой панели.

Для обновления откройте **Настройки → Обновления**, обновите интеграцию и перезапустите HA. Сохраните обе записи Zeref и ESPHome. Перепрошивка не требуется. Ссылка на веб-панель работает в локальной сети. На скриншотах демонстрационные данные. Индекс Zeref от 0 до 100 рассчитывается отдельно от суточного сравнения.

<a id="pl"></a>
## Polski

[System · oprogramowanie 0.9.3](system.png) · [0.2.4](CHANGELOG.md)

Zeref Comfort Air mierzy CO₂, stężenie pyłów, VOC, NOx, temperaturę i wilgotność oraz wykrywa obecność. Panel pokazuje, co wpływa na wynik jakości powietrza, oraz podsumowanie z ostatniej doby. Możesz sterować pierścieniem LED, lampką, trybem nocnym i radarem. Jeden panel obsługuje wiele urządzeń. Wybór języka jest wspólny dla panelu i strony urządzenia.

### Test nagrzewania

Z oprogramowaniem 0.10.1 wybierz **Światło i dźwięk → Test nagrzewania**. Administrator może przygotować, potwierdzić i zatrzymać test. Sprawdź zasilanie i nadzoruj cały cykl 105 minut. SEN66 mierzy powietrze. Test nie ocenia bezpieczeństwa obudowy. Po zakończeniu można wybrać czujnik odniesienia w °C z Recorder. Zapisz JSON przed restartem lub nowym testem.

### Instalacja przez Marketplace

Wymagane jest konto administratora i Home Assistant od wersji 2026.12.2. Dodaj każde urządzenie przez **ESPHome**. Pozostaw włączoną encję wyboru języka.

1. Otwórz **Ustawienia → Marketplace → Dodaj z linku**. W razie potrzeby połącz konto GitHub.
2. Wklej `https://github.com/zeref-inc/zeref-comfort-air-ha`. Jeśli pojawi się pytanie o typ, wybierz **Integracja** i kliknij **Dodaj**.
3. Zainstaluj stabilną wersję **Zeref Comfort Air**. Uruchom ponownie HA, jeśli pojawi się taki komunikat.
4. Potwierdź wykrycie panelu lub dodaj **Zeref Comfort Air** w **Ustawienia → Urządzenia i usługi**. Wybierz czujnik w panelu bocznym.

Aktualizacja jest dostępna w **Ustawienia → Aktualizacje**. Po instalacji uruchom ponownie HA. Zachowaj wpisy ESPHome i Zeref. Aktualizacja oprogramowania urządzenia nie jest wymagana. Link do strony urządzenia działa w sieci lokalnej. Zrzuty ekranu zawierają dane przykładowe. Wynik Zeref w skali 0–100 jest niezależny od porównania dobowego.

## Support

[Marketplace documentation](https://www.home-assistant.io/integrations/marketplace/) · [ESPHome documentation](https://www.home-assistant.io/integrations/esphome/) · [MIT license](LICENSE)

Include HA, integration and firmware versions in issue reports. Remove credentials, tokens and device identifiers from logs. Factory reset erases Wi-Fi and device settings.
