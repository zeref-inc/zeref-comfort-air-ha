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

Zeref Comfort Air supports ESPHome and Zeref API v1 stations. The panel combines CO₂, particulate matter, VOC, NOx, temperature, humidity and presence readings. See the factor limiting the Zeref score, compare 24-hour particle levels, and adjust the LED ring, automatic lamp, quiet hours and radar. Select another device without leaving the panel. Russian, Polish and English are available. The language setting is shared with the device web interface.

### Zeref API v1 in 0.8.0

Upgrading the panel keeps ESPHome 0.13.1 working and does not move entities automatically. No reflash is required. Zeref API v1 also supports the ESP-IDF prerelease 0.14.0-rc.2. Some ESPHome functions, including OTA and radar calibration controls, are unavailable through this API.

1. For a transfer, back up HA first. Check that the owner has kept the new firmware in the station panel. During a trial HA only reads the station. Disable only this station’s ESPHome entry and keep it in HA.
2. Under Zeref Comfort Air, add a **Zeref API station**. Enter its private IPv4 address and current panel password exactly, including spaces. The previous ESPHome panel password works if the station retained it. Use a trusted LAN. HTTP Basic sends credentials without TLS.
3. Check the full MAC, total entity count and number of matches before confirming. Unmatched entities stay registered without live states. Recorder keeps the existing history under the same IDs. The integration does not import the station archive or fill gaps.

Keep both entries after transfer. Removing the station can delete its entities. Restore the HA backup to undo the transfer. Reconfigure the station to change its IP or password.

### Zeref Setup and time zone

With firmware 0.13.1, connect the station to Wi-Fi and pair it with ESPHome. An administrator can open **Device → System → Open Zeref Setup** to review the language, standalone time zone, room, radar profile and interface mode. Closing the wizard before saving keeps the existing settings. To change Wi-Fi, follow the link to the station on a trusted network. Enter the password only on its local HTTP page.

The station uses the Home Assistant time zone while connected and remembers it if the connection drops. The manual zone is for standalone use. The night report and the night profile for control rules use the Home Assistant time zone. Expert mode exposes calibration, radar zones, diagnostics and the thermal test. Changing the mode does not grant administrator permissions.

### Zeref Sleep

The panel checks CO₂ drops over 15 and 30 minutes and merges overlapping periods. These are estimates. An administrator can add, edit or dismiss ventilation events when the station provides the journal. Both panels share the corrections stored on the station. Recorder measurements stay unchanged.

When Recorder history is available, weekly coverage excludes periods when any of the four sensors was unavailable.
The panel can include earlier readings after an ESPHome sensor changes its name or entity ID.
It checks the station, sub-device, channel, read permissions and units. Ambiguous matches are skipped.
Suggestions within 15 minutes of each other share priority. For a changing CO₂ trend, the forecast limits extrapolation.
The day comparison JSON includes yesterday's original points even before today's first reading.

Open **Air → Night report** and select 7 days. Choose a completed night to inspect room conditions. The index is the percentage of measured time with CO₂, PM2.5, temperature and humidity all in range. It requires 80% coverage and at least two intervals. It cannot measure sleep quality.

The selected night shows up to two morning suggestions for deviations lasting at least 30 minutes. The CO₂ forecast for 15 and 30 minutes uses recent readings. Expand its error summary to compare past estimates with observations. Air exchange is an estimate based on a sustained CO₂ drop, no detected presence, even mixing and an assumed background of 420 ppm.

### Room and night settings

Firmware 0.12.0 adds room profiles under Presence and lighting under Night & sound. Manual range 0 keeps the radar's original response. Room profiles filter presence for lighting while preserving radar thresholds and raw occupancy history. A profile change can affect automations using Presence. Night scenes start disabled. Preview runs in the browser. The guide requires presence and darkness. Dawn uses the last 30 minutes of quiet hours. Both respect the night brightness limit.

Administrators can store five independent sets of 32 radar thresholds under Calibration. Applying a set requires confirmation. Save the current thresholds as the main backup to keep them after reboot. Restore the main backup to undo an unsaved change.

Under Ring, administrators can adjust the estimated RGB power limit and glare compensation. The limit excludes board power and idle current. The glare calculator runs locally. Compensation starts at zero and preserves raw readings. Older firmware hides unsupported controls.

### Thermal Test

