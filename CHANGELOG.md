## Zeref Comfort Air 0.8.0 · Zeref API v1

- RU · Одна панель для ESPHome и Zeref API. Добавлены привязка по MAC, смена адреса, подтверждаемый перенос сущностей с сохранением связей Recorder и прямое чтение Thermal Test. Поддержан прежний пароль панели ESPHome. До подтверждения пробной прошивки HA только читает данные станции. Перед переносом видно, сколько сущностей из общего числа сопоставлено с API. Сохранены классы датчиков и правила накопления статистики ESPHome.
- PL · Wspólny panel ESPHome i Zeref API. Dodano powiązanie z adresem MAC, zmianę adresu IP, potwierdzane przeniesienie encji z zachowaniem historii Recorder oraz bezpośredni odczyt Thermal Test. Można użyć dotychczasowego hasła do panelu ESPHome. Do czasu zatwierdzenia wersji próbnej HA tylko odczytuje dane stacji. Przed przeniesieniem widać liczbę dopasowań i wszystkich encji. Zachowano klasy czujników i zasady gromadzenia statystyk ESPHome.
- EN · One panel for ESPHome and Zeref API. Adds MAC-based pairing, address changes, confirmed entity transfer preserving Recorder links and direct Thermal Test reads. HA accepts the previous ESPHome panel password and only reads the station until the owner confirms the trial firmware. The confirmation shows matched and total entity counts. Sensor classes and statistics settings match ESPHome.

## Zeref Comfort Air 0.7.0 · Zeref Setup

- RU · Администратор может повторно открыть Zeref Setup в разделе «Устройство → Система». Станция принимает часовой пояс HA. Режим эксперта открывает калибровки и диагностику. Zeref Sleep объединяет проветривания за 15 и 30 минут и показывает правки из журнала станции. Исправлено повторное обновление отчёта Zeref Thermal Test.
- PL · Administrator może ponownie otworzyć Zeref Setup w sekcji „Urządzenie → System”. Stacja pobiera strefę czasową z HA. Tryb eksperta udostępnia kalibrację i diagnostykę. Zeref Sleep łączy okresy wietrzenia wykryte w oknach 15 i 30 minut i pokazuje korekty z dziennika stacji. Usunięto ciągłe odświeżanie raportu Zeref Thermal Test.
- EN · Administrators can reopen Zeref Setup under Device → System. The station uses the HA time zone. Expert mode exposes calibration and diagnostics. Zeref Sleep merges ventilation events detected over 15 and 30 minutes and shows edits from the station journal. Fixed repeated refreshes of the Zeref Thermal Test report.

## Zeref Comfort Air 0.6.0

- RU · Профили комнат, пресеты калибровки, ночной ориентир, рассвет, расчётный лимит RGB и поправка на засветку. Управление доступно с прошивкой 0.12.0.
- PL · Profile pokoi, zestawy kalibracji, światło nocne, świt, szacowany limit mocy RGB i korekta odblasku. Sterowanie jest dostępne z oprogramowaniem 0.12.0.
- EN · Room profiles, calibration presets, night guide, dawn preview, estimated RGB power limit and glare correction. The new controls require firmware 0.12.0.

## Zeref Comfort Air 0.5.1

- RU · Zeref Sleep снова учитывает историю Recorder после смены имён датчиков ESPHome. Для идентификаторов с
  разделителем / проверяются станция, подустройство и канал.
- PL · Zeref Sleep ponownie uwzględnia historię z rejestratora po zmianie nazw czujników ESPHome. W przypadku
  identyfikatorów z separatorem / sprawdza stację, urządzenie podrzędne i kanał.
- EN · Zeref Sleep can use earlier Recorder readings after ESPHome sensor names change. For slash-separated IDs it
  checks the station, sub-device and channel.

## Zeref Comfort Air 0.5.0

- RU · Zeref Sleep показывает семь завершённых ночей, покрытие и индекс условий комнаты. Экспорт CSV и JSON.
- PL · Zeref Sleep pokazuje siedem zakończonych nocy, pokrycie danych i wskaźnik warunków w pokoju. Eksport CSV i JSON.
- EN · Zeref Sleep shows seven completed nights, data coverage and a room conditions index. CSV and JSON export.

- RU · Утренние рекомендации по выбранной ночи, прогноз CO₂ на 15 и 30 минут, проверка ошибки за сутки и оценка воздухообмена с учётом присутствия.
- PL · Poranne wskazówki dla wybranej nocy, prognoza CO₂ na 15 i 30 minut, błąd z ostatniej doby i oszacowanie wymiany powietrza z uwzględnieniem obecności.
- EN · Morning suggestions for the selected night, 15 and 30 minute CO₂ forecasts, 24-hour error review and an air exchange estimate that checks occupancy.

- RU · Восстановление истории при смене имён, учёт пропусков и короткого присутствия, устойчивый порядок советов, ограничение прогноза CO₂ и экспорт JSON с полуночи.
- PL · Historia po zmianie nazw, obsługa luk i krótkiej obecności, stabilna kolejność wskazówek, ograniczenie prognozy CO₂ i eksport JSON od północy.
- EN · History across renames, availability gaps, short presence events, stable tips, bounded CO₂ forecasts and midnight JSON export.

## Zeref Comfort Air 0.4.1

- RU · Zeref Thermal Test. Автономный цикл 105 минут, подтверждение, остановка, график, оценка и экспорт JSON.
- PL · Zeref Thermal Test. Samodzielny cykl 105 minut, potwierdzenie, zatrzymanie, wykres, ocena i eksport JSON.
- EN · Zeref Thermal Test. Standalone 105-minute cycle, confirmation, stop control, chart, estimate and JSON export.

Requires firmware 0.10.1 for Thermal Test. Administrator commands and optional temperature reference from Recorder.

## Zeref Comfort Air 0.4.0

- RU · Масштаб по данным, оси, жесты, выбор дат, сравнение дней, годовая история, оценка покрытия и ночные отчёты в CSV и JSON.
- PL · Automatyczna skala, osie, gesty, wybór dat, porównanie dni, historia roczna, pokrycie danych i raporty nocne w CSV i JSON.
- EN · Data-aware axes, pinch zoom, date filters, day comparison, yearly history, coverage and night reports in CSV and JSON.

HA Recorder · Сравнение комнат и активность техники / Porównanie pomieszczeń i aktywność urządzeń / Room comparison and equipment activity.

## Zeref Comfort Air 0.3.1

- RU · Разделы объединены в группы, на телефоне доступно единое меню. Исправлены отступы, даты и масштаб графика истории.
- PL · Sekcje w grupach i jedno menu na telefonie. Poprawiono odstępy, daty i skalę wykresu historii.
- EN · Grouped navigation and one mobile menu. Improved card spacing, dates and history chart scale.

Zeref Home · Компактные карточки комнат и сворачиваемые команды / Kompaktowe karty pomieszczeń i zwijane akcje / Compact room cards and collapsible actions.

## Zeref Comfort Air 0.3.0

**RU** Графики Recorder и CSV, оценка динамики CO₂, ночные отчёты, Zeref Home и групповые действия. Администратор может настроить общие уведомления и автоматическое управление внешними устройствами. Правила изначально выключены. Для полного набора показателей используй прошивку 0.9.8.

**PL** Wykresy Recorder, CSV, trend CO₂, raporty nocne, Zeref Home i operacje grupowe. Administrator może skonfigurować wspólne powiadomienia i sterowanie urządzeniami zewnętrznymi. Reguły są domyślnie wyłączone. Pełny zestaw danych wymaga wersji 0.9.8.

**EN** Recorder charts, CSV, CO₂ trends, night reports, Zeref Home and group actions. Admins can opt in to shared notifications and external equipment control. Rules start disabled. Use firmware 0.9.8 for all metrics.

## Zeref Comfort Air 0.2.7

**RU** Исправлены отступы и переносы в обслуживании. Статусы выровнены по строкам, журнал событий вынесен в отдельную карточку. Сброс Wi-Fi отделён от обычных действий. Совместимо с прошивками 0.9.4 и 0.9.5.