The active test stays visible above the overview cards. The report keeps its progress while readings refresh.

With firmware 0.10.1, select **Light & sound → Thermal Test**. An administrator can prepare, confirm and stop the 105-minute test. Check the power limits first and supervise the entire cycle. The test measures air near SEN66. It cannot certify enclosure safety. Optionally compare a °C sensor from Recorder after the run. Export JSON before rebooting or starting again.

### Install with Marketplace

Use an administrator account on Home Assistant 2026.12.2 or later. For firmware 0.13.1 keep the existing **ESPHome** entry. Keep the device language selector enabled.

1. Open **Settings → Marketplace → Add from link**. Connect GitHub if prompted.
2. Paste `https://github.com/zeref-inc/zeref-comfort-air-ha`. Choose **Integration** if asked, then **Add**.
3. Open **Zeref Comfort Air**, install the stable release and restart Home Assistant if requested.
4. Confirm the discovered Zeref panel once, or add **Zeref Comfort Air** in **Settings → Devices & services**. Open the sidebar and select your monitor.

Already installed through Marketplace? Go to **Settings → Updates**, update the integration and restart Home Assistant. Keep the existing ESPHome and Zeref entries. No device reflash is required. The web link works on your LAN. Screenshots show simulated readings. The Zeref score is a custom 0–100 scale, separate from the 24-hour comparison.

<a id="ru"></a>
## Русский

[Система · прошивка 0.9.3](system.png) · [0.2.4](CHANGELOG.md)

Zeref Comfort Air измеряет CO₂, концентрацию частиц, VOC, NOx, температуру и влажность, определяет присутствие. Панель показывает, что влияет на индекс воздуха, и сводку за сутки. Можно настроить кольцо, светильник, расписание тишины и радар. Одна панель обслуживает несколько датчиков. Выбор языка синхронизируется с веб-интерфейсом устройства.

### Zeref API v1 в 0.8.0

После обновления панели ESPHome 0.13.1 продолжает работать. Перепрошивка не требуется, автоматического переноса сущностей нет. Zeref API v1 также поддерживает предварительную версию ESP-IDF 0.14.0-rc.2. Часть функций ESPHome, включая управление OTA и калибровкой радара, через этот API недоступна.

1. Перед переносом создайте резервную копию HA. Убедитесь, что владелец подтвердил прошивку в панели станции. В пробном режиме HA только читает данные. Отключите только запись ESPHome этой станции и оставьте её в HA.
2. В интеграции Zeref Comfort Air добавьте **Станцию Zeref API**. Введите локальный IPv4 и действующий пароль панели с учётом пробелов. Если станция сохранила прежний пароль панели ESPHome, он подойдёт. Используйте доверенную сеть. HTTP Basic передаёт данные без TLS.
3. Перед подтверждением сверьте полный MAC, общее число сущностей и число совпадений. Сущности без соответствия останутся в реестре без новых показаний. История Recorder сохранится под прежними идентификаторами. Интеграция не импортирует архив станции и не заполняет пропуски.

Сохраните обе записи после переноса. При удалении станции можно потерять её сущности. Для отмены переноса восстановите резервную копию HA. Для смены адреса или пароля откройте повторную настройку станции.

### Zeref Setup и часовой пояс

С прошивкой 0.13.1 подключите станцию к Wi-Fi и добавьте её через ESPHome. Администратор может открыть **Устройство → Система → Открыть Zeref Setup**, чтобы проверить язык, автономный часовой пояс, комнату, профиль радара и режим интерфейса. Если закрыть мастер до сохранения, текущие настройки сохранятся. Для смены Wi-Fi перейдите по ссылке на станцию в доверенной сети. Вводите пароль только на локальной странице станции по HTTP.

Станция принимает часовой пояс Home Assistant и помнит его при потере связи. Ручной пояс предназначен для автономной работы. Ночной отчёт и ночной профиль правил используют часовой пояс Home Assistant. Режим эксперта открывает калибровку, зоны радара, диагностику и тест нагрева. Права администратора при смене режима не меняются.

### Zeref Sleep

Панель ищет спады CO₂ за 15 и 30 минут и объединяет пересекающиеся эпизоды. Это оценка. Если станция поддерживает журнал, администратор может добавлять и редактировать проветривания или отклонять ложные срабатывания. Станция хранит общие правки для обеих панелей. Измерения в Recorder сохраняются без изменений.

При наличии истории состояний недельный отчёт исключает время недоступности любого из четырёх датчиков.
После смены имени или entity_id датчика ESPHome панель может использовать прежние измерения.
Проверяются станция, подустройство, канал, права чтения и единицы. Неоднозначные совпадения исключаются.
Разница до 15 минут означает равный приоритет рекомендаций. Для меняющегося тренда CO₂ ограничена
экстраполяция. JSON сравнения дней содержит вчерашние данные и до первой сегодняшней точки.

Откройте **Воздух → Ночной отчёт**, выберите 7 дней и нажмите на дату завершённой ночи. Индекс показывает долю измеренного времени, когда CO₂, PM2.5, температура и влажность одновременно находились в диапазоне. Требуется покрытие от 80 % и минимум два интервала. По индексу нельзя определить качество сна.

Выберите ночь, чтобы увидеть до двух утренних рекомендаций по отклонениям от 30 минут. Прогноз CO₂ на 15 и 30 минут использует последние показания. Раскройте строку с ошибкой, чтобы сравнить прогнозы за сутки с измерениями. Оценка воздухообмена возможна при устойчивом спаде CO₂ и нулевом присутствии по радару. Предполагаются равномерное перемешивание и фон 420 ppm.

### Комната и ночная подсветка

С прошивкой 0.12.0 в «Присутствии» можно выбрать профиль комнаты. Для исходной реакции радара выберите ручной режим и дальность 0. Профиль влияет на свет и автоматизации по присутствию. Пороги радара и исходный сигнал для архива сохраняются. В разделе «Ночь и звук» есть предпросмотр без команд станции. Сцены по умолчанию выключены. Ориентир требует присутствия и темноты. Рассвет занимает последние 30 минут тихих часов. Обе сцены учитывают ночной предел яркости.

В «Калибровке» администратор может сохранить пять наборов по 32 порога радара. Применение требует подтверждения. Чтобы сохранить изменения после перезапуска, запишите текущие пороги в основную копию. Чтобы отменить несохранённые изменения, восстановите основную копию.

В «Кольце» администратор может задать лимит расчётной мощности RGB и поправку на засветку. Лимит не учитывает плату и ток покоя. Калькулятор засветки работает в браузере. Начальная поправка равна нулю. Исходные показания сохраняются. На прежних прошивках панель скрывает недоступные функции.

### Тест нагрева

Во время теста статус виден над карточками обзора. Обновление показаний сохраняет прогресс отчёта.

С прошивкой 0.10.1 открой **Свет и звук → Тест нагрева**. Администратор может подготовить, подтвердить и остановить тест. Проверь питание и наблюдай за всеми 105 минутами. SEN66 измеряет воздух, по этим данным нельзя судить о безопасности корпуса. После завершения можно выбрать эталон в °C из Recorder. Сохрани JSON до перезапуска или нового теста.

### Установка через Marketplace

Нужны права администратора и Home Assistant от 2026.12.2. Для прошивки 0.13.1 сохраните существующее подключение **ESPHome**. Оставьте включённой сущность выбора языка.

1. Откройте **Настройки → Marketplace → Добавить по ссылке**. При запросе подключите GitHub.
2. Вставьте `https://github.com/zeref-inc/zeref-comfort-air-ha`. При необходимости выберите тип **Интеграция**. Нажмите **Добавить**.
3. Откройте **Zeref Comfort Air**, установите стабильную версию и перезапустите HA, если появится запрос.
4. Подтвердите обнаруженную панель один раз. Если она не появилась, откройте **Настройки → Устройства и службы → Добавить интеграцию → Zeref Comfort Air**. Выберите датчик в боковой панели.

Для обновления откройте **Настройки → Обновления**, обновите интеграцию и перезапустите HA. Сохраните обе записи Zeref и ESPHome. Перепрошивка не требуется. Ссылка на веб-панель работает в локальной сети. На скриншотах демонстрационные данные. Индекс Zeref от 0 до 100 рассчитывается отдельно от суточного сравнения.

<a id="pl"></a>
## Polski

[System · oprogramowanie 0.9.3](system.png) · [0.2.4](CHANGELOG.md)