**PL** Poprawiono odstępy, układ przycisków i wiersze stanu. Dziennik zdarzeń ma osobną kartę, a reset Wi-Fi oddzielono od pozostałych działań. Zgodność z wersjami 0.9.4 i 0.9.5.

**EN** Fixed maintenance spacing, responsive controls and status rows. Events have a separate card. Wi-Fi reset is separated from routine actions. Compatible with firmware 0.9.4 and 0.9.5.

## Zeref Comfort Air 0.2.6

**RU** В разделе «Система» появились состояние датчиков, результат проверки загрузки, последние события и диагностический отчёт. Администратор может запросить показания, перенести 23 настройки в JSON и сбросить Wi-Fi выбранного устройства. Нужна прошивка 0.9.4. Пороги калибровки и пароли остаются на устройстве.

**PL** W zakładce System dostępne są stan czujników, wynik testu rozruchu, dziennik i raport diagnostyczny. Administrator może odpytać czujniki, przenieść 23 ustawienia przez JSON i zresetować Wi-Fi wybranego urządzenia. Wymaga wersji 0.9.4. Progi kalibracji i hasła pozostają na urządzeniu.

**EN** System now shows sensor health, startup checks, events and a downloadable report. Admins can poll sensors, transfer 23 settings as JSON and reset Wi-Fi on the selected device. Requires firmware 0.9.4. Calibration thresholds and passwords remain on the device.
# Changelog

## Zeref Comfort Air 0.2.5

**Русский** · Рядом с именем каждого датчика в списке показана комната из Home Assistant. Администратор может переименовать выбранное устройство или вернуть исходное имя. Зона и идентификаторы сущностей сохраняются.

**Polski** · Lista urządzeń pokazuje nazwę pomieszczenia w nawiasach. Administrator może zmienić nazwę urządzenia w Home Assistant lub przywrócić nazwę domyślną.

**English** · The device selector shows the assigned Home Assistant area in parentheses. Administrators can rename a device or restore its default name. Includes the System tab for firmware 0.9.3. Restart Home Assistant after updating.

## Zeref Comfort Air 0.2.4

**English** · The new System tab uses your selected ESPHome device. Check and install firmware, set automatic installation hours, cancel pending installation, see progress, diagnostics, firmware history and 24-hour PM storage status. The complete feature set requires firmware 0.9.3. Restart Home Assistant after updating.

**Русский** · Вкладка «Система» показывает сведения о выбранном датчике, версии прошивки, состояние хранения суточной статистики и ход обновления. Администратор может проверять и устанавливать прошивку, менять расписание и отменять запланированную установку. Для всех функций нужна прошивка 0.9.3. После обновления перезапустите Home Assistant.

**Polski** · Karta System pokazuje diagnostykę wybranego urządzenia, historię wersji, stan zapisu pomiarów PM z 24 godzin i postęp aktualizacji. Administrator może sprawdzać i instalować aktualizacje, ustalać godziny oraz anulować zaplanowaną instalację. Pełna obsługa wymaga wersji 0.9.3. Uruchom Home Assistant ponownie po aktualizacji.

## Zeref Comfort Air 0.2.3

**English** · Marketplace categories for air quality, motion and presence, temperature and humidity. Updated installation guides, branding and project badges. The release includes the MIT license and updated CI checks. Restart Home Assistant after updating. No firmware change is required.

**Русский** · Добавлены категории качества воздуха, присутствия, температуры и влажности. Обновлены оформление и инструкции Marketplace. В релиз включены лицензия MIT и обновлённые проверки GitHub Actions. После обновления перезапустите Home Assistant. Прошивка датчика остаётся прежней.

**Polski** · Dodano kategorie jakości powietrza, ruchu i obecności oraz temperatury i wilgotności. Odświeżono wygląd dokumentacji i instrukcje Marketplace. Wydanie zawiera licencję MIT oraz zaktualizowane kontrole GitHub Actions. Po aktualizacji uruchom ponownie Home Assistant. Nie trzeba aktualizować urządzenia.

## Zeref Comfort Air 0.2.2

- Dedicated air summary above navigation and a localized explanation of the Zeref score.
- Device selection, local web link, themed layout and sidebar icon.
- Requires ESPHome entities. Restart Home Assistant after upgrading.