Zeref Comfort Air mierzy CO₂, stężenie pyłów, VOC, NOx, temperaturę i wilgotność oraz wykrywa obecność. Panel pokazuje, co wpływa na wynik jakości powietrza, oraz podsumowanie z ostatniej doby. Możesz sterować pierścieniem LED, lampką, trybem nocnym i radarem. Jeden panel obsługuje wiele urządzeń. Wybór języka jest wspólny dla panelu i strony urządzenia.

### Zeref API v1 w 0.8.0

Po aktualizacji panelu ESPHome 0.13.1 nadal działa. Nie trzeba zmieniać oprogramowania stacji. Encje nie są przenoszone automatycznie. Zeref API v1 obsługuje również wersję testową ESP-IDF 0.14.0-rc.2. Niektóre funkcje ESPHome, w tym sterowanie OTA i kalibracją radaru, są niedostępne przez ten interfejs.

1. Przed przeniesieniem wykonaj kopię zapasową HA. Sprawdź, czy właściciel zatwierdził oprogramowanie w panelu stacji. W trybie próbnym HA tylko odczytuje dane. Wyłącz wyłącznie wpis ESPHome tej stacji i zachowaj go w HA.
2. W integracji Zeref Comfort Air dodaj **Stację Zeref API**. Podaj prywatny adres IPv4 i aktualne hasło do panelu stacji ze wszystkimi spacjami. Jeśli stacja zachowała poprzednie hasło do panelu ESPHome, możesz go użyć. Korzystaj z zaufanej sieci. HTTP Basic przesyła dane bez TLS.
3. Przed zatwierdzeniem sprawdź pełny adres MAC, liczbę wszystkich encji i liczbę dopasowań. Niedopasowane encje pozostaną w rejestrze bez nowych odczytów. Recorder zachowa historię pod tymi samymi identyfikatorami. Integracja nie importuje archiwum stacji ani nie uzupełnia luk.

Po przeniesieniu zachowaj oba wpisy. Usunięcie stacji może usunąć jej encje. Aby cofnąć przeniesienie, przywróć kopię HA. Aby zmienić adres lub hasło, otwórz ponowną konfigurację stacji.

### Zeref Setup i strefa czasowa

Z oprogramowaniem 0.13.1 połącz stację z Wi-Fi i dodaj ją przez ESPHome. Administrator może otworzyć **Urządzenie → System → Otwórz Zeref Setup**, aby sprawdzić język, strefę czasową do pracy samodzielnej, nazwę pokoju, profil radaru i tryb interfejsu. Zamknięcie kreatora przed zapisem zachowuje bieżące ustawienia. Aby zmienić Wi-Fi, skorzystaj z odnośnika do stacji w zaufanej sieci. Hasło wpisz tylko na lokalnej stronie HTTP stacji.

Stacja pobiera strefę czasową z Home Assistant i pamięta ją po utracie połączenia. Ręczne ustawienie służy do pracy samodzielnej. Raport nocny i profil nocny reguł używają strefy Home Assistant. Tryb eksperta udostępnia kalibrację, strefy radaru, diagnostykę i test nagrzewania. Zmiana trybu nie nadaje uprawnień administratora.

### Zeref Sleep

Panel wykrywa spadki CO₂ w przedziałach 15 i 30 minut i łączy nakładające się okresy. Wynik jest szacunkowy. Jeśli stacja obsługuje dziennik, administrator może dodawać i edytować okresy wietrzenia lub odrzucać błędne wykrycia. Oba panele korzystają z korekt zapisanych na stacji. Pomiary w Recorder pozostają bez zmian.

Gdy Recorder zawiera historię stanów, raport tygodniowy pomija czas niedostępności któregokolwiek z czterech czujników.
Po zmianie nazwy lub entity_id czujnika ESPHome panel może uwzględnić wcześniejsze pomiary.
Sprawdza stację, urządzenie podrzędne, kanał, uprawnienia do odczytu i jednostki. Pomija niejednoznaczne dopasowania.
Wskazówki z różnicą do 15 minut mają równy priorytet. Prognoza ogranicza ekstrapolację przy zmiennym trendzie CO₂.
Plik JSON z porównaniem dni zawiera wczorajsze dane również przed pierwszym dzisiejszym pomiarem.

Otwórz **Powietrze → Raport nocny**, wybierz 7 dni i datę zakończonej nocy. Wskaźnik pokazuje procent zmierzonego czasu, gdy CO₂, PM2.5, temperatura i wilgotność były jednocześnie w zakresie. Wymaga pokrycia co najmniej 80% nocy i dwóch przedziałów. Nie określa jakości snu.

Dla wybranej nocy zobaczysz do dwóch porannych wskazówek dotyczących odchyleń trwających co najmniej 30 minut. Prognoza CO₂ na 15 i 30 minut korzysta z ostatnich odczytów. Rozwiń opis błędu, aby porównać prognozy z pomiarami z ostatniej doby. Szacujemy wymianę powietrza przy trwałym spadku CO₂ i braku wykrytej obecności. Zakładamy równomierne wymieszanie i tło 420 ppm.

### Pokój i oświetlenie nocne

Wersja 0.12.0 urządzenia dodaje profile pomieszczeń w sekcji Obecność. Ręczny zasięg 0 zachowuje pierwotną reakcję radaru. Profil wpływa na światło i automatyzacje obecności. Progi radaru i surowy sygnał w archiwum pozostają bez zmian. W sekcji Noc i dźwięk podgląd działa w przeglądarce. Sceny są domyślnie wyłączone. Światło nocne wymaga obecności i ciemności. Świt trwa przez ostatnie 30 minut ciszy nocnej. Obie sceny uwzględniają nocny limit jasności.

W sekcji Kalibracja administrator może zapisać pięć zestawów po 32 progi radaru. Zastosowanie zestawu wymaga potwierdzenia. Zapisz bieżące progi jako główną kopię, aby zachować je po ponownym uruchomieniu. Przywróć główną kopię, aby cofnąć niezapisaną zmianę.

W sekcji Pierścień administrator może ustawić limit szacowanej mocy RGB i korektę odblasku. Limit nie uwzględnia poboru płytki ani prądu spoczynkowego. Kalkulator odblasku działa w przeglądarce. Początkowa korekta wynosi zero. Surowe pomiary pozostają bez zmian. Przy starszym oprogramowaniu panel ukrywa niedostępne funkcje.

### Test nagrzewania

Podczas testu stan jest widoczny nad kartami przeglądu. Odświeżanie pomiarów zachowuje postęp raportu.

Z oprogramowaniem 0.10.1 wybierz **Światło i dźwięk → Test nagrzewania**. Administrator może przygotować, potwierdzić i zatrzymać test. Sprawdź zasilanie i nadzoruj cały cykl 105 minut. SEN66 mierzy powietrze. Test nie ocenia bezpieczeństwa obudowy. Po zakończeniu można wybrać czujnik odniesienia w °C z Recorder. Zapisz JSON przed restartem lub nowym testem.

### Instalacja przez Marketplace

Wymagane jest konto administratora i Home Assistant od wersji 2026.12.2. Dla oprogramowania 0.13.1 zachowaj dotychczasowe połączenie **ESPHome**. Pozostaw włączoną encję wyboru języka.

1. Otwórz **Ustawienia → Marketplace → Dodaj z linku**. W razie potrzeby połącz konto GitHub.
2. Wklej `https://github.com/zeref-inc/zeref-comfort-air-ha`. Jeśli pojawi się pytanie o typ, wybierz **Integracja** i kliknij **Dodaj**.
3. Zainstaluj stabilną wersję **Zeref Comfort Air**. Uruchom ponownie HA, jeśli pojawi się taki komunikat.
4. Potwierdź wykrycie panelu lub dodaj **Zeref Comfort Air** w **Ustawienia → Urządzenia i usługi**. Wybierz czujnik w panelu bocznym.

Aktualizacja jest dostępna w **Ustawienia → Aktualizacje**. Po instalacji uruchom ponownie HA. Zachowaj wpisy ESPHome i Zeref. Aktualizacja oprogramowania urządzenia nie jest wymagana. Link do strony urządzenia działa w sieci lokalnej. Zrzuty ekranu zawierają dane przykładowe. Wynik Zeref w skali 0–100 jest niezależny od porównania dobowego.

## Support

[Marketplace documentation](https://www.home-assistant.io/integrations/marketplace/) · [ESPHome documentation](https://www.home-assistant.io/integrations/esphome/) · [MIT license](LICENSE)

Include HA, integration and firmware versions in issue reports. Remove credentials, tokens and device identifiers from logs. Factory reset erases Wi-Fi and device settings.
