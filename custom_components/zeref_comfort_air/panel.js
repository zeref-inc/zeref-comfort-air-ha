(()=>{
const [groups,rows,labels]=[[["Воздух", "Powietrze", "Air"], ["За сутки", "Doba", "24 hours"], ["Светильник", "Lampka", "Lamp"], ["Кольцо", "Pierścień", "Ring"], ["Ночь и звук", "Noc i dźwięk", "Night & sound"], ["Присутствие", "Obecność", "Presence"], ["Калибровка", "Kalibracja", "Calibration"], ["Диагностика", "Diagnostyka", "Diagnostics"], ["Зоны радара", "Strefy radaru", "Radar gates"]], [[0, "sensor", "Индекс качества воздуха", "Wskaźnik jakości powietrza", "Zeref Air Quality (prototype)"], [0, "sensor", "Качество воздуха", "Jakość powietrza", "Zeref air quality category"], [0, "sensor", "Основной фактор", "Główny czynnik", "Zeref air quality main reason"], [0, "sensor", "CO₂", "CO₂", "CO2"], [0, "sensor", "PM2.5", "PM2.5", "PM2.5"], [0, "sensor", "PM10", "PM10", "PM10"], [0, "sensor", "PM1.0", "PM1.0", "PM1.0"], [0, "sensor", "PM4.0", "PM4.0", "PM4.0"], [0, "sensor", "Индекс VOC", "Indeks VOC", "VOC index"], [0, "sensor", "Индекс NOx", "Indeks NOx", "NOx index"], [0, "sensor", "Температура воздуха", "Temperatura powietrza", "Air temperature"], [0, "sensor", "Относительная влажность", "Wilgotność względna", "Relative humidity"], [0, "sensor", "Микроклимат", "Komfort w pomieszczeniu", "Zeref room comfort"], [0, "sensor", "Освещённость", "Natężenie oświetlenia", "Illuminance"], [0, "sensor", "УФ-индекс", "Indeks UV", "UV index"], [0, "sensor", "Сводка по воздуху", "Podsumowanie jakości powietrza", "Zeref air quality summary"], [1, "sensor", "Среднее PM2.5 за период до 24 ч", "Średnia PM2.5 do 24 h", "PM2.5 rolling mean (up to 24h)"], [1, "sensor", "Среднее PM10 за период до 24 ч", "Średnia PM10 do 24 h", "PM10 rolling mean (up to 24h)"], [1, "sensor", "Время наблюдения за сутки", "Czas pomiarów w ciągu doby", "PM 24h data coverage"], [1, "sensor", "PM2.5 к ориентиру ВОЗ", "PM2.5 względem zaleceń WHO", "PM2.5 24h to WHO guideline"], [1, "sensor", "PM10 к ориентиру ВОЗ", "PM10 względem zaleceń WHO", "PM10 24h to WHO guideline"], [1, "sensor", "Сравнение с рекомендациями ВОЗ", "Porównanie z zaleceniami WHO", "WHO 24h PM guideline status"], [2, "switch", "Светильник при входе", "Lampka po wejściu", "Presence lamp"], [2, "switch", "Только в ночные часы", "Tylko w godzinach nocnych", "Lamp only during quiet hours"], [2, "number", "Яркость светильника", "Jasność lampki", "Lamp brightness"], [2, "number", "Время свечения", "Czas świecenia", "Lamp duration"], [2, "number", "Время отсутствия для нового запуска", "Czas nieobecności do ponownego włączenia", "Lamp rearm delay"], [2, "number", "Порог темноты", "Próg ciemności", "Lamp darkness threshold"], [3, "switch", "Питание кольца и светильника", "Włącznik pierścienia i lampki", "LED ring enabled"], [3, "sensor", "Состояние кольца", "Stan pierścienia", "LED ring status"], [3, "select", "Эффект кольца", "Efekt pierścienia", "Ring effect"], [3, "switch", "Индикация только при присутствии", "Sygnalizacja tylko przy obecności", "LED ring only on presence"], [3, "switch", "Автояркость индикации", "Automatyczna jasność sygnalizacji", "LED ring auto brightness"], [3, "number", "Ручная яркость индикации", "Ręczna jasność sygnalizacji", "LED ring brightness"], [3, "button", "Проверить цвета кольца", "Test kolorów pierścienia", "LED ring wire test"], [4, "switch", "Ночной режим", "Tryb nocny", "Quiet night mode"], [4, "sensor", "Состояние ночного режима", "Stan trybu nocnego", "Quiet night status"], [4, "time", "Начало ночи", "Początek nocy", "Quiet hours start"], [4, "time", "Конец ночи", "Koniec nocy", "Quiet hours end"], [4, "number", "Предел яркости индикации ночью", "Limit jasności sygnalizacji w nocy", "Quiet hours LED maximum brightness"], [4, "switch", "Звуковые предупреждения", "Alarmy dźwiękowe", "Buzzer enabled"], [4, "button", "Проверить звук", "Test dźwięku", "Buzzer test"], [5, "binary_sensor", "Присутствие человека", "Obecność osoby", "Presence"], [5, "sensor", "Расстояние до человека", "Odległość od osoby", "Presence distance"], [5, "binary_sensor", "Необработанный сигнал радара", "Surowy sygnał radaru", "Radar raw presence"], [5, "number", "Задержка определения отсутствия", "Opóźnienie wykrycia nieobecności", "Radar absence delay"], [5, "number", "Частота отчётов радара", "Częstotliwość raportów radaru", "Radar status frequency"], [5, "switch", "Краткие отчёты радара", "Skrócone raporty radaru", "Radar minimal output"], [6, "sensor", "Состояние калибровки", "Stan kalibracji", "Radar calibration status"], [6, "sensor", "Ход калибровки", "Postęp kalibracji", "Radar calibration progress"], [6, "sensor", "Состояние резервной копии", "Stan kopii zapasowej", "Radar backup status"], [6, "button", "Откалибровать радар", "Skalibruj radar", "Radar auto calibration"], [6, "button", "Сохранить текущие пороги", "Zapisz aktualne progi", "Radar save current thresholds"], [6, "button", "Восстановить пороги", "Przywróć progi", "Radar restore thresholds"], [7, "binary_sensor", "Датчик света доступен", "Czujnik światła dostępny", "Ambient light sensor available"], [7, "sensor", "Уровень Wi-Fi", "Siła sygnału Wi-Fi", "Wi-Fi RSSI"], [7, "sensor", "Свободная память ESP", "Wolna pamięć ESP", "ESP free heap"], [7, "sensor", "Время цикла ESP", "Czas pętli ESP", "ESP main loop time"], [7, "sensor", "Причина перезапуска ESP", "Przyczyna restartu ESP", "ESP reset reason"], [7, "sensor", "Прошивка радара", "Oprogramowanie radaru", "Radar firmware"], [7, "sensor", "Время с последнего пакета UART", "Czas od ostatniego pakietu UART", "Radar UART RX age"], [7, "switch", "Журнал UART радара", "Dziennik UART radaru", "Radar UART trace"], [7, "sensor", "Результат теста Wi-Fi", "Wynik testu Wi-Fi", "Radar Wi-Fi A-B result"], [7, "button", "Сравнить работу радара с Wi-Fi и без", "Test radaru z Wi-Fi i bez", "Radar Wi-Fi A-B test"], [7, "button", "Перезапустить устройство", "Uruchom ponownie", "Restart"], [7, "button", "Стереть настройки, Wi-Fi и копию радара", "Usuń ustawienia, Wi-Fi i kopię radaru", "Factory reset (erase Wi-Fi and preferences)"], [8, "sensor", "Энергия зоны G0", "Energia strefy G0", "Radar G0 energy"], [8, "sensor", "Энергия зоны G1", "Energia strefy G1", "Radar G1 energy"], [8, "sensor", "Энергия зоны G2", "Energia strefy G2", "Radar G2 energy"], [8, "sensor", "Энергия зоны G3", "Energia strefy G3", "Radar G3 energy"], [8, "sensor", "Энергия зоны G4", "Energia strefy G4", "Radar G4 energy"], [8, "sensor", "Энергия зоны G5", "Energia strefy G5", "Radar G5 energy"], [8, "sensor", "Энергия зоны G6", "Energia strefy G6", "Radar G6 energy"], [8, "sensor", "Энергия зоны G7", "Energia strefy G7", "Radar G7 energy"], [8, "sensor", "Энергия зоны G8", "Energia strefy G8", "Radar G8 energy"], [8, "sensor", "Энергия зоны G9", "Energia strefy G9", "Radar G9 energy"], [8, "sensor", "Энергия зоны G10", "Energia strefy G10", "Radar G10 energy"], [8, "sensor", "Энергия зоны G11", "Energia strefy G11", "Radar G11 energy"], [8, "sensor", "Энергия зоны G12", "Energia strefy G12", "Radar G12 energy"], [8, "sensor", "Энергия зоны G13", "Energia strefy G13", "Radar G13 energy"], [8, "sensor", "Энергия зоны G14", "Energia strefy G14", "Radar G14 energy"], [8, "sensor", "Энергия зоны G15", "Energia strefy G15", "Radar G15 energy"], [-1, "select", "Язык панели", "Język panelu", "Zeref UI language"]], {"Zeref Air Quality (prototype)": ["Индекс качества воздуха", "Wskaźnik jakości powietrza", "Zeref Air Quality (prototype)"], "Zeref air quality category": ["Качество воздуха", "Jakość powietrza", "Zeref air quality category"], "Zeref air quality main reason": ["Основной фактор", "Główny czynnik", "Zeref air quality main reason"], "CO2": ["CO₂", "CO₂", "CO2"], "PM2.5": ["PM2.5", "PM2.5", "PM2.5"], "PM10": ["PM10", "PM10", "PM10"], "PM1.0": ["PM1.0", "PM1.0", "PM1.0"], "PM4.0": ["PM4.0", "PM4.0", "PM4.0"], "VOC index": ["Индекс VOC", "Indeks VOC", "VOC index"], "NOx index": ["Индекс NOx", "Indeks NOx", "NOx index"], "Air temperature": ["Температура воздуха", "Temperatura powietrza", "Air temperature"], "Relative humidity": ["Относительная влажность", "Wilgotność względna", "Relative humidity"], "Zeref room comfort": ["Микроклимат", "Komfort w pomieszczeniu", "Zeref room comfort"], "Illuminance": ["Освещённость", "Natężenie oświetlenia", "Illuminance"], "UV index": ["УФ-индекс", "Indeks UV", "UV index"], "Zeref air quality summary": ["Сводка по воздуху", "Podsumowanie jakości powietrza", "Zeref air quality summary"], "PM2.5 rolling mean (up to 24h)": ["Среднее PM2.5 за период до 24 ч", "Średnia PM2.5 do 24 h", "PM2.5 rolling mean (up to 24h)"], "PM10 rolling mean (up to 24h)": ["Среднее PM10 за период до 24 ч", "Średnia PM10 do 24 h", "PM10 rolling mean (up to 24h)"], "PM 24h data coverage": ["Время наблюдения за сутки", "Czas pomiarów w ciągu doby", "PM 24h data coverage"], "PM2.5 24h to WHO guideline": ["PM2.5 к ориентиру ВОЗ", "PM2.5 względem zaleceń WHO", "PM2.5 24h to WHO guideline"], "PM10 24h to WHO guideline": ["PM10 к ориентиру ВОЗ", "PM10 względem zaleceń WHO", "PM10 24h to WHO guideline"], "WHO 24h PM guideline status": ["Сравнение с рекомендациями ВОЗ", "Porównanie z zaleceniami WHO", "WHO 24h PM guideline status"], "Presence lamp": ["Светильник при входе", "Lampka po wejściu", "Presence lamp"], "Lamp only during quiet hours": ["Только в ночные часы", "Tylko w godzinach nocnych", "Lamp only during quiet hours"], "Lamp brightness": ["Яркость светильника", "Jasność lampki", "Lamp brightness"], "Lamp duration": ["Время свечения", "Czas świecenia", "Lamp duration"], "Lamp rearm delay": ["Время отсутствия для нового запуска", "Czas nieobecności do ponownego włączenia", "Lamp rearm delay"], "Lamp darkness threshold": ["Порог темноты", "Próg ciemności", "Lamp darkness threshold"], "LED ring enabled": ["Питание кольца и светильника", "Włącznik pierścienia i lampki", "LED ring enabled"], "LED ring status": ["Состояние кольца", "Stan pierścienia", "LED ring status"], "Ring effect": ["Эффект кольца", "Efekt pierścienia", "Ring effect"], "LED ring only on presence": ["Индикация только при присутствии", "Sygnalizacja tylko przy obecności", "LED ring only on presence"], "LED ring auto brightness": ["Автояркость индикации", "Automatyczna jasność sygnalizacji", "LED ring auto brightness"], "LED ring brightness": ["Ручная яркость индикации", "Ręczna jasność sygnalizacji", "LED ring brightness"], "LED ring wire test": ["Проверить цвета кольца", "Test kolorów pierścienia", "LED ring wire test"], "Quiet night mode": ["Ночной режим", "Tryb nocny", "Quiet night mode"], "Quiet night status": ["Состояние ночного режима", "Stan trybu nocnego", "Quiet night status"], "Quiet hours start": ["Начало ночи", "Początek nocy", "Quiet hours start"], "Quiet hours end": ["Конец ночи", "Koniec nocy", "Quiet hours end"], "Quiet hours LED maximum brightness": ["Предел яркости индикации ночью", "Limit jasności sygnalizacji w nocy", "Quiet hours LED maximum brightness"], "Buzzer enabled": ["Звуковые предупреждения", "Alarmy dźwiękowe", "Buzzer enabled"], "Buzzer test": ["Проверить звук", "Test dźwięku", "Buzzer test"], "Presence": ["Присутствие человека", "Obecność osoby", "Presence"], "Presence distance": ["Расстояние до человека", "Odległość od osoby", "Presence distance"], "Radar raw presence": ["Необработанный сигнал радара", "Surowy sygnał radaru", "Radar raw presence"], "Radar absence delay": ["Задержка определения отсутствия", "Opóźnienie wykrycia nieobecności", "Radar absence delay"], "Radar status frequency": ["Частота отчётов радара", "Częstotliwość raportów radaru", "Radar status frequency"], "Radar minimal output": ["Краткие отчёты радара", "Skrócone raporty radaru", "Radar minimal output"], "Radar calibration status": ["Состояние калибровки", "Stan kalibracji", "Radar calibration status"], "Radar calibration progress": ["Ход калибровки", "Postęp kalibracji", "Radar calibration progress"], "Radar backup status": ["Состояние резервной копии", "Stan kopii zapasowej", "Radar backup status"], "Radar auto calibration": ["Откалибровать радар", "Skalibruj radar", "Radar auto calibration"], "Radar save current thresholds": ["Сохранить текущие пороги", "Zapisz aktualne progi", "Radar save current thresholds"], "Radar restore thresholds": ["Восстановить пороги", "Przywróć progi", "Radar restore thresholds"], "Ambient light sensor available": ["Датчик света доступен", "Czujnik światła dostępny", "Ambient light sensor available"], "Wi-Fi RSSI": ["Уровень Wi-Fi", "Siła sygnału Wi-Fi", "Wi-Fi RSSI"], "ESP free heap": ["Свободная память ESP", "Wolna pamięć ESP", "ESP free heap"], "ESP main loop time": ["Время цикла ESP", "Czas pętli ESP", "ESP main loop time"], "ESP reset reason": ["Причина перезапуска ESP", "Przyczyna restartu ESP", "ESP reset reason"], "Radar firmware": ["Прошивка радара", "Oprogramowanie radaru", "Radar firmware"], "Radar UART RX age": ["Время с последнего пакета UART", "Czas od ostatniego pakietu UART", "Radar UART RX age"], "Radar UART trace": ["Журнал UART радара", "Dziennik UART radaru", "Radar UART trace"], "Radar Wi-Fi A-B result": ["Результат теста Wi-Fi", "Wynik testu Wi-Fi", "Radar Wi-Fi A-B result"], "Radar Wi-Fi A-B test": ["Сравнить работу радара с Wi-Fi и без", "Test radaru z Wi-Fi i bez", "Radar Wi-Fi A-B test"], "Restart": ["Перезапустить устройство", "Uruchom ponownie", "Restart"], "Factory reset (erase Wi-Fi and preferences)": ["Стереть настройки, Wi-Fi и копию радара", "Usuń ustawienia, Wi-Fi i kopię radaru", "Factory reset (erase Wi-Fi and preferences)"], "Radar G0 energy": ["Энергия зоны G0", "Energia strefy G0", "Radar G0 energy"], "Radar G1 energy": ["Энергия зоны G1", "Energia strefy G1", "Radar G1 energy"], "Radar G2 energy": ["Энергия зоны G2", "Energia strefy G2", "Radar G2 energy"], "Radar G3 energy": ["Энергия зоны G3", "Energia strefy G3", "Radar G3 energy"], "Radar G4 energy": ["Энергия зоны G4", "Energia strefy G4", "Radar G4 energy"], "Radar G5 energy": ["Энергия зоны G5", "Energia strefy G5", "Radar G5 energy"], "Radar G6 energy": ["Энергия зоны G6", "Energia strefy G6", "Radar G6 energy"], "Radar G7 energy": ["Энергия зоны G7", "Energia strefy G7", "Radar G7 energy"], "Radar G8 energy": ["Энергия зоны G8", "Energia strefy G8", "Radar G8 energy"], "Radar G9 energy": ["Энергия зоны G9", "Energia strefy G9", "Radar G9 energy"], "Radar G10 energy": ["Энергия зоны G10", "Energia strefy G10", "Radar G10 energy"], "Radar G11 energy": ["Энергия зоны G11", "Energia strefy G11", "Radar G11 energy"], "Radar G12 energy": ["Энергия зоны G12", "Energia strefy G12", "Radar G12 energy"], "Radar G13 energy": ["Энергия зоны G13", "Energia strefy G13", "Radar G13 energy"], "Radar G14 energy": ["Энергия зоны G14", "Energia strefy G14", "Radar G14 energy"], "Radar G15 energy": ["Энергия зоны G15", "Energia strefy G15", "Radar G15 energy"], "Zeref UI language": ["Язык панели", "Język panelu", "Zeref UI language"], "UI Radar backup status": ["Состояние резервной копии · UI", "Stan kopii zapasowej · UI", "Radar backup status · UI"], "UI LED ring status": ["Состояние кольца · UI", "Stan pierścienia · UI", "LED ring status · UI"], "UI Radar calibration status": ["Состояние калибровки · UI", "Stan kalibracji · UI", "Radar calibration status · UI"], "UI Radar Wi-Fi A-B result": ["Результат теста Wi-Fi · UI", "Wynik testu Wi-Fi · UI", "Radar Wi-Fi A-B result · UI"], "UI Quiet night status": ["Состояние ночного режима · UI", "Stan trybu nocnego · UI", "Quiet night status · UI"], "UI Zeref air quality category": ["Качество воздуха · UI", "Jakość powietrza · UI", "Zeref air quality category · UI"], "UI Zeref air quality main reason": ["Основной фактор · UI", "Główny czynnik · UI", "Zeref air quality main reason · UI"], "UI Zeref room comfort": ["Микроклимат · UI", "Komfort w pomieszczeniu · UI", "Zeref room comfort · UI"], "UI WHO 24h PM guideline status": ["Сравнение с рекомендациями ВОЗ · UI", "Porównanie z zaleceniami WHO · UI", "WHO 24h PM guideline status · UI"], "UI Zeref air quality summary": ["Сводка по воздуху · UI", "Podsumowanie jakości powietrza · UI", "Zeref air quality summary · UI"]}];
const languages=['Русский','Polski','English'];
const fx=['Air Quality','Air Quality Pulse','Rainbow','Moving dot','Breathing','Off','RGB test'];
const fxNames=[['Качество воздуха','Пульсация по качеству воздуха','Радуга','Бегущая точка','Дыхание','Выключено','Тест RGB'],['Jakość powietrza','Pulsowanie jakości powietrza','Tęcza','Ruchomy punkt','Oddech','Wyłączony','Test RGB'],fx];
const hints=[
['Нажми на показатель, чтобы открыть подробности.','Dotknij odczytu, aby zobaczyć szczegóły.','Select a reading for details.'],
['Коэффициент выше 1 означает превышение ориентира ВОЗ. Учитывай полноту данных.','Wartość powyżej 1 przekracza zalecenie WHO. Sprawdź czas pomiarów.','A ratio above 1 exceeds the WHO guideline. Check the coverage first.'],
['Кольцо должно быть включено. Темнота проверяется при входе. После запуска яркость светильника не зависит от ночного лимита.','Włącz pierścień. Pomiar światła następuje przy wejściu. Limit nocny nie dotyczy lampki.','Enable the ring first. Darkness is checked on entry. The lamp ignores the night brightness cap.'],
['Изменение ручной яркости отключает автояркость. Выбор «Выключено» отключает и светильник.','Ręczna zmiana jasności wyłącza automatykę. Wyłączenie pierścienia wyłącza też lampkę.','Manual brightness disables auto brightness. Turning the ring off disables the lamp too.'],
['Тест звука работает и ночью.','Test dźwięku działa również w nocy.','The buzzer test also works at night.'],
['Задержка отсчитывается на самом радаре.','Opóźnienie jest ustawiane w radarze.','The radar handles the absence delay.'],
['После запуска калибровки выйди за 15 секунд и оставь комнату пустой на 2 минуты. Успешная калибровка заменяет копию.','Po uruchomieniu wyjdź w ciągu 15 sekund na 2 minuty. Udana kalibracja nadpisuje kopię.','Leave within 15 seconds and keep the room empty for 2 minutes. Successful calibration replaces the backup.'],
['Тест Wi-Fi на минуту отключает связь. Сброс удаляет Wi-Fi, настройки и резервную копию.','Test odłącza Wi-Fi na minutę. Reset usuwa Wi-Fi, ustawienia i kopię.','The test disconnects Wi-Fi for one minute. Factory reset erases Wi-Fi, settings and the backup.'],
['Отключи краткие отчёты радара. Зоны G3–G15 по умолчанию отключены в Home Assistant.','Wyłącz skrócone raporty. Strefy G3–G15 są domyślnie wyłączone w Home Assistant.','Disable minimal reporting. Enable G3–G15 manually in Home Assistant.']];
groups.push(['История','Historia','History'],['Ночной отчёт','Raport nocny','Night report'])
hints[10]=['Выбери точку на графике. Прогноз по последним замерам.','Wybierz punkt. Prognoza z ostatnich pomiarów.','Select a point. Forecast uses recent readings.']
hints[11]=['Zeref Sleep · Выберите ночь под графиком. В недельной сводке только завершённые ночи.','Zeref Sleep · Wybierz noc pod wykresem. Tydzień obejmuje tylko zakończone noce.','Zeref Sleep · Select a night below the chart. The weekly view includes completed nights only.']
groups.push(['Климат','Klimat','Climate'],['Zeref Home','Zeref Home','Zeref Home'])
hints[12]=['Выбирай только подходящие внешние устройства. Удали конфликтующие автоматизации. Правила работают в HA без открытой панели.','Wybierz odpowiednie urządzenia zewnętrzne. Usuń kolidujące automatyzacje. Reguły działają w HA po zamknięciu panelu.','Choose suitable external devices. Remove conflicting automations. Rules run in HA with the panel closed.']
hints[13]=['Для групповых действий отметь комнаты. Во время OTA оставь вкладку открытой.','Zaznacz pokoje. Podczas OTA nie zamykaj karty.','Select rooms for group actions. Keep this tab open during OTA.']
hints[14]=['Белая подсветка · SEN66','Białe światło · SEN66','White light · SEN66']
// Panel preferences. Option names and their order are persisted on the station.
const zoneKey='text/Zeref Manual zone',clockKey='sensor/Zeref Clock zone'
function knownZone(name){
 if(!name||!/^[A-Za-z][A-Za-z0-9_+./-]*$/.test(name))return ''
 try{new Intl.DateTimeFormat('en',{timeZone:name});return name}catch{return ''}
}
function zoneUI(root,make,t,mode,page,zone,manual,state,allowed,write,local=false){
 if(page!==9||!knownZone(manual))return
 const box=make(root,'ha-card','','mode130 zone130'),source=state?.split('|')[0]
 make(box,'h3',t('Часовой пояс','Strefa czasowa','Time zone'))
 const active=!local||source==='HA'?'Home Assistant':source==='Cached'?
  t('Последний пояс HA','Ostatnia strefa HA','Last HA zone'):t('Станция','Stacja','Station')
 make(box,'p',active+' · '+zone)
 const label=make(box,'label',t('Автономно без HA','Samodzielnie bez HA','Standalone without HA'))
 const pick=make(label,'select')
 for(const name of zoneOptions(manual,zone))make(pick,'option',name).value=name
 pick.value=manual
 const actions=make(box,'div','','modeActions')
 const save=make(actions,'button',t('Сохранить','Zapisz','Save'))
 const recover=local&&source==='Cached'?make(actions,'button',t('Вернуться к ручному поясу','Przywróć ręczną strefę','Use manual zone')):null
 const status=make(box,'div','','bad');status.role='status'
 let busy=false
 const update=()=>{
  pick.disabled=busy||!allowed()
  save.disabled=pick.disabled||pick.value===manual
  if(recover)recover.disabled=pick.disabled
 }
 const submit=async value=>{
  if(!box.isConnected||busy||!allowed())return
  busy=true;update()
  const fail=()=>{
   if(!box.isConnected||!busy)return
   status.textContent=t('Станция не подтвердила выбор','Stacja nie potwierdziła wyboru','Station did not confirm the change')
   busy=false;update()
  }
  status.textContent=''
  const timer=setTimeout(fail,8000)
  try{await write(value)}catch{clearTimeout(timer);fail()}
 }
 pick.onchange=update
 save.onclick=()=>submit(pick.value)
 if(recover)recover.onclick=()=>submit('manual')
 update()
}
const modeKey='select/Zeref Interface mode'
const expertPages=[6,7,8,14]
const expertRows=[34,44,46,47]
function modeUI(root,make,t,mode,page,allowed,write){
 if(!['Setup','Standard','Expert'].includes(mode)||page!==9)return
 const box=make(root,'ha-card','','mode130')
 make(box,'h3',t('Режим интерфейса','Tryb interfejsu','Interface mode'))
 make(box,'p',t('В обычном режиме доступны повседневные настройки. Режим эксперта добавляет калибровки, зоны радара, диагностику и тест нагрева.',
  'Tryb zwykły zawiera codzienne ustawienia. Tryb eksperta dodaje kalibrację, strefy radaru, diagnostykę i test nagrzewania.',
  'Standard mode covers daily controls. Expert mode adds calibration, radar zones, diagnostics and the thermal test.'))
 const actions=make(box,'div','','modeActions')
 const error=make(box,'div','','bad');error.role='status'
 const buttons=[]
 for(const [id,title] of [['Standard',t('Обычный режим','Tryb zwykły','Standard mode')],['Expert',t('Режим эксперта','Tryb eksperta','Expert mode')]]){
  const btn=make(actions,'button',title)
  buttons.push(btn)
  btn.dataset.mode=id;btn.type='button'
  btn.setAttribute('aria-pressed',String((mode==='Setup'?'Standard':mode)===id))
  btn.disabled=!allowed()||mode===id
  btn.onclick=async()=>{
   if(!box.isConnected||!allowed()||btn.disabled)return
   error.textContent=''
   buttons.forEach(b=>b.disabled=true)
   const failed=()=>{
    if(!box.isConnected)return
    error.textContent=t('Станция не подтвердила выбор. Повторите попытку.','Stacja nie potwierdziła wyboru. Spróbuj ponownie.','No confirmation from the station. Try again.')
    buttons.forEach(b=>b.disabled=!allowed()||mode===b.dataset.mode)
   }
   try{await write(id);setTimeout(failed,6000)}catch{failed()}
  }
 }
 make(box,'small',allowed()?t('Общий выбор для обеих панелей. Изменить его можно в разделе «Устройство → Система».',
  'Wspólny wybór dla obu paneli. Możesz go zmienić w sekcji Urządzenie → System.',
  'Shared by both panels. Change it in Device → System.'):t('Изменение недоступно','Zmiana niedostępna','Editing unavailable'))
}
// First setup. Keep the draft in this view until the station acknowledges the mode.
const nameKey='text/Zeref Room name',languageKey='Zeref UI language'
const profiles130=['Manual','Bedroom','Living room','Hallway','Office']
const profileNames=t=>t(['Вручную','Спальня','Гостиная','Коридор','Кабинет'],['Ręcznie','Sypialnia','Salon','Korytarz','Gabinet'],profiles130)
const roomTitle=t=>t('Название комнаты','Nazwa pokoju','Room name')
const roomDisplay=v=>!v||['—','unknown','unavailable'].includes(v)?'':v
const validRoom=v=>new TextEncoder().encode(v).length<=60&&!/[\x00-\x1f\x7f]|^(?:unknown|unavailable)$/i.test(v)
const roomError=t=>t('Сократите название до 60 байт и проверьте символы.','Skróć nazwę do 60 bajtów i sprawdź znaki.','Use a valid name up to 60 bytes.')
function zoneOptions(manual,active){
 const names=Intl.supportedValuesOf?.('timeZone')||['Europe/London','Europe/Berlin','Europe/Moscow','America/New_York','Asia/Tokyo']
 return [...new Set(['UTC','Europe/Warsaw',manual,active,...names].filter(Boolean))].sort()
}
function setupLaunch(root,make,t,start){
 const link=make(root,'button',t('Открыть Zeref Setup','Otwórz Zeref Setup','Open Zeref Setup'),'launchSetup')
 link.type='button';link.onclick=start
}
function setupUI(root,make,owner,io){
 const keys=[languageKey,zoneKey,nameKey,roomKeys[0],modeKey]
 const snapshot=()=>Object.fromEntries(keys.map(k=>[k,io.read(k)]))
 const ready=s=>languages.includes(s[languageKey])&&knownZone(s[zoneKey])&&
  s[nameKey]&&!['unavailable','unknown'].includes(s[nameKey])&&profiles130.includes(s[roomKeys[0]])&&
  (s[modeKey]==='Setup'||owner.setupAgain&&['Standard','Expert'].includes(s[modeKey]))
 const box=make(root,'ha-card','','mode130 setup130')
 const logo=root.querySelector('header svg')
 let last=''
 const paint=()=>{
  const current=snapshot(),enabled=io.allowed()&&ready(current)
  if(enabled&&!owner.setupDraft){
   const initial=current[modeKey]==='Setup'
   const values={...current}
   if(initial){
    values[modeKey]='Standard'
    if(io.defaults)io.defaults(values)
   }
   owner.setupDraft={step:0,before:current,values,busy:false}
  }
  const d=owner.setupDraft
  const hash=JSON.stringify([enabled,current,d?.busy,d?.step,d?.error,io.zone(),d?.step===2&&owner.foundHA])
  if(last===hash)return
  last=hash
  const index=Math.max(0,languages.indexOf(d?.values[languageKey]||current[languageKey]))
  const t=(...labels)=>labels[index]
  box.lang=['ru','pl','en'][index]
  box.replaceChildren()
  box.classList.toggle('full',!!io.canOpen())
  if(io.canOpen()){
   const brand=make(box,'div','','setupBrand')
   if(logo)brand.append(logo.cloneNode(true))
   make(brand,'b','Zeref Setup')
   const close=make(brand,'button','×')
   close.setAttribute('aria-label',t('Закрыть','Zamknij','Close'))
   close.disabled=!!d?.busy;close.onclick=()=>io.close(false)
  }
  const content=make(box,'div','','setupContent')
  const top=make(content,'div','','setupHead')
  make(top,'h3',owner.setupAgain?t('Настройки станции','Ustawienia stacji','Station settings'):t('Первый запуск','Pierwsze uruchomienie','First setup'))
  if(!enabled){
   make(content,'p',io.allowed()?t('Ждём параметры станции…','Oczekiwanie na ustawienia stacji…','Waiting for station settings…'):
    t('Проверьте связь и права доступа к станции.','Sprawdź połączenie i uprawnienia.','Check your connection and permissions.'))
   return
  }
  const v=d.values
  const render=()=>{last='';paint()}
  const offset=io.handoff&&!owner.setupAgain?3:0
  make(top,'strong',(offset+d.step+1)+' / '+(offset+3))
  const track=make(content,'div','','setupTrack')
  for(let n=0;n<offset+3;n++)make(track,'span','',n<=offset+d.step?'done':'')
  make(content,'h2',[
   t('Язык и время','Język i czas','Language and time'),
   t('Где стоит станция?','Gdzie stoi stacja?','Where is the station?'),
   t('Выберите режим','Wybierz tryb','Choose a mode')][d.step])
  const row=make(content,'div','','setupFields')
  const list=(key,label,names,values=names)=>{
   const el=make(make(row,'label',label),'select')
   el.dataset.key=key
   values.forEach((value,i)=>make(el,'option',names[i]).value=value)
   el.value=v[key]
   el.onchange=()=>{v[key]=el.value;render();box.querySelectorAll('select').forEach(e=>{if(e.dataset.key===key)e.focus()})}
  }
  const profile=roomKeys[0],names=profileNames(t)
  if(d.step===0){
   list(languageKey,t('Язык панели','Język panelu','Panel language'),languages)
   list(zoneKey,t('Часовой пояс','Strefa czasowa','Time zone'),zoneOptions(v[zoneKey],io.zone()))
   make(content,'p',io.source()+' · '+io.zone())
   if(io.synced?.())make(content,'small',t('Сейчас используется пояс Home Assistant. Ваш выбор сохранится для автономной работы.','Teraz obowiązuje strefa Home Assistant. Twój wybór zostanie zapisany do pracy lokalnej.','Home Assistant currently sets the zone. Your selection is saved for standalone use.'))
  }else if(d.step===1){
   const room=make(make(row,'label',roomTitle(t)),'input')
   room.dataset.key=nameKey;room.value=roomDisplay(v[nameKey]);room.maxLength=60
   room.placeholder=t('Можно не заполнять','Opcjonalnie','Optional')
   room.oninput=()=>{v[nameKey]=room.value.trim()||'—';d.autoName=false;error.textContent=''}
   list(profile,t('Профиль радара','Profil radaru','Radar profile'),names,profiles130)
   const select=row.querySelector('select')
   select.onchange=()=>{
    if(!roomDisplay(v[nameKey])||d.autoName){
     v[nameKey]=select.selectedIndex?names[select.selectedIndex]:'—';d.autoName=true
    }
    v[profile]=select.value;render();box.querySelector('select').focus()
   }
   const range=['',400,550,250,300][profiles130.indexOf(v[profile])]
   make(content,'p',range?t('Дальность до ','Zasięg do ','Range up to ')+range+t(' см',' cm',' cm'):
    t('Сохранится ручная дальность.','Ręczny zasięg zostanie zachowany.','The manual range is preserved.'))
   make(content,'small',t('Профиль влияет на присутствие и свет. Калибровка сохранится.','Profil wpływa na obecność i światło. Kalibracja zostaje zachowana.','The profile affects presence and lighting. Calibration is preserved.'))
  }else{
   const buttons=make(row,'div','','modeActions')
   for(const [id,title] of [['Standard',t('Обычный режим','Tryb zwykły','Standard mode')],['Expert',t('Режим эксперта','Tryb eksperta','Expert mode')]]){
    const button=make(buttons,'button',title)
    button.dataset.mode=id;button.setAttribute('aria-pressed',String(v[modeKey]===id))
    button.onclick=()=>{v[modeKey]=id;render();box.querySelector('[data-mode='+id+']').focus()}
   }
   make(content,'p',t('В режиме эксперта доступны калибровки, зоны радара, диагностика и тест нагрева.',
    'Tryb eksperta udostępnia kalibrację, strefy radaru, diagnostykę i test nagrzewania.',
    'Expert mode adds calibration, radar zones, diagnostics and the thermal test.'))
   const review=make(content,'div','','setupReview')
   make(review,'div',v[languageKey]+' · '+v[zoneKey])
   make(review,'div',[roomDisplay(v[nameKey]),names[profiles130.indexOf(v[profile])]].filter((s,i,a)=>s&&a.indexOf(s)===i).join(' · '))
   if(owner.foundHA)io.offer?.(content,t)
  }
  const error=make(content,'div','','bad');error.role='alert'
  const actions=make(content,'div','','modeActions setupActions')
  const back=make(actions,'button',t('Назад','Wstecz','Back'))
  back.hidden=!d.step;back.onclick=()=>{d.step--;d.error=false;render()}
  const next=make(actions,'button',d.busy?t('Сохраняем…','Zapisywanie…','Saving…'):
   d.step<2?t('Далее','Dalej','Next'):t('Сохранить','Zapisz','Save'),'primary130')
  next.dataset.next='1'
  if(d.error)error.textContent=t('Станция не подтвердила настройку. Проверьте сохранённые значения и повторите.',
   'Stacja nie potwierdziła ustawień. Sprawdź wartości i spróbuj ponownie.',
   'No confirmation. Check the saved values and try again.')
  if(keys.some(k=>current[k]!==d.before[k]&&current[k]!==v[k])&&!d.busy){
   error.textContent=t('Настройки изменились в другой панели.','Ustawienia zmieniono w innym panelu.','Settings changed in another panel.')
   next.textContent=t('Загрузить заново','Wczytaj ponownie','Reload')
   next.onclick=()=>{owner.setupDraft=null;render()}
   return
  }
  if(d.busy)box.querySelectorAll('input,select,button').forEach(el=>el.disabled=true)
  const submit=async quick=>{
   if(!box.isConnected||d.busy||!io.allowed())return
   if(d.step===1&&!validRoom(v[nameKey])){error.textContent=roomError(t);return}
   if(!quick&&d.step<2){d.custom=true;d.step++;render();return}
   d.busy=true;d.error=false;render()
   try{
    // Finish with the mode. If an earlier field fails the wizard remains open.
    for(const k of [nameKey,zoneKey,profile,languageKey,modeKey]){
     if(!io.active()||!io.allowed()||owner.setupDraft!==d||!ready(snapshot()))throw Error()
     if(io.read(k)===v[k])continue
     if(io.read(k)!==d.before[k])throw Error()
     const until=Date.now()+9000
     await io.write(k,v[k])
     while(io.read(k)!==v[k]){
      if(!io.active()||!io.allowed()||Date.now()>until)throw Error()
      await new Promise(resolve=>setTimeout(resolve,80))
     }
    }
    if(owner.setupDraft===d)io.close(true)
   }catch{d.error=true}
   finally{d.busy=false;owner.paintSetup?.()}
  }
  next.onclick=()=>submit(false)
  if(d.step===0&&!owner.setupAgain&&!d.custom){
   next.textContent=t('Настроить комнату и режим','Ustaw pokój i tryb','Choose room and mode')
   const quick=make(actions,'button',t('Сохранить в обычном режиме','Zapisz w trybie zwykłym','Save in standard mode'),'quickSetup')
   quick.onclick=()=>submit(true);quick.disabled=d.busy
  }
 }
 owner.paintSetup=paint
 paint()
 return paint
}
function nameUI(root,make,t,io){
 const box=make(root,'ha-card','','mode130 roomName130')
 const input=make(make(box,'label',roomTitle(t)),'input')
 input.maxLength=60
 const error=make(box,'div','','bad');error.role='status'
 const save=make(make(box,'div','','modeActions'),'button',t('Сохранить','Zapisz','Save'))
 let previous,pending=false
 const update=()=>{
  const value=io.read(nameKey)
  box.hidden=!value||['unavailable','unknown'].includes(value)
  if(value!==previous){input.value=roomDisplay(value);previous=value;pending=false;error.textContent=''}
  input.disabled=box.hidden||!io.allowed()||pending
  save.disabled=input.disabled||input.value.trim()===roomDisplay(value)
 }
 input.oninput=update
 save.onclick=async()=>{
  if(!box.isConnected||save.disabled||!io.allowed())return
  const value=input.value.trim()||'—'
  if(!validRoom(value)){error.textContent=roomError(t);return}
  pending=true;update()
  const fail=()=>{
   if(!box.isConnected||!pending)return
   pending=false;update()
   error.textContent=t('Станция не подтвердила выбор','Stacja nie potwierdziła wyboru','Station did not confirm the change')
  }
  try{await io.write(nameKey,value);setTimeout(fail,9000)}catch{fail()}
 }
 return update
}
// End panel preferences
function navigation99(main,make,i,page,go,expert,native=false){
 const sections=[
  [['Воздух','Powietrze','Air'],[0,1,10,11]],
  [['Свет и звук','Światło i dźwięk','Light & sound'],[2,3,4,14]],
  [['Радар','Radar','Radar'],[5,8,6]],
  [['Устройство','Urządzenie','Device'],[9,7]]]
 if(groups[13])sections.splice(1,0,[['Дом','Dom','Home'],[13,12]])
 const nav=make(main,'nav','','nav99'),top=make(nav,'div','','main99'),sub=make(nav,'div','','sub99'),menu=make(nav,'select')
 menu.ariaLabel=['Перейти к разделу','Przejdź do sekcji','Go to section'][i]
 const tab=(parent,name,target,active)=>{
  const b=make(parent,'button',name,active?'active':'')
  b.dataset.page=target;b.setAttribute('aria-pressed',String(active));b.onclick=()=>go(target)
 }
 for(const [titles,pages] of sections){
  const ids=pages.filter(id=>(expert||!expertPages.includes(id))&&(!native||id!==6))
  const active=ids.includes(page)
  tab(top,titles[i],ids[0],active)
  const opt=make(menu,'optgroup');opt.label=titles[i]
  for(const id of ids){
   const name=id===0?['Обзор','Przegląd','Overview'][i]:groups[id][i]
   make(opt,'option',titles[i]+' · '+name).value=id
   if(active)tab(sub,name,id,id===page)
  }
 }
 menu.value=page;menu.onchange=()=>go(Number(menu.value))
}

const measures=[3,4,5,10,11,8,9,0,6,7,13,14,42],units=['ppm','µg/m³','µg/m³','°C','%','','','/ 100','µg/m³','µg/m³','lx','UV','%']
function file98(name,body,ext="csv"){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ext==='json'?body:'\ufeff'+body],{type:ext==='json'?'application/json':'text/csv;charset=utf-8'}))
 a.download='zeref-'+name+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
// Room profiles and lighting
const roomKeys=['select/Zeref Radar profile','number/Zeref Radar manual range','select/Zeref Night scene',
 'text/Zeref Radar preset','number/Zeref Ring power limit','number/Zeref Ring glare','sensor/Zeref Ring power','sensor/Zeref Ambient estimate']
function roomUI(root,make,t,page,read,write,admin=()=>true){
 if(![3,4,5,6].includes(page))return
 const box=make(root,'ha-card','',['power120','night120','room120','preset120'][page-3])
 box.style.cssText='display:block;margin:10px 0;padding:0 12px 14px;min-width:0;box-sizing:border-box;overflow-wrap:anywhere'
 make(box,'h3',page===3?t('Мощность и засветка','Moc i odblask','Power and glare'):
  page===6?t('Пресеты калибровки','Zestawy kalibracji','Calibration presets'):page===4?t('Ночная подсветка','Oświetlenie nocne','Night lighting'):t('Профиль комнаты','Profil pokoju','Room profile'))
 const failure=make(box,'div','','bad')
 failure.role='alert'
 const updates=[]
 function field(key,title,labels,values,max=800,step=25){
  const row=make(box,'label','','sysItem')
  row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:6px;justify-content:space-between'
  make(row,'span',title)
  const el=make(row,labels?'select':'input')
  el.setAttribute('aria-label',title)
  el.style.cssText='box-sizing:border-box;max-width:100%'
  if(labels)values.forEach((v,j)=>make(el,'option',labels[j]).value=v)
  else Object.assign(el,{type:'number',min:0,max,step,required:true})
  const refresh=()=>{
   const state=read(key)
   const ok=labels?values.includes(state):state!=null&&state!==''&&Number.isFinite(+state)
   el.disabled=!ok||(page===3&&!admin())
   if(!ok||el.getRootNode().activeElement!==el||labels)el.value=ok?(labels?state:+state):''
  }
  el.onchange=async()=>{
   if(!el.reportValidity()||el.disabled)return
   failure.textContent=''
   try{await write(key,el.value)}
   catch{el.blur();refresh();failure.textContent=t('Проверь связь со станцией','Sprawdź połączenie ze stacją','Check station connection')}
  }
  el.onblur=refresh
  updates.push(refresh)
  return row
 }
 const show=ok=>{box.hidden=!ok;box.style.display=ok?'block':'none'}
 const number=v=>v!=null&&v!==''&&Number.isFinite(+v)?+v:null
 const error=()=>failure.textContent=t('Проверь связь со станцией','Sprawdź połączenie ze stacją','Check station connection')
 if(page===6){
  const key=roomKeys[3]
  const names=t(['Вручную','Спальня','Гостиная','Коридор','Кабинет'],['Ręcznie','Sypialnia','Salon','Korytarz','Gabinet'],['Manual','Bedroom','Living room','Hallway','Office'])
  const choice=make(box,'select')
  choice.ariaLabel=t('Пресет','Zestaw','Preset')
  choice.style.cssText='max-width:100%;width:100%;box-sizing:border-box'
  const options=names.map((name,i)=>{const o=make(choice,'option',name);o.value=i+1;return o})
  const buttons=make(box,'div')
  buttons.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:12px 0'
  const save=make(buttons,'button',t('Сохранить в пресет','Zapisz w zestawie','Store preset'))
  const apply=make(buttons,'button',t('Применить','Zastosuj','Apply'))
  const info=make(box,'div','','note')
  info.role='status'
  make(box,'p',t('В каждом пресете 32 порога. Применение действует до перезапуска. Для постоянного выбора сохрани текущие пороги кнопкой ниже. Восстановление вернёт основную копию.',
   'Każdy zestaw zawiera 32 progi. Zmiana działa do restartu. Aby ją zachować, zapisz bieżące progi poniżej. Przywracanie wczyta główną kopię.',
   'Each preset holds 32 thresholds. Applying lasts until restart. Save current thresholds below to keep them. Restore returns to the main backup.'),'explain')
  const messages={
   idle:'',
   working:t('Проверка радара…','Sprawdzanie radaru…','Checking radar…'),
   busy:t('Радар занят или недоступен','Radar zajęty lub niedostępny','Radar busy or unavailable'),
   'Saved 32 thresholds':t('Сохранены 32 порога','Zapisano 32 progi','Stored 32 thresholds'),
   'Saved - unchanged':t('Уже сохранено','Już zapisano','Already saved'),
   'Match - no write':t('Пороги уже совпадают','Progi są identyczne','Thresholds already match'),
   'Restored and verified':t('Применено и проверено','Zastosowano i sprawdzono','Applied and verified'),
   'Save or restore current thresholds first':t('Сначала сохрани или восстанови основные пороги','Najpierw zapisz lub przywróć główne progi','Save or restore the main thresholds first'),
   'No valid backup - calibrate or save':t('Нет пригодного пресета','Brak poprawnego zestawu','No valid preset'),
   'Backup save failed':t('Ошибка сохранения','Błąd zapisu','Save failed')
  }
  let pending=false
  const paint=()=>{
   const state=String(read(key)),[mask,slot,code]=state.split(',')
   const ok=/^\d{1,2},[0-5],[^,]+$/.test(state)&&+mask<=31
   show(ok)
   if(!ok)return
   const locked=!admin()||pending||code==='working'
   choice.disabled=save.disabled=locked
   apply.disabled=locked||!(+mask&(1<<choice.selectedIndex))
   options.forEach((o,i)=>o.textContent=names[i]+(+mask&(1<<i)?' ✓':' · '+t('пусто','pusty','empty')))
   info.textContent=(+slot?names[slot-1]+' · ':'')+(messages[code]??t('Не удалось проверить пороги. Проверь основную копию.','Nie udało się potwierdzić progów. Sprawdź główną kopię.','Threshold check failed. Check the main backup.'))
  }
  choice.onchange=paint
  const send=async load=>{
   if(!admin()||(load?apply:save).disabled)return
   const slot=choice.value
   const action=load?t('Записать в радар 32 порога из пресета','Zapisać w radarze 32 progi zestawu','Write 32 thresholds to the radar from'):
    t('Заменить содержимое пресета текущими порогами','Zastąpić zestaw bieżącymi progami','Replace the preset with current thresholds')
   if(!confirm(action+' · '+names[+slot-1]+'?'))return
   failure.textContent='';pending=true;paint()
   try{await write(key,(load?'load-':'save-')+slot)}
   catch{error()}
   finally{pending=false;paint()}
  }
  save.onclick=()=>send(false)
  apply.onclick=()=>send(true)
  return paint
 }
 if(page===3){
  const [, , , ,power,glare,estimate,ambient]=roomKeys
  const title=t('Лимит, мВт','Limit, mW','Limit, mW')
  field(power,title,null,null,4800,5)
  field(glare,t('Засветка при белом 100 %, лк','Odblask przy 100% bieli, lx','Glare at 100% white, lx'),null,null,10000,1)
  const output=make(box,'div','','note')
  make(box,'p',t('Расчёт для каналов RGB. Потребление платы и ток покоя сюда не входят. Нулевой лимит гасит кольцо. Нулевая засветка отключает поправку.',
   'Szacunek dla kanałów RGB bez poboru płytki i prądu spoczynkowego. Limit 0 wygasza pierścień. Odblask 0 wyłącza korektę.',
   'Estimated RGB load excludes board and idle power. A zero limit turns the ring off. Zero glare disables correction.'),'explain')
  const detail=make(box,'details')
  make(detail,'summary',t('Рассчитать засветку','Oblicz odblask','Calculate glare'))
  make(detail,'p',t('При неизменном свете запиши показания датчика с выключенным кольцом и с ровным белым светом. Достаточно небольшой яркости. Введи расчётную мощность при втором замере.',
   'Przy stałym oświetleniu odczytaj czujnik przy wyłączonym pierścieniu i przy stałej bieli. Wystarczy mała jasność. Wpisz szacowaną moc przy drugim pomiarze.',
   'Keep room lighting constant. Read the raw sensor with the ring off and with steady white light. Low brightness is enough. Enter the estimated power from the second reading.'),'explain')
  const inputs=[t('Без кольца, лк','Bez pierścienia, lx','Ring off, lx'),t('С кольцом, лк','Z pierścieniem, lx','Ring on, lx'),t('Белый свет, мВт','Biel, mW','White light, mW')].map((name,i)=>{
   const label=make(detail,'label',name)
   label.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:space-between;margin:8px 0'
   const input=make(label,'input')
   Object.assign(input,{type:'number',step:'any',min:0,max:i===2?4800:100000,required:true})
   input.style.cssText='width:90px;max-width:100%;box-sizing:border-box'
   return input
  })
  const suggestion=make(detail,'output')
  detail.oninput=()=>{
   const [off,on,mw]=inputs.map(el=>el.valueAsNumber)
   const result=Math.round((on-off)*4800/mw)
   const ok=inputs.every(el=>el.validity.valid)&&on>=off&&mw>0&&result<=10000
   suggestion.textContent=ok?t('Введи в поле засветки ','Wpisz w polu odblasku ','Enter in the glare field ')+result+' lx':t('Проверь три замера','Sprawdź trzy pomiary','Check all three readings')
  }
  return ()=>{
   show(number(read(power))!==null&&number(read(glare))!==null)
   updates.forEach(fn=>fn())
   output.textContent=t('Оценка RGB ','Szacowana moc RGB ','Estimated RGB ')+(number(read(estimate))??'—')+' mW · '+t('с поправкой ','po korekcie ','adjusted ')+(number(read(ambient))??'—')+' lx'
  }
 }
 if(page===4){
  const scenes=['Disabled','Guide','Dawn','Guide + dawn']
  const names=t(['Выключено','Ориентир','Рассвет','Ориентир и рассвет'],['Wyłączone','Światło nocne','Świt','Światło nocne i świt'],scenes)
  field(roomKeys[2],t('Режим','Tryb','Mode'),names,scenes)
  make(box,'p',t('Ориентир включается в темноте при присутствии, до 0,5 %. Рассвет плавно нарастает последние 30 минут ночи, до 5 %. Действуют настройки кольца и ночной лимит. Белый светильник имеет приоритет.',
   'Światło nocne działa w ciemności przy obecności, do 0,5%. Świt narasta przez ostatnie 30 minut nocy, do 5%. Obowiązują ustawienia pierścienia i limit nocny. Biała lampka ma pierwszeństwo.',
   'The guide needs darkness and presence, up to 0.5%. Dawn rises over the last 30 minutes of quiet hours, up to 5%. Ring settings and the night cap apply. The white lamp takes priority.'),'explain')
  const preview=make(box,'details')
  make(preview,'summary',t('Предпросмотр без включения кольца','Podgląd bez włączania pierścienia','Preview without lighting the ring'))
  const strip=make(preview,'div')
  strip.style.cssText='position:relative;width:144px;height:144px;background:#1a1d24;border-radius:50%;margin:12px auto'
  const pixels=Array.from({length:16},(_,i)=>{
   const p=make(strip,'span')
   p.style.cssText='position:absolute;width:15px;height:15px;left:64.5px;top:64.5px;border-radius:50%;transform:rotate('+(i*22.5)+'deg) translateY(-57px)'
   return p
  })
  const title=make(preview,'label',t('Ход рассвета','Przebieg świtu','Dawn progress'))
  title.style.cssText='display:block;text-align:center'
  const slider=make(title,'input')
  Object.assign(slider,{type:'range',min:0,max:30,value:0,step:1})
  slider.style.cssText='width:100%;margin:12px 0'
  const text=make(strip,'div')
  text.style.cssText='position:absolute;inset:30px 21px;display:grid;place-items:center;white-space:pre-line;text-align:center;font:500 13px/1.5 system-ui;color:#fff'
  slider.oninput=()=>{
   const n=+slider.value/30,count=4+Math.floor(n*12)
   pixels.forEach((v,j)=>v.style.background=j<count?'rgb(255,'+Math.floor(48+104*n)+','+Math.floor(44*n)+')':'#353942')
   text.textContent=(n?names[2]+'\n'+slider.value+'/30 '+t('мин','min','min'):names[1])+'\n'+count+'/16 LED'
  }
  slider.oninput()
  return ()=>{
   const value=read(roomKeys[2])
   box.style.display=scenes.includes(value)?'block':'none'
   updates.forEach(fn=>fn())
  }
 }
 const rooms=profiles130
 field(roomKeys[0],t('Комната','Pokój','Room'),profileNames(t),rooms)
 const manual=field(roomKeys[1],t('Дальность, см · 0 без фильтра','Zasięg, cm · 0 bez filtra','Range, cm · 0 disables filter'))
 const summary=make(box,'div','','note')
 make(box,'div',t('Профиль влияет на присутствие и свет. Пороги радара и исходный сигнал для архива сохраняются.','Profil wpływa na obecność i światło. Progi radaru i surowy sygnał w archiwum pozostają bez zmian.','The profile controls presence and lighting. Radar thresholds and the raw signal for history stay unchanged.'),'explain')
 return ()=>{
  const i=rooms.indexOf(read(roomKeys[0]))
  box.hidden=i<0
  box.style.display=i<0?'none':'block'
  if(i<0)return
  updates.forEach(fn=>fn())
  manual.style.display=i?'none':'flex'
  const [cm,ms]=[[+read(roomKeys[1]),0],[400,1500],[550,750],[250,0],[300,1000]][i]
  summary.textContent=!Number.isFinite(cm)?'—':cm?
   t('До ','Do ','Up to ')+cm+t(' см · подтверждение ',' cm · potwierdzenie ',' cm · confirmation ')+ms+t(' мс',' ms',' ms'):
   t('Без фильтра расстояния и задержки','Bez filtra odległości i opóźnienia','No range filter or extra delay')
 }
}
// End room profiles and lighting
// Thermal Test protocol v1. Keep this block identical in both panels.
const thermalEnds=[900,1500,2100,2700,3300,5100,6300]
function thermalReport(samples,complete,external){
 const median=a=>{
  const v=a.filter(Number.isFinite).sort((a,b)=>a-b),n=v.length
  return n?(v[(n-1)>>1]+v[n>>1])/2:null
 }
 const phases=thermalEnds.map(end=>{
  const rows=samples.filter(r=>r[0]>=end-300&&r[0]<end)
  const half=split=>median(rows.filter(r=>(r[0]<end-150)===split).map(r=>r[1]))
  const a=half(true),b=half(false),ref=rows.map(r=>r[4]).filter(Number.isFinite)
  return {end,n:rows.length,temp:median(rows.map(r=>r[1])),rh:median(rows.map(r=>r[2])),
   lux:median(rows.map(r=>r[3])),reference:ref.length>=8?median(ref):null,
   stable:rows.length>=8&&a!=null&&b!=null&&Math.abs(a-b)<=.2,delta:null}
 })
 const base=phases[1],cool=phases[6]
 const quality=!complete?'partial':phases.some(p=>!p.stable)?'unstable':
  external&&phases.some(p=>p.reference==null)?'reference':
  Math.abs(cool.temp-base.temp-(external?cool.reference-base.reference:0))>(external ? .4 : 1)?'drift':'ok'
 if(quality==='ok')for(const p of phases.slice(2,6)){
  const change=external?p.reference-base.reference:(cool.temp-base.temp)*(p.end-base.end)/(cool.end-base.end)
  p.delta=Number((p.temp-base.temp-change).toFixed(2))
 }
 return {quality,phases}
}
function thermalUI(root,make,t,io,compact=false){
 const box=make(root,'ha-card','','thermal101')
 make(box,'h3','Zeref Thermal Test')
 const state=make(box,'strong'),actions=make(box,'div','',compact?'thermalActions':'bar98')
 const stop=make(actions,'button',t('Остановить','Zatrzymaj','Stop'),'thermalStop')
 stop.dataset.thermal='stop'
 const message=make(box,'div','','hint')
 message.role='status'
 let run='',records=[],refData=[],refError=false,refSeq=0,requestAt=0,pending='',last='',current
 const post=async cmd=>{
  if(!box.isConnected||!io.admin()||!io.live()||pending===cmd)return
  pending=cmd
  if(!cmd.startsWith('read-'))message.textContent=t('Жду ответа станции…','Czekam na stację…','Waiting for station…')
  const snapshot=io.status()
  try{
   await io.send(cmd)
   if(!cmd.startsWith('read-'))setTimeout(()=>{
    if(box.isConnected&&io.status()===snapshot&&message.textContent)
     message.textContent=t('Нет подтверждения от станции','Brak potwierdzenia stacji','No station confirmation')
   },7000)
  }catch{message.textContent=t('Нет ответа. Проверь связь и состояние станции.','Brak odpowiedzi. Sprawdź połączenie i stan stacji.','No reply. Check connection and station state.')}
  finally{if(pending===cmd)pending=''}
 }
 stop.onclick=()=>post('stop-'+run)
 if(compact)return ()=>{
  const a=(io.status()||'').split(',')
  box.hidden=a[1]!=='run'
  run=a[0];stop.disabled=!io.live()||!io.admin()
  state.textContent=io.station+' · '+Math.ceil((6300-Number(a[3]))/60)+' min'
 }
 const start=make(actions,'button')
 start.dataset.thermal='start'
 const hint=make(box,'div','','hint')
 const safety=make(box,'div',t('105 мин под наблюдением. Проверь питание и допустимый режим. SEN66 измеряет воздух. Тест не подтверждает безопасность корпуса.','105 min pod nadzorem. Sprawdź zasilanie i dopuszczalne obciążenie. Pomiar powietrza SEN66 nie ocenia bezpieczeństwa obudowy.','Supervise for 105 min. Check power and load limits. SEN66 measures air temperature and cannot assess enclosure safety.'),'hint')
 box.insertBefore(safety,actions)
 const metrics=make(box,'div','','facts')
 const values=[t('Температура','Temperatura','Temperature'),t('Влажность','Wilgotność','Humidity'),t('Освещённость','Oświetlenie','Illuminance')].map(label=>{
  const el=make(metrics,'div');make(el,'small',label);return make(el,'strong')
 })
 const graph=make(box,'canvas');graph.width=720;graph.height=244
 graph.style.cssText='display:block;width:100%;height:auto;margin:12px 0'
 graph.setAttribute('role','img')
 graph.setAttribute('aria-label',t('Температура по минутам','Temperatura w czasie','Temperature by minute'))
 const tools=make(box,'div','','bar98')
 const save=make(tools,'button','JSON')
 const read=make(tools,'button',t('Загрузить ряд','Pobierz serię','Load samples'))
 read.onclick=()=>{requestAt=Date.now();post('read-'+run)}
 const reference=io.refs?make(tools,'select'):null
 if(reference){
  reference.ariaLabel=t('Внешняя температура','Temperatura zewnętrzna','Reference temperature')
  make(reference,'option',t('Без эталона','Bez wzorca','No reference')).value=''
  for(const [id,name] of io.refs)make(reference,'option',name).value=id
  reference.onchange=async()=>{
   const seq=++refSeq,id=reference.value
   refData=[];refError=false;last='';paint()
   if(!id)return
   try{
    const rows=await io.reference(id,Number(current[7]))
    if(seq!==refSeq)return
    refData=rows
   }catch{if(seq===refSeq)refError=true}
   last='';paint()
  }
 }
 const result=make(box,'div','','headline')
 result.setAttribute('role','status')
 const details=make(box,'div')
  make(box,'p',t('Сохрани JSON до перезагрузки или нового теста. Солнце, отопление, вентиляция и задержка датчиков влияют на оценку. Автокоррекция выключена.','Zapisz JSON przed restartem lub nowym testem. Słońce, ogrzewanie, wentylacja i opóźnienie czujników wpływają na wynik. Bez autokorekty.','Save JSON before reboot or another test. Sun, heating, ventilation and sensor lag affect results. No automatic correction.'),'hint')
 const names=[t('Стабилизация','Stabilizacja','Stabilization'),t('Базовый уровень','Poziom bazowy','Baseline'),'25%','50%','75%','100%',t('Остывание','Chłodzenie','Cooling')]
 const labels={
  idle:t('Ожидание','Oczekiwanie','Idle'),done:t('Тест завершён','Test zakończony','Test complete'),
  cancel:t('Остановлено','Zatrzymano','Stopped'),busy:t('Кольцо выключено или станция занята','Pierścień wyłączony lub stacja zajęta','Ring disabled or station busy'),
  sensor:t('Нет свежих данных T, RH или lux','Brak świeżych danych T, RH lub lx','Missing fresh T, RH or lux'),
  limit:t('Ограничение яркости','Limit jasności','Brightness limit'),timeout:t('Тайм-аут','Limit czasu','Timeout'),
  storage:t('Ряд заполнен','Brak miejsca','Sample buffer full'),
  partial:t('Неполный ряд','Niepełna seria','Incomplete series'),unstable:t('Мало точек или нет стабилизации','Za mało danych lub brak stabilizacji','Too few samples or unstable readings'),
  reference:t('Недостаточно данных эталона','Za mało danych wzorca','Insufficient reference data'),
  drift:t('Дрейф или недостаточное остывание','Dryf lub zbyt krótkie chłodzenie','Drift or insufficient cooling'),
  ok:t('Оценка нагрева','Szacowany wzrost','Estimated warming')
 }
 const num=(n,d=1)=>Number.isFinite(n)?n.toFixed(d):'—'
 const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
 function paint(){
  const raw=io.status()||'',a=raw.split(','),series=io.series()||''
  const valid=a.length===11&&/^\d+$/.test(a[0])&&io.live()
  const active=valid&&a[1]==='run',admin=io.admin()
  if(!valid){
   stop.hidden=true;save.disabled=true
   state.textContent=t('Нет связи или нужна прошивка 0.10.1','Brak połączenia lub wymagana wersja 0.10.1','Offline or firmware 0.10.1 required')
   stop.disabled=start.disabled=read.disabled=true
   last='';return
  }
  if(a[0]!==run){
   run=a[0];records=[];refSeq++;refData=[];refError=false;requestAt=0
   if(reference)reference.value=''
  }
  const [head,...rows]=series.split(';'),[session,first]=head.split(',')
  if(session===run&&/^\d+$/.test(first)&&Number(first)<224){
   rows.forEach((v,j)=>{
    const [s,c,r,l]=v.split(',').map(Number)
    if([s,c,r,l].every(Number.isFinite)&&s>=0&&s<6300&&Number(first)+j<224)
     records[Number(first)+j]=[s,c/100,r/100,l/10]
   })
  }
  const phase=Number(a[2]),sec=Number(a[3]),count=Number(a[6]),armed=a[9]!=='0'
  safety.hidden=active||(!armed&&a[1]==='done')
  stop.hidden=!active&&!armed;stop.disabled=!admin
  start.hidden=active;start.disabled=!admin||a[8]!=='ready'
  start.textContent=armed?t('Подтвердить запуск','Potwierdź start','Confirm start'):t('Подготовить тест','Przygotuj test','Prepare test')
  start.onclick=()=>{
   if(!armed)return post('arm-'+run)
   if(confirm('Zeref Thermal Test · '+io.station+'\n105 min · '+num(+a[10]/10)+'%\n'+t('Питание проверено. Буду наблюдать за тестом. Начать?','Zasilanie sprawdzone. Będę nadzorować test. Uruchomić?','Power checked. I will supervise the test. Start?')))
    post('start-'+run+'-'+a[9])
  }
  state.textContent=active?names[phase]+' · '+num(+a[4]/10)+'% · '+clock(thermalEnds[phase]-sec)+' / '+clock(6300-sec):
   (labels[a[1]]||'—')+' · '+t('лимит','limit','limit')+' '+num(+(a[1]==='done'&&!armed?a[5]:a[10])/10)+'%'
  if(!current||current.join(',')!==raw)message.textContent=''
  current=a
  hint.textContent=!admin?t('Управление доступно администратору','Sterowanie dla administratora','Administrator control only'):
   active?t('Фаза · яркость · осталось в фазе / всего','Etap · jasność · pozostało w etapie / łącznie','Phase · brightness · remaining in phase / total'):
   armed?t('Подтверди в течение 30 с','Potwierdź w ciągu 30 s','Confirm within 30 s'):labels[a[8]]||t('Лимит зафиксируется при запуске','Limit zostanie ustalony przy starcie','Limit is captured at start')
  io.values().forEach((v,j)=>values[j].textContent=v)
  const key=raw+'|'+series+'|'+admin
  if(last===key)return
  last=key
  const samples=records.slice(0,count).filter(Boolean).map(row=>{
   if(!reference?.value)return row
   const ts=+a[7]+row[0],entry=refData.findLast(p=>p[0]<=ts)
   return [...row,entry&&ts-entry[0]<=300?entry[1]:null]
  })
  const full=count===samples.length
  if(!full&&admin&&!armed&&Date.now()-requestAt>35000){requestAt=Date.now();post('read-'+run)}
  read.disabled=!count||!admin;save.disabled=!samples.length
  if(reference)reference.disabled=active||!+a[7]||!count
  const report=thermalReport(samples,full&&a[1]==='done',!!reference?.value)
  result.textContent=(!count?t('Нет измерений','Brak pomiarów','No samples'):active?t('Измерения','Pomiary','Samples'):refError?labels.reference:labels[report.quality])+' · '+samples.length+'/'+count
  if(report.quality==='ok')result.textContent+=' · Δ '+num(report.phases[5].delta,2)+' °C'
  details.replaceChildren()
  for(const [j,p] of report.phases.entries()){
   const row=make(details,'div','','sysItem')
   const caption=make(row,'span',names[j])
   if(j>=2&&j<=5&&+a[5])make(caption,'small',' · '+num(Math.floor(+a[5]*(j-1)/4)/10)+'% LED')
   make(row,'strong',num(p.temp,2)+' °C'+(p.delta==null?'':' · Δ '+num(p.delta,2)+' °C'))
  }
  save.onclick=()=>file98('thermal-'+run,JSON.stringify({station:io.station,run,reason:a[1],start_unix:+a[7]||null,limit_percent:+a[5]/10,
   reference:reference?.value||null,expected:count,columns:['seconds','temperature_C','RH_percent','lux',...(reference?.value?['reference_C']:[])],samples,...report},null,2),'json')
  const ctx=graph.getContext('2d')
  ctx.clearRect(0,0,720,244)
  const x=s=>80+s/6300*603,temps=samples.map(p=>p[1])
  const low=temps.length?Math.min(...temps)-.1:0,high=temps.length?Math.max(...temps)+.1:1
  const y=v=>195-(v-low)/(high-low)*166
  ctx.font='24px sans-serif';ctx.fillStyle=getComputedStyle(box).color
  ctx.fillText('°C',8,20)
  if(temps.length){ctx.fillText(num(high),8,46);ctx.fillText(num(low),8,197)}
  for(const [j,e] of thermalEnds.entries()){
   if(j>=2&&j<=5){ctx.fillStyle='rgba(245,158,11,'+((j-1)*.07)+')';ctx.fillRect(x(thermalEnds[j-1]),24,x(e)-x(thermalEnds[j-1]),176)}
   ctx.fillStyle=getComputedStyle(box).color;ctx.fillText(String(e/60),x(e)-14,229)
  }
  ctx.fillText('min',8,229);ctx.fillText('0',72,229)
  ctx.strokeStyle='#08a4be';ctx.lineWidth=4;ctx.beginPath()
  samples.forEach(([s,v],j)=>{if(!j||s-samples[j-1][0]>60)ctx.moveTo(x(s),y(v));else ctx.lineTo(x(s),y(v))})
  ctx.stroke()
 }
 return paint
}
// End Thermal Test protocol
// CO2 analysis • shared by the station and HA. Times are bucket starts in seconds.
const airBackground=420
function co2Bins(list,step,end){
 const bins=new Map()
 for(const p of list){
  const dt=typeof step==='function'?step(p):step
  const stamp=p[0],ts=Math.floor(stamp/300)*300
  if(!Number.isFinite(ts)||ts+300>end||!(dt>0&&dt<=300)||!Number.isFinite(p[1])||p[1]<350||p[1]>40000)continue
  if(!bins.has(ts))bins.set(ts,{n:0,sum:0,occupied:0,last:-Infinity})
  const b=bins.get(ts)
  if(stamp<b.last)continue
  b.last=stamp+dt
  const weight=Math.min(dt,ts+300-stamp)
  b.n+=weight;b.sum+=weight*p[1]
  if(p.radarHit)b.occupied=100
   if(p.radarUnknown)b.missing=true
   if(Number.isFinite(p[13])&&p[13]>=0&&p[13]<=100)b.occupied=Math.max(b.occupied,p[13])
  else b.missing=true
 }
 const result=[]
 for(const [ts,b] of bins){
  if(b.n<240)continue
  const row=[ts,b.sum/b.n]
  row[13]=b.occupied>0?b.occupied:b.missing||b.n<300?null:0
  result.push(row)
 }
 return result.sort((a,b)=>a[0]-b[0])
}
// The interval is measured between bucket starts. Its observed span also
// includes the final five-minute bucket. A missing bucket breaks the run.
function decayEstimate(rows){
 if(rows.some(p=>p[13]>0))return {reason:'occupied'}
 if(rows.some(p=>p[13]!==0))return {reason:'presence'}
 if(rows.some(p=>p[1]-airBackground<100))return {reason:'background'}
 const log=rows.map(p=>Math.log(p[1]-airBackground)),n=rows.length
 const mean=log.reduce((a,b)=>a+b,0)/n,center=(n-1)/2,xx=n*(n*n-1)/12
 const slope=log.reduce((s,y,i)=>s+(i-center)*(y-mean),0)/xx
 const variance=log.reduce((s,y)=>s+(y-mean)**2,0)
 const r2=variance?xx*slope*slope/variance:0
 if(slope>=0||r2<.95)return {reason:'fit'}
 return {ach:-12*slope,r2}
}
const airPeriods=[15,30]
function trend98(list,periods=airPeriods){
 const events=[]
 let group
 function finish(){
  if(!group)return
  const {first,last,best}=group
  const {left,right,minutes,delta}=best
  const from=list[left][1],to=list[right][1]
  // Never claim an empty room from a quiet sub-window of a longer event.
  const span=list.slice(first,last+1)
  const estimate=span.some(p=>p[13]>0)?{reason:'occupied'}:
   span.some(p=>p[13]!==0)?{reason:'presence'}:decayEstimate(list.slice(left,right+1))
  events.push({start:list[first][0],end:list[last][0]+300,peakStart:list[left][0],peakEnd:list[right][0],
   minutes,delta,from,to,percent:Math.round(1000*delta/from)/10,...estimate})
 }
 // Walk by start, not by end. A late 30-minute match may bridge two faster falls.
 for(let left=0;left<list.length;left++)for(const minutes of periods){
  const right=left+minutes/5
  if(right>=list.length)continue
  const from=list[left][1],delta=from-list[right][1]
  if(delta<100||delta<from*.1)continue
  let steps=0,ok=true
  for(let j=left+1;j<=right;j++){
   const drop=list[j-1][1]-list[j][1]
   if(list[j][0]-list[j-1][0]!==300||!Number.isFinite(drop)||drop< -15){ok=false;break}
   if(drop>=15)steps++
  }
  if(!ok||steps<2)continue
  const candidate={left,right,delta,minutes}
  if(!group||left>group.last){
   finish()
   group={first:left,last:right,best:candidate}
  }else{
   group.last=Math.max(group.last,right)
   if(delta>group.best.delta||delta===group.best.delta&&minutes<group.best.minutes)group.best=candidate
  }
 }
 finish()
 return {events,vent:events.at(-1)}
}
// Station journal. Keep the 255-character text state readable on both
// transports. Commands carry only one change and the last observed revision.
const airingKey='text/Zeref Airing log'
const airEpoch=1704067200
const intersectsAir=(a,b)=>a.start<b.end&&b.start<a.end
function airingToken(entry){
 const encode=({start,end})=>{
  const offset=(start-airEpoch)/60,duration=(end-start)/60
  if(!Number.isInteger(offset)||offset<0||end>4102444800||
     !Number.isInteger(duration)||duration<1||duration>1440)throw Error('interval')
  return offset.toString(36).padStart(5,'0')+duration.toString(36).padStart(3,'0')
 }
 return entry.kind+encode(entry)+(entry.kind==='e'?encode(entry.original):'')
}
function airingJournal(raw){
 if(typeof raw!=='string'||raw.length>253)return null
 const [version,r,...tokens]=raw.split('.')
 if(version!=='A1'||!/^([1-9]\d{0,9}|0)$/.test(r)||+r>4294967295||tokens.join('.').length>=240)return null
 const entries=[]
 for(const token of tokens){
  if(!/^(?:[mx][a-z0-9]{8}|e[a-z0-9]{16})$/.test(token))return null
  const decode=pos=>{
   const start=airEpoch+parseInt(token.slice(pos,pos+5),36)*60
   return {start,end:start+parseInt(token.slice(pos+5,pos+8),36)*60}
  }
  const item={kind:token[0],...decode(1),index:entries.length}
  if(item.kind==='e')item.original=decode(9)
  try{if(airingToken(item)!==token)return null}catch{return null}
  if(item.kind!=='x'&&entries.some(q=>q.kind!=='x'&&intersectsAir(q,item)))return null
  entries.push(item)
 }
 return {raw,revision:+r,entries}
}
function airingChange(log,index,item){
 const entries=log.entries.slice()
 if(!Number.isInteger(index)||index<0||index>entries.length||(!item&&index===entries.length))throw Error('index')
 const token=item?airingToken(item):'-'
 if(item&&item.kind!=='x'&&entries.some(e=>e.index!==index&&e.kind!=='x'&&intersectsAir(item,e)))throw Error('overlap')
 if(item)entries[index]=item
 else entries.splice(index,1)
 const body=entries.map(e=>'.'+airingToken(e)).join('')
 if(body.length>240)throw Error('capacity')
 if('A1.'+log.revision+body===log.raw)return null
 const expected='A1.'+(log.revision+1)+body
 if(!airingJournal(expected))throw Error('format')
 return {command:'C1.'+log.revision+'.'+index+'.'+token,expected}
}
function effectiveAirings(events,entries){
 // A correction overrides the entire intersecting detection, even when the
 // two sources disagree about its first or last five-minute bucket.
 const auto=events.filter(v=>!entries.some(e=>intersectsAir(v,e)||e.original&&intersectsAir(v,e.original)))
 return auto.concat(entries.filter(e=>e.kind!=='x')).sort((a,b)=>a.start-b.start)
}
const wallFormats=new Map()
function airingWall(s,zone='Europe/Warsaw'){
 if(!wallFormats.has(zone))wallFormats.set(zone,new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',
  month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}))
 const p=Object.fromEntries(wallFormats.get(zone).formatToParts(new Date(s*1000)).map(x=>[x.type,x.value]))
 return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute
}
const wallStamp=(s,zone)=>Date.parse(airingWall(s,zone)+'Z')/1000
function airingTime(value,previous,zone='Europe/Warsaw'){
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(value))return NaN
 if(previous&&airingWall(previous,zone)===value)return previous
 const wall=Date.parse(value+'Z')/1000
 if(!Number.isFinite(wall))return NaN
 const offsets=new Set([wall-86400,wall,wall+86400].map(s=>wallStamp(s,zone)-s))
 const matches=[...offsets].map(offset=>wall-offset).filter(s=>airingWall(s,zone)===value)
 // Do not guess during a missing or repeated local minute.
 return matches.length===1?matches[0]:NaN
}
function dayStart(s,zone){
 const day=Math.floor(wallStamp(s,zone)/86400)*86400
 // A transition at midnight can skip or repeat the first local hour.
 let a=day-64800,b=day+64800
 while(b-a>60){
  const m=Math.floor((a+b)/120)*60
  if(wallStamp(m,zone)<day)a=m
  else b=m
 }
 return b
}
function nextDay(s,zone){
 const day=new Date((wallStamp(s,zone)+86400)*1000).toISOString().slice(0,16)
 return airingTime(day,0,zone)+s%60
}
function co2Forecast(bins,now){
 const last=bins.at(-1)
 if(!last)return {reason:'few'}
 const age=(now-last[0]-150)/60
 if(age>12.5||age<2.5)return {reason:'stale',last}
 const seq=[last]
 for(let j=bins.length-2;j>=0&&seq.length<7&&seq[0][0]-bins[j][0]===300;j--)seq.unshift(bins[j])
 if(seq.length<4)return {reason:'few',last}
 const median=values=>{
  const a=values.sort((x,y)=>x-y),mid=Math.floor(a.length/2)
  return a.length%2?a[mid]:(a[mid-1]+a[mid])/2
 }
 // Median pairwise slopes limit the influence of a single bad reading.
 const slopes=[]
 for(let i=1;i<seq.length;i++)for(let j=0;j<i;j++)slopes.push((seq[i][1]-seq[j][1])/(5*(i-j)))
 const slope=median(slopes)
 const base=median(seq.map(p=>p[1]+slope*(last[0]-p[0])/60))
 const residuals=seq.map(p=>Math.abs(p[1]-base+slope*(last[0]-p[0])/60))
 const tolerance=Math.max(35,base*.03)
 const change=last[1]-seq.at(-3)[1]
 if(residuals.at(-1)>tolerance||residuals.filter(x=>x>tolerance).length>(seq.length>=6?1:0)||
    (Math.abs(change)>tolerance&&change*slope<0))return {reason:'unstable',last}
 const rate=Math.abs(slope)<.5?0:slope
 const horizon=seq.length>=6?30:15
 // Extrapolate a straight, low-noise ramp. For a changing slope, use only
 // the persistent part of the movement, anchored at the latest observation.
 const clean=seq.filter((_,i)=>residuals[i]<=tolerance)
 const steps=clean.slice(1).map((p,i)=>(p[1]-clean[i][1])*Math.sign(rate))
 const travel=steps.reduce((s,x)=>s+Math.abs(x),0)
 const consistent=travel?Math.max(0,steps.reduce((s,x)=>s+x,0)/travel):0
 const straight=rate!==0&&residuals.filter(x=>x>1).length<=(seq.length>=6?1:0)&&residuals.at(-1)<=1
 const steady=rate!==0&&steps.length>=3&&steps.at(-1)>0&&steps.at(-2)>0&&consistent>=.75
 const limit=straight?Infinity:steady?Math.min(10,20/Math.abs(rate))*consistent:0
 const anchor=straight?base:last[1]
 const predict=m=>Math.round(anchor+rate*Math.min(age+m,limit))
 const estimates=[15,30].filter(m=>m<=horizon).map(m=>[m,predict(m)])
   .filter(([,v])=>v>=Math.min(airBackground,last[1])&&v<=40000)
 if(!estimates.length||estimates[0][0]!==15)return {reason:'range',last}
 const target=rate>0?1000:800
 const eta=rate?(target-anchor)/rate-age:Infinity
 const crossing=eta>0&&age+eta<=limit&&eta<=estimates.at(-1)[0]&&(target-last[1])*rate>0?{target,minutes:Math.ceil(eta)}:null
 return {last,rate,span:(seq.length-1)*5,estimates,crossing,model:straight?'linear':limit?'limited':'hold'}
}
// Recreate each forecast using only observations available at the time.
// The target lies halfway between the centers of two adjacent intervals.
function forecastErrors(bins){
 const errors=[{minutes:15,n:0,total:0},{minutes:30,n:0,total:0}]
 for(let i=3;i<bins.length-3;i++){
  const ts=bins[i][0]
  const trial=co2Forecast(bins.slice(Math.max(0,i-6),i+1),ts+300)
  if(!trial.estimates)continue
  for(const [minutes,ppm] of trial.estimates){
   const j=i+minutes/5
   if(!bins[j+1]||bins[j+1][0]!==ts+minutes*60+300)continue
   const observed=(bins[j][1]+bins[j+1][1])/2
   const e=errors[minutes===15?0:1]
   e.n++;e.total+=Math.abs(ppm-observed)
  }
 }
 return errors.map(({minutes,n,total})=>({minutes,n,mae:n>=12?Math.round(total/n):null}))
}
// End CO2 analysis
// Zeref Sleep • shared report
// Convert a wall-time window to actual elapsed time. Split at an offset
// change so repeated hours count twice and missing hours count zero.
function sleepWindows(now,from,to,days=7,complete=true,zone='Europe/Warsaw'){
 const hm=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?+s.slice(0,2)*3600+(+s.slice(3))*60:NaN
 const a=hm(from),b=hm(to)
 if(!Number.isFinite(a+b)||a===b)return []
 const tz=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 const wall=s=>{
  const parts=Object.fromEntries(tz.formatToParts(new Date(s*1000)).map(x=>[x.type,+x.value]))
  return Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute)/1000
 }
 const offset=s=>wall(s)-s
 const today=Math.floor(wall(now)/86400)*86400,windows=[]
 for(let i=0;i<days+2&&windows.length<days;i++){
  const day=today-i*86400,start=day+a,end=day+b+(a>b?86400:0)
  const left=start-64800,right=end+64800,before=offset(left),after=offset(right)
  const spans=[]
  const clip=(l,r,delta)=>{
   l=Math.max(l,start-delta);r=Math.min(r,end-delta)
   if(l<r)spans.push([l,r])
  }
  if(before===after)clip(left,right,before)
  else{
   let lo=left,hi=right
   while(hi-lo>60){
    const mid=Math.floor((lo+hi)/120)*60
    if(offset(mid)===before)lo=mid
    else hi=mid
   }
   clip(left,hi,before);clip(hi,right,after)
  }
  if(!spans.length||(complete?spans.at(-1)[1]>now:spans[0][0]>=now))continue
  windows.push({date:new Date(day*1000).toISOString().slice(0,10),spans})
 }
 return windows
}
function sleepNight(window,rows,duration,lower,upper){
 const total=window.spans.reduce((s,[l,r])=>s+r-l,0)
 const values=[1,2,4,5,11,8],seconds=values.map(()=>0),sum=values.map(()=>0)
 const outside=[0,0,0,0],pts=[],minutes={co2:0,pm:0,cold:0,hot:0,dry:0,humid:0}
 let common=0,good=0,peak=null,high=0,count=0,source=null
 for(let i=0;i<rows.length;i++){
  const p=rows[i],start=Math.max(lower,p[0])
  const end=Math.min(upper,p[0]+duration(p),rows[i+1]?.[0]??Infinity)
  const overlap=(a,b)=>window.spans.reduce((s,[l,r])=>s+Math.max(0,Math.min(end,r,b)-Math.max(start,l,a)),0)
   let w=overlap(start,end)
  if(!w)continue
  pts.push(p)
  values.forEach((k,j)=>{if(Number.isFinite(p[k])){seconds[j]+=w;sum[j]+=w*p[k]}})
  if(Number.isFinite(p[1])){
   peak=peak===null?p[1]:Math.max(peak,p[1])
   if(p[1]>=1000)high+=w
  }
  if(![1,2,4,5].every(k=>Number.isFinite(p[k])))continue
  const kind=p.available?'states':Number.isFinite(p.fraction)?'counts':'bins'
   source=source&&source!==kind?'mixed':kind
   if(p.available)w=p.available.reduce((s,[l,r])=>s+overlap(l,r),0)
   else if(kind==='counts')w*=p.fraction
   if(!w)continue
   const flags=[p[1]>=1000,p[2]>=15,p[4]<18||p[4]>26,p[5]<40||p[5]>60]
  flags.forEach((bad,j)=>{if(bad)outside[j]+=w})
  if(flags[0])minutes.co2+=w/60
  if(flags[1])minutes.pm+=w/60
  if(flags[2])minutes[p[4]<18?'cold':'hot']+=w/60
  if(flags[3])minutes[p[5]<40?'dry':'humid']+=w/60
  common+=w;count++
  if(!flags.some(Boolean))good+=w
 }
 const mean=sum.map((s,j)=>seconds[j]?s/seconds[j]:null)
 const complete=window.spans[0][0]>=lower&&window.spans.at(-1)[1]<=upper
 const score=complete&&count>=2&&common>=total*.8?Math.round(100*good/common):null
 return {date:window.date,total,common,good,score,outside,mean,peak,high,seconds,pts,minutes,source}
}
// Only compare a night with itself and earlier completed nights in the view.
function morningAdvice(night,nights){
 if(night.score===null)return {state:'insufficient',tips:[]}
 const past=nights.filter(n=>n.date<=night.date&&n.score!==null).slice(0,7)
 const eligible=key=>night.minutes[key]>=30
 const keys=['co2','pm','cold','hot','dry','humid'].filter(eligible)
 const factors=keys.filter(k=>!(k==='hot'&&eligible('cold')||k==='humid'&&eligible('dry')))
 const candidates=factors.map(k=>{
  const both=k==='cold'&&eligible('hot')?'hot':k==='dry'&&eligible('humid')?'humid':null
  const reason=both?(k==='cold'?'tempSwing':'rhSwing'):k
  return {reason,duration:night.minutes[k]+(both?night.minutes[both]:0),
   repeats:past.filter(n=>n.minutes[k]>=30&&(!both||n.minutes[both]>=30)).length,compared:past.length}
 })
  // Treat durations within one quarter-hour of the leader as a tie.
  // Pick from each group in fixed factor order. Pairwise fuzzy sorts are not transitive.
  const tips=[]
  while(candidates.length&&tips.length<2){
   const longest=Math.max(...candidates.map(x=>x.duration))
   const group=candidates.filter(x=>longest-x.duration<=15)
   for(const item of group){
    candidates.splice(candidates.indexOf(item),1)
    if(tips.length<2)tips.push({...item,tied:group.length>1})
   }
  }
 return {state:tips.length?'tips':night.good===night.common?'inRange':'brief',tips}
}
// End Zeref Sleep
// Shared editor for the selected station. Never persist edits in this browser.
function airingEditor(parent,make,t,date,io,log,list,initial,night,zone){
 const writable=!!log&&io?.allowed()
 const box=make(parent,'details','','airLog')
 box.dataset.log=night?.date||'day'
 make(box,'summary',t('Журнал проветриваний','Dziennik wietrzenia','Ventilation log'))
 const error=make(box,'p','','bad');error.role='status'
 const auto=t('По CO₂','Z CO₂','CO₂ estimate'),manual=t('Вручную','Ręcznie','Manual')
 const span=e=>date(e.start)+' – '+date(e.end)
 const action=(where,op,caption,fn)=>{
  const button=make(where,'button',caption)
  button.dataset.action=op;button.type='button';button.onclick=fn
  return button
 }
 const edit=make(box,'div','','airForm')
 const conflict=t('Журнал изменился. Откройте запись заново.','Dziennik się zmienił. Otwórz wpis ponownie.','Log changed. Reopen this entry.')
 const msg={
  interval:t('Проверьте даты и время. Допустимо от 1 минуты до суток без будущих дат и неоднозначных часов.',
   'Sprawdź datę i czas. Od 1 min do doby, bez przyszłych i niejednoznacznych godzin.',
   'Check dates and times. Use 1 minute to 24 hours, with no future or ambiguous times.'),
  capacity:t('Журнал заполнен. Удалите старую правку.','Dziennik pełny. Usuń starą zmianę.','Log full. Remove an older edit.'),
  overlap:t('Есть пересечение с ручной записью. Измените её время.','Wpisy ręczne nakładają się. Zmień czas.','Overlaps a manual entry. Adjust its times.')
 }
 function commit(index,item){
  error.textContent=''
  if(!writable||!io.allowed()||io.read()!==log.raw){error.textContent=conflict;return}
  try{
   const change=airingChange(log,index,item)
   if(!change){edit.replaceChildren();return}
   io.save(change,box,log.raw)
  }catch(e){error.textContent=msg[e.message]||conflict}
 }
 function form(entry){
  edit.replaceChildren();error.textContent=''
  const field=(title,value)=>{
   const label=make(edit,'label',title),input=make(label,'input')
   input.type='datetime-local';input.required=true;input.step=60
   input.value=airingWall(value,zone)
   return input
  }
  make(edit,'small',zone+' · '+t('Укажите обе даты','Podaj obie daty','Enter both dates'))
  const left=field(t('Открыли','Otwarto','Opened'),entry?.start??initial-900)
  const right=field(t('Закрыли','Zamknięto','Closed'),entry?.end??initial)
  const bar=make(edit,'div','','airActions')
  action(bar,'save',t('Сохранить','Zapisz','Save'),()=>{
   const start=airingTime(left.value,entry?.start,zone),end=airingTime(right.value,entry?.end,zone)
   if(!Number.isFinite(start+end)||end>Date.now()/1000){error.textContent=msg.interval;return}
   const original=entry?.original||(!entry?.kind?entry:null)
   const item=original?{kind:'e',start,end,original}:{kind:'m',start,end}
   commit(entry?.index??log.entries.length,item)
  })
  action(bar,'cancel',t('Отмена','Anuluj','Cancel'),()=>{edit.replaceChildren();error.textContent=''})
  left.focus()
 }
 if(writable)action(box,'add',t('Добавить проветривание','Dodaj wietrzenie','Add ventilation'),()=>form())
 else make(box,'p',log?t('Изменения доступны администратору','Zmiany dostępne dla administratora','Only administrators can edit'):
  t('Журнал станции недоступен. Показаны автоматические оценки.','Dziennik stacji niedostępny. Pokazano wyniki automatyczne.','Station log unavailable. Showing automatic estimates.'))
 function row(e){
  const block=make(box,'div','','airEntry')
  block.dataset.kind=e.kind||'auto'
  const title=e.kind==='x'?t('Отклонено','Odrzucone','Dismissed'):e.kind?manual:auto+' · '+e.minutes+t(' мин',' min',' min')
  make(block,'small',title)
  make(block,'div',span(e))
  if(!writable)return
  const bar=make(block,'div','','airActions')
  if(e.kind!=='x')action(bar,'edit',t('Изменить','Edytuj','Edit'),()=>form(e))
  if(!e.kind)action(bar,'dismiss',t('Ложное срабатывание','Fałszywy alarm','False detection'),()=>
   commit(log.entries.length,{kind:'x',start:e.start,end:e.end}))
  else{
   const title=e.kind==='m'?t('Удалить','Usuń','Delete'):t('Отменить правку','Cofnij zmianę','Undo change')
   action(bar,'undo',title,()=>{if(confirm(title+' · '+span(e)+'?'))commit(e.index,null)})
  }
 }
 for(const e of [...list].reverse())row(e)
 if(log){
  const rest=log.entries.filter(e=>!list.includes(e)&&(!night||e.kind==='x'&&night.inNight(e)))
  if(rest.length)make(box,'strong',t('Другие правки на станции','Inne zmiany w stacji','Other station edits'))
  for(const e of rest.reverse())row(e)
 }
 if(writable)make(box,'small',t('Правки общие для всех панелей. Ручное время заменяет пересекающиеся оценки. Отменить правку можно в журнале за сутки.',
 'Zmiany dotyczą wszystkich paneli. Wpis ręczny zastępuje nakładające się wyniki. Cofnij w dzienniku dobowym.',
 'Edits are shared. Manual times replace overlapping estimates. Undo changes in the daily log.'))
}
function analytics98(root,make,t,lang,source,night,quiet,options={}){
 const zone=options.zone||'Europe/Warsaw'
 const locale=['ru-RU','pl-PL','en-GB'][lang],fmt=v=>Number.isFinite(v)?v.toLocaleString(locale,{maximumFractionDigits:1}):'—'
 const date=v=>new Date(v*1000).toLocaleString(locale,{timeZone:zone,day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})
 const line=(parent,n,v)=>{if(v==="— / 100")v="—";if(String(v).startsWith('—')&&!/[0-9]/.test(v))v='—';const row=make(parent,'div','','sysItem');make(row,'span',n);return make(row,'strong',v)}
 const card=make(root,'ha-card','','ac98'),bar=make(card,'div','','bar98'),metric=make(bar,'select')
 metric.ariaLabel=t('Показатель','Parametr','Metric')
 measures.forEach((k,i)=>make(metric,'option',rows[k][lang+2]).value=i)
 const pair=make(bar,'select')
 pair.ariaLabel=t('Сравнить','Porównaj','Compare')
 make(pair,'option',pair.ariaLabel+'…').value=0
 measures.forEach((k,i)=>make(pair,'option',rows[k][lang+2]).value=i+1)
 const range=make(bar,'select');range.ariaLabel=t('Период','Okres','Range')
 for(const n of night?[24,168,720]:[1,6,24,168,720,8760])make(range,'option',n<24?n+t(' ч',' godz.',' h'):n/24+t(' дн.',' dni',' d')).value=n
 range.value=night?'168':'24'
 const reload=make(bar,'button',t('Обновить','Odśwież','Refresh')),csv=make(bar,'button','CSV')
 const json=make(bar,'button','JSON')
 const extras=make(card,'details','','filters100')
 make(extras,'summary',t('Даты, сравнение и слои','Daty, porównanie i warstwy','Dates, comparison and layers'))
 const tools=make(extras,'div','','bar98')
 const field=(title,type)=>{const label=make(tools,'label',title),e=make(label,type==='select'?'select':'input');if(type!=='select')e.type=type;return e}
 const left=field(t('С','Od','From'),'datetime-local'),right=field(t('До','Do','To'),'datetime-local')
 const compare=field(t('Сравнение','Porównanie','Comparison'),'select')
 for(const [id,title] of [['',t('Без сравнения','Bez porównania','None')],['day',t('Сегодня и вчера','Dzisiaj i wczoraj','Today vs yesterday')],...options.rooms||[]])make(compare,'option',title).value=id
 const device=options.devices?.length?field(t('Работа техники','Praca urządzeń','Equipment activity'),'select'):null
 if(device)for(const [id,name] of [['','—'],...options.devices])make(device,'option',name).value=id
 const apply=make(tools,'button',t('Применить','Zastosuj','Apply')),clear=make(tools,'button',t('Сбросить','Wyczyść','Clear'))
 make(extras,'p',t('Часовой пояс','Strefa czasowa','Time zone')+' · '+zone)
 let full=[],overlay=[],previousDay=[],runs=[],focus=null,lower=0,upper=0,cutover=0,stepArchive=0,warning='',mode='',equipment=''
 const exportJSON=(name,obj)=>file98(name,JSON.stringify(obj,null,2),'json')
 const bounds=()=>{const l=left.value?airingTime(left.value,0,zone):lower,r=right.value?airingTime(right.value,0,zone):upper;return [Math.max(lower,l),Math.min(upper,r)]}
 const clip=()=>{let [l,r]=bounds();if(focus)[l,r]=focus;return [l,r]}
 apply.onclick=()=>{focus=null;load()}
 clear.onclick=()=>{left.value=right.value=compare.value='';if(device)device.value='';focus=null;load()}
 function zoom(factor,center=.5){
  const [a,b]=bounds(),[l,r]=clip(),span=Math.min(b-a,Math.max(step*4,(r-l)*factor))
  const from=Math.max(a,Math.min(b-span,l+(r-l-span)*center))
  focus=[from,from+span];render()
 }
 const status=make(card,'div','','hint'),plot=make(card,'div'),below=make(root,'div','','grid98')
 let records=[],recent=[],step=300,serial=0,end=0
 const io=options.airing
 let journalValue=io?.read(),selectedNight='',pending=false
 const feedback=make(card,'div','','hint')
 feedback.setAttribute('role','status')
 const editor=io&&{...io,save:async(change,box,original)=>{
  if(pending||!box.isConnected||io.read()!==original||!io.allowed())return
  pending=true
  const scope=box.dataset.log
  const note=box.querySelector('.bad')
  note.classList.remove('saved')
  note.textContent=t('Ждём ответ станции…','Czekam na stację…','Waiting for station…')
  below.querySelectorAll('.airLog button').forEach(b=>b.disabled=true)
  let result
  try{
   await io.send(change.command)
   for(let i=0;i<60&&io.read()===original&&root.isConnected;i++)await new Promise(r=>setTimeout(r,100))
  }catch{}
  const actual=io.read()
  if(actual===change.expected)result=t('Сохранено на станции','Zapisano w stacji','Saved on station')
  else if(actual!==original&&airingJournal(actual))result=t('Другая правка уже сохранена. Проверьте журнал.','Zapisano inną zmianę. Sprawdź dziennik.','Another change was saved. Check the log.')
  else result=t('Нет подтверждения записи. Проверьте связь, часы и память станции.','Brak potwierdzenia. Sprawdź połączenie, zegar i pamięć stacji.','No confirmation. Check the station connection, clock and storage.')
  pending=false
  if(!root.isConnected)return
  journalValue=actual;feedback.textContent=result
  if(actual===original&&box.isConnected){
   below.querySelectorAll('.airLog button').forEach(b=>b.disabled=false)
   note.textContent=result;return
  }
  if(end){
   render()
   const target=below.querySelector('.airLog[data-log="'+scope+'"]')
   if(target){
    const notice=target.querySelector('.bad')
    target.open=true;notice.textContent=result
    notice.classList.toggle('saved',actual===change.expected)
    target.scrollIntoView({block:'nearest'})
   }
  }
 }}
 function syncAir(){
  const raw=io?.read()
  if(pending||journalValue===raw)return
  journalValue=raw
  if(end&&root.isConnected){
   if(below.querySelector('.airForm input'))feedback.textContent=t('Записи изменились на другом экране. Проверьте журнал.','Wpisy zmieniono na innym ekranie. Sprawdź dziennik.','Log changed on another screen. Check the entries.')
   render()
  }
 }

 function render(){
  plot.replaceChildren();below.replaceChildren()
  const [fromTime,toTime]=clip()
  if(!Number.isFinite(fromTime+toTime)||fromTime>toTime){
   json.disabled=csv.disabled=true
   status.textContent=t('Проверьте даты и переход времени','Sprawdź daty i zmianę czasu','Check dates and clock changes')
   return
  }
  const journal=airingJournal(journalValue),edits=journal?.entries||[]
  // Always derive detections from the finest available source, independently
  // of chart zoom. Never turn 15-minute archive rows into 5-minute readings.
  const detected=trend98(recent).events
  const effective=effectiveAirings(detected,edits)
  const inside=(a,b)=>a<b?effective.filter(v=>v.start<b&&v.end>a):[]
  const serialize=events=>events.map(e=>({start:e.start,end:e.end,source:e.kind?'manual':'co2',minutes:e.minutes??null}))

  records=full.filter(p=>p[0]>=fromTime&&p[0]<=toTime)
  const day=mode==='day'&&!left.value&&!right.value&&!focus
   csv.disabled=!records.length
   // A midnight snapshot can have no points today and a zero-width viewport.
   // Never reuse yesterday's values as current observations.
   json.disabled=!day&&!records.length
   json.onclick=()=>exportJSON('air',{fromTime,toTime,zone,step,legacyStep:stepArchive,columns:['unix_s','CO2_ppm','PM25','PM10','T_C','RH_pct','VOC','NOx','Zeref','PM1','PM4','lx','UV','presence_pct'],records,airings:serialize(inside(fromTime,toTime)),comparison:mode,...(day?{previousDay}:{}),aligned:overlay.filter(p=>p[0]>=fromTime&&p[0]<=toTime),equipment,enabled:runs.filter(([l,r])=>l<toTime&&r>fromTime).map(([l,r])=>[Math.max(l,fromTime),Math.min(r,toTime)])})
   if(day&&fromTime===toTime){
    status.textContent=t('Пока нет измерений за сегодня','Brak dzisiejszych pomiarów','No samples yet today')
    return
   }
   if(!(toTime>fromTime)){status.textContent=t('Проверь даты и период','Sprawdź daty i zakres','Check dates and range');return}
  const k=+metric.value+1,unit=units[k-1],a=records.filter(p=>Number.isFinite(p[k])),y=a.map(p=>p[k])
  const duration=p=>p.sleepStep||(p[0]<cutover?stepArchive:step)
  const coverage=Math.min(100,100*a.reduce((sum,p)=>sum+Math.min(duration(p),toTime-p[0]),0)/(toTime-fromTime))
  status.textContent=warning+date(fromTime)+' – '+date(toTime)+' · '+(step<60?step+' s':step/60+' min')+' · '+a.length+t(' интервалов',' przedziałów',' intervals')+' · '+t('Покрытие','Pokrycie','Coverage')+' '+fmt(coverage)+' %'
  if(stepArchive>step)status.textContent+=' · '+t('Архив','Archiwum','Archive')+' '+stepArchive/60+' min'
  const weighted=(rows,j)=>{
   let total=0,time=0
   for(const p of rows)if(Number.isFinite(p[j])){const w=Math.min(duration(p),toTime-p[0]);total+=w*p[j];time+=w}
   return time?total/time:null
  }
  const val=v=>fmt(v)+' '+unit
  if(!a.length)make(plot,'p',t('Пока нет измерений','Brak pomiarów','No samples yet'))
  else{
   const second=+pair.value,b=second?records.filter(p=>Number.isFinite(p[second])):[],other=b.map(p=>p[second])
   const ref=overlay.filter(p=>Number.isFinite(p[k])&&p[0]>=fromTime&&p[0]<=toTime)
   const all=[...a,...ref,...b],values=y.concat(ref.map(p=>p[k]))
   const lo=Math.min(...values),hi=Math.max(...values),low=Math.min(...other),high=Math.max(...other)
   const start=focus?fromTime:Math.max(fromTime,Math.min(...all.map(p=>p[0]))-step*.5)
   const stop=focus?toTime:Math.min(toTime,Math.max(...all.map(p=>p[0]))+step*.5)
   const span=Math.max(1,stop-start)
   const controls=make(plot,'div','','bar98')
   make(controls,'strong',unit||metric.selectedOptions[0].textContent)
   for(const [s,f] of [['−',2],['+',.5],['↺',0]]){
    const btn=make(controls,'button',s)
    btn.ariaLabel=f===2?t('Отдалить','Oddal','Zoom out'):f?t('Приблизить','Przybliż','Zoom in'):t('Весь период','Cały okres','Full range')
    btn.onclick=()=>{focus=[start,stop];if(f)zoom(f);else{focus=null;render()}}
   }
   const frame=make(plot,'div','','chart100'),axis=make(frame,'div'),canvas=make(frame,'canvas'),axis2=make(frame,'div')
   const ticks=(box,l,h)=>{for(let j=0;j<=4;j++)make(box,'span',l===h&&j!==2?'':fmt(h-(h-l)*j/4))}
   ticks(axis,lo,hi);if(other.length)ticks(axis2,low,high)
   canvas.width=1600;canvas.height=420
   const c=canvas.getContext('2d');c.scale(2,2);c.strokeStyle=getComputedStyle(card).color;c.globalAlpha=.14
   for(let j=0;j<=4;j++){c.beginPath();c.moveTo(0,10+j*40);c.lineTo(800,10+j*40);c.stroke()}
   const xPos=p=>5+790*(p[0]-start)/span
   const times=make(plot,'div','','times100')
   for(const j of [0,.5,1])make(times,'span',date(start+span*j))
   const scale=(v,min,max)=>max===min?90:170-160*(v-min)/(max-min)
   const zones={1:[800,1000],2:[15,20],5:[40,60]}
   if(zones[k]&&hi>lo){
    const [l,h]=zones[k]
    let top=10
    for(const [v,col] of [[h,k===5?'#e7a731':'#e65c54'],[l,k===5?'#0caa76':'#e7a731'],[lo,k===5?'#e7a731':'#0caa76']]){
     const z=Math.min(170,Math.max(10,scale(v,lo,hi)));c.fillStyle=col;c.globalAlpha=.12;c.fillRect(0,top,800,z-top);top=z
    }
   }
   for(const p of records)if(p[13]>0){c.fillStyle='#8854ce';c.globalAlpha=.55;c.fillRect(xPos(p),174,790*duration(p)/span,5)}
   const drawSeries=(points,j,min,max,color)=>{
    c.globalAlpha=1;c.lineWidth=2.6;c.strokeStyle=color;c.fillStyle=color
    let prev
    for(const p of points){
     const x=xPos(p),z=scale(p[j],min,max)
     if(prev&&p[0]-prev[0]<=duration(p)*1.1){c.beginPath();c.moveTo(prev[1],prev[2]);c.lineTo(x,z);c.stroke()}
     c.beginPath();c.arc(x,z,points.length>400?1:2.4,0,Math.PI*2);c.fill();prev=[p[0],x,z]
    }
   }
   drawSeries(a,k,lo,hi,getComputedStyle(csv).color)
   if(mode){
    drawSeries(ref,k,lo,hi,'#9666d5')
    make(plot,'p','● '+compare.selectedOptions[0].textContent+(ref.length?'':' · '+t('Нет данных','Brak danych','No data'))).style.color='#9666d5'
   }
   if(equipment){
    c.globalAlpha=1;c.fillStyle='#199885'
    for(const [l,r] of runs)if(r>start&&l<stop)c.fillRect(xPos([l]),188,790*(r-l)/span,7)
    make(plot,'p',t('Бирюзовая полоса · включено','Turkusowy pasek · włączone','Teal strip · enabled')+' · '+device.selectedOptions[0].textContent)
   }
   if(second&&b.length)drawSeries(b,second,Math.min(...other),Math.max(...other),'#ed8d27')
   for(const v of inside(start,stop)){
    const x=xPos([Math.max(v.start,start)])
    c.fillStyle=v.kind?'#4975cd':'#009688'
    c.fillRect(x,3,Math.max(3,xPos([Math.min(v.end,stop)])-x),7)
   }
   make(plot,'p',t('Фиолетовый внизу — присутствие. Зелёным отмечены спады CO₂, синим — ручные записи.','Fiolet na dole oznacza obecność. Zielony oznacza spadki CO₂, niebieski wpisy ręczne.','Purple below marks presence. Green marks CO₂ drops, blue marks manual entries.')+(second?t(' Оранжевая линия со своей шкалой.',' Pomarańczowa linia ma osobną skalę.',' Orange uses an independent scale.'):''))
   if(zones[k])make(plot,'p',t('Границы цветовых зон','Granice stref','Zone boundaries')+' · '+zones[k].join(' / ')+' '+unit)
   const point=line(plot,date(start),date(stop))
   const pick=x=>{const target=start+span*x;const p=a.reduce((b,p)=>Math.abs(p[0]-target)<Math.abs(b[0]-target)?p:b);point.previousElementSibling.textContent=date(p[0]);point.textContent=val(p[k])+(second?' · '+fmt(p[second])+' '+units[second-1]:'')
    if(ref.length){
     const q=ref.reduce((best,row)=>Math.abs(row[0]-p[0])<Math.abs(best[0]-p[0])?row:best)
     if(Math.abs(q[0]-p[0])<=step)point.textContent+=' · '+compare.selectedOptions[0].textContent+' '+val(q[k])
    }
   }
   const touch=new Map()
   const pos=e=>Math.min(1,Math.max(0,(e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth))
   let pinch=0
   canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);touch.set(e.pointerId,pos(e));pick(pos(e));if(touch.size===2)pinch=Math.abs([...touch.values()][0]-[...touch.values()][1])}
   canvas.onpointermove=e=>{if(touch.has(e.pointerId))touch.set(e.pointerId,pos(e));if(touch.size<2)pick(pos(e))}
   canvas.onpointerup=e=>{const [u,v]=touch.values();touch.delete(e.pointerId);if(pinch&&Math.abs(u-v)>.03){focus=[start,stop];zoom(pinch/Math.abs(u-v),(u+v)/2);pinch=0}}
   canvas.onpointercancel=()=>{pinch=0;touch.clear()}
   pick(1)
   line(plot,t('Мин. / среднее / макс.','Min. / średnia / maks.','Min / mean / max'),[Math.min(...y),weighted(a,k),Math.max(...y)].map(fmt).join(' / ')+' '+unit)
  }
  csv.disabled=!records.length
  csv.onclick=()=>file98('air','UTC,CO2_ppm,PM25_ug_m3,PM10_ug_m3,T_C,RH_pct,VOC,NOx,Zeref,PM1,PM4,lx,UV,presence_pct\n'+records.map(p=>[new Date(p[0]*1000).toISOString(),...p.slice(1).map(v=>Number.isFinite(v)?+v.toFixed(2):'')].join(',')).join('\n'))
  const info=(title)=>{const box=make(below,'ha-card','','ac98');make(box,'h3',title);return box}
  if(night){
   const [from,to]=quiet().map(s=>(s||'').slice(0,5))
   const week=+range.value===168&&!focus&&!left.value&&!right.value&&mode!=='day'
   const windows=sleepWindows(toTime,from,to,week?7:Math.ceil((toTime-fromTime)/86400)+2,week,zone)
   const report=info(week?'Zeref Sleep · '+t('7 ночей','7 nocy','7 nights'):t('Ночной отчёт','Raport nocny','Night report'))
   report.classList.add('sleep110')
   if(!windows.length){
    make(report,'p',t('Для отчёта задайте разное время начала и конца ночи.','Ustaw różne godziny rozpoczęcia i zakończenia nocy.','Set distinct quiet hours start and end times.'))
    return
   }
   const nights=windows.filter(w=>week||w.spans.at(-1)[1]>fromTime)
    .map(w=>sleepNight(w,full,duration,week?0:fromTime,toTime))
   for(const n of nights){
    const spans=windows.find(w=>w.date===n.date).spans
    const l=Math.max(week?0:fromTime,spans[0][0]),r=Math.min(toTime,spans.at(-1)[1])
    const inNight=e=>spans.some(([a,b])=>Math.max(l,a,e.start)<Math.min(r,b,e.end))
    n.inNight=inNight
    n.airings=effective.filter(inNight)
    const available=recent.filter(p=>spans.some(([a,b])=>p[0]>=Math.max(a,l)&&p[0]+300<=Math.min(b,r)))
    const scannable=available.some((p,i)=>i>=3&&p[0]-available[i-3][0]===900)
    n.airCount=n.airings.length||(scannable?0:null)
    n.airEnd=Math.floor(r/60)*60
   }
   const calendar=(n,opts)=>new Date(n.date+'T12:00Z').toLocaleDateString(locale,{timeZone:'UTC',...opts})
   const minUnit=t(' мин',' min',' min'),mins=s=>fmt(s/60),pct=(s,n)=>fmt(s*100/n.total)+' %'
   const rated=nights.filter(n=>n.score!==null)
   make(report,'p',from+' – '+to+' · '+zone)
   function drawMorning(box,n){
    const advice=morningAdvice(n,nights)
    const panel=make(box,'section','','morning110')
    panel.dataset.state=advice.state
    make(panel,'h4',t('Утренние рекомендации','Poranne wskazówki','Morning suggestions'))
    const text={
     insufficient:t('Данных мало. Проверьте ночное расписание и пропуски на графике.','Za mało danych. Sprawdź godziny nocne i luki na wykresie.','Too little data. Check quiet hours and gaps in the chart.'),
     inRange:t('Все четыре показателя оставались в диапазоне в измеренные интервалы. Сохраните привычный режим.','W zmierzonych przedziałach wszystkie cztery parametry były w zakresie. Zachowaj dotychczasowe ustawienia.','All four readings were in range during the measured intervals. Keep your current routine.'),
     brief:t('Отклонения по каждой причине длились меньше 30 минут. Посмотрите, повторятся ли они следующей ночью.','Każde odchylenie trwało łącznie mniej niż 30 minut. Sprawdź, czy powtórzy się kolejnej nocy.','Each type of deviation lasted under 30 minutes in total. Check whether it recurs tomorrow.'),
     co2:[t('CO₂ от 1000 ppm','CO₂ od 1000 ppm','CO₂ ≥ 1000 ppm'),t('Проверьте приток воздуха. Перед проветриванием оцените качество воздуха на улице.','Sprawdź dopływ powietrza. Przed wietrzeniem sprawdź jakość powietrza na zewnątrz.','Check the air supply. Check outdoor air quality before opening a window.')],
     pm:[t('PM2.5 от 15 мкг/м³','PM2.5 od 15 µg/m³','PM2.5 ≥ 15 µg/m³'),t('Сопоставьте пики с уличной пылью и источниками частиц в комнате. Проверьте фильтр очистителя, если он есть.','Porównaj skoki z pyłem na zewnątrz i źródłami cząstek w pokoju. Jeśli masz oczyszczacz, sprawdź filtr.','Compare peaks with outdoor particles and indoor sources. If you have an air purifier, check its filter.')],
     cold:['T < 18 °C',t('Проверьте ночную настройку отопления и нет ли сквозняка у датчика.','Sprawdź nocne ustawienia ogrzewania i przeciągi przy czujniku.','Check the overnight heating schedule and look for drafts near the sensor.')],
     hot:['T > 26 °C',t('Проверьте источники тепла и настройку отопления на ночь.','Sprawdź źródła ciepła i nocne ustawienia ogrzewania.','Check heat sources and the overnight heating schedule.')],
     dry:['RH < 40 %',t('Проверьте, не нагревается ли датчик рядом с радиатором. Сравните с другим гигрометром.','Sprawdź, czy grzejnik nie ogrzewa czujnika. Porównaj z innym higrometrem.','Check for heat from a nearby radiator. Compare with another humidity sensor.')],
     humid:['RH > 60 %',t('Проверьте источники влаги и работу вытяжки.','Sprawdź źródła wilgoci i wentylację wywiewną.','Check moisture sources and the exhaust vents.')],
     tempSwing:[t('Перепады температуры','Wahania temperatury','Temperature swings'),t('Сравните подъёмы и спады с расписанием отопления и проветривания.','Porównaj wahania z godzinami ogrzewania i wietrzenia.','Compare the changes with heating and airing times.')],
     rhSwing:[t('Колебания влажности','Wahania wilgotności','Humidity swings'),t('Сравните перепады с работой увлажнителя и вентиляции.','Porównaj wahania z pracą nawilżacza i wentylacji.','Compare the changes with humidifier and ventilation activity.')]
    }
    if(!advice.tips.length)make(panel,'p',text[advice.state])
    if(advice.tips.length===2&&advice.tips.every(x=>x.tied)&&Math.abs(advice.tips[0].duration-advice.tips[1].duration)<=15)
      make(panel,'small',t('Разница до 15 минут. Обе причины равноценны.','Różnica do 15 minut. Obie przyczyny są równie ważne.','Within 15 minutes. Both factors have equal priority.'))
     for(const tip of advice.tips){
     const [label,action]=text[tip.reason]
     const item=make(panel,'div')
     item.dataset.reason=tip.reason
     make(item,'strong',label+' · '+fmt(tip.duration)+minUnit)
     make(item,'p',action)
     if(tip.compared>1)make(item,'small',t('Ночей с таким отклонением','Noce z takim odchyleniem','Nights with this pattern')+' · '+tip.repeats+'/'+tip.compared)
    }
   }
   const drawNight=(box,n)=>{
    const [co,pm,temp,rh,lux,zeref]=n.mean
    const names=['CO₂','PM2.5',t('Температура','Temperatura','Temperature'),t('Влажность','Wilgotność','Humidity')]
    if(week)drawMorning(box,n)
    line(box,t('Индекс условий','Wskaźnik warunków','Room conditions'),n.score===null?'—':n.score+' / 100')
    line(box,t('Покрытие по 4 показателям','Pokrycie dla 4 parametrów','Coverage for all 4 readings'),pct(n.common,n))
    const sources={states:t('По времени доступности в HA','Według dostępności w HA','Based on HA availability'),counts:t('Оценка по числу измерений','Szacunek według liczby próbek','Estimated from sample counts'),bins:t('Оценка по интервалам архива','Szacunek według przedziałów archiwum','Estimated from archive intervals'),mixed:t('Оценка по доступным данным архива','Szacunek z dostępnego archiwum','Estimated from mixed archive data')}
     if(n.source)make(box,'small',sources[n.source])
     line(box,t('Измерено / всего, мин','Pomiar / całość, min','Covered / total, min'),mins(n.common)+' / '+mins(n.total))
    if(n.score===null)make(box,'p',n.pts.length?t('Недостаточно данных за полную ночь','Za mało danych z całej nocy','Insufficient data for a full night'):t('Нет ночных данных','Brak danych nocnych','No night data'))
    else{
     const worst=Math.max(...n.outside)
     if(worst)line(box,t('Дольше всего вне диапазона','Najdłużej poza zakresem','Longest outside range'),names[n.outside.indexOf(worst)]+' · '+mins(worst)+minUnit)
     line(box,t('Все условия в диапазоне','Wszystko w zakresie','All in range'),mins(n.good)+minUnit)
    }
    line(box,t('Средний / пик CO₂','Średnie / maks. CO₂','Mean / peak CO₂'),fmt(co)+' / '+fmt(n.peak)+' ppm')
    line(box,t('CO₂ ≥ 1000 / измерено, мин','CO₂ ≥ 1000 / pomiar, min','CO₂ ≥ 1000 / sampled, min'),co===null?'—':mins(n.high)+' / '+mins(n.seconds[0]))
    line(box,'PM2.5',fmt(pm)+' µg/m³');line(box,names[2],fmt(temp)+' °C');line(box,names[3],fmt(rh)+' %')
    line(box,t('Освещённость','Oświetlenie','Illuminance'),fmt(lux)+' lx')
    line(box,t('Индекс воздуха Zeref','Indeks powietrza Zeref','Zeref air index'),fmt(zeref)+' / 100')
    line(box,t('Проветривания','Wietrzenia','Ventilation episodes'),n.airCount??'—')
    if(n.airCount===null)make(box,'p',t('Для поиска нужны пятиминутные данные.','Do wyszukiwania potrzebne są dane 5-minutowe.','Detection requires five-minute data.'))
    airingEditor(box,make,t,date,editor,journal,n.airings,n.airEnd,n,zone)
   }
   if(week){
    const summary=make(report,'div','','sleepSummary')
    make(summary,'strong',rated.length?fmt(rated.reduce((s,n)=>s+n.score,0)/rated.length)+' / 100':'—')
    make(summary,'span',t('Средний индекс условий','Średni wskaźnik warunków','Mean room index')+' · '+t('оценено ночей','ocenione noce','nights rated')+' '+rated.length+'/7')
    const strip=make(report,'div','','sleepStrip')
    const detail=info('');detail.setAttribute('aria-live','polite');detail.classList.add('sleepNight')
    const select=(n,b)=>{
     selectedNight=n.date
     for(const btn of strip.children)btn.setAttribute('aria-pressed',String(btn===b))
     detail.replaceChildren()
     make(detail,'h3',calendar(n,{day:'numeric',month:'long',year:'numeric'}))
     drawNight(detail,n)
    }
    for(const n of [...nights].reverse()){
     const btn=make(strip,'button')
     btn.type='button';btn.dataset.night=n.date
     make(btn,'span',calendar(n,{weekday:'short'}))
     make(btn,'span',calendar(n,{day:'numeric'}))
     const track=make(btn,'span','','sleepTrack')
     if(n.score!==null)make(track,'span').style.height=n.score+'%'
     else track.classList.add('missing')
     make(btn,'strong',n.score??'—')
     btn.setAttribute('aria-label',n.date+' · '+(n.score??t('Нет оценки','Brak oceny','No score')))
     btn.onclick=()=>select(n,btn)
    }
    const current=nights.find(n=>n.date===selectedNight)||nights[0]
    select(current,[...strip.children].find(b=>b.dataset.night===current.date))
   }else{
    for(const n of nights)drawNight(info(calendar(n,{day:'numeric',month:'long',year:'numeric'})),n)
   }
   const how=make(report,'details')
   make(how,'summary',t('Как оцениваются условия','Jak oceniamy warunki','How conditions are scored'))
   make(how,'p',t('Индекс показывает долю измеренного времени, когда все четыре показателя одновременно в диапазоне. Он описывает комнату. Качество сна по нему определить нельзя.','Wskaźnik to procent zmierzonego czasu, gdy wszystkie cztery parametry są jednocześnie w zakresie. Opisuje pokój. Nie określa jakości snu.','The index is the percentage of measured time with all four readings in range. It describes the room and cannot assess sleep quality.'))
   make(how,'p','CO₂ < 1000 ppm · PM2.5 < 15 µg/m³ · 18–26 °C · 40–60 %')
   make(how,'p',t('Ночи подписаны по дате начала. Расчёт по средним за интервалы архива. Нужно не менее двух интервалов и 80 % ночи с четырьмя показателями. Пропуски не входят в среднее.','Data oznacza początek nocy. Obliczenia na podstawie średnich z archiwum. Potrzeba co najmniej dwóch przedziałów i 80% nocy z czterema parametrami. Pomijamy braki.','Dates mark the start of each night. Based on interval averages. At least two intervals and 80% of the night with all four readings are required. Gaps are excluded from the mean.'))
   if(week)make(how,'p',t('Показываем до двух причин с отклонением от 30 минут. Повторы считаем по выбранной и более ранним оценённым ночам на графике.','Pokazujemy do dwóch odchyleń trwających co najmniej 30 minut. Liczymy powtórzenia w wybranej i wcześniejszych ocenionych nocach na wykresie.','Shows up to two patterns lasting at least 30 minutes. Counts include the selected night and earlier rated nights shown here.'))
   const columns='date,CO2_mean,CO2_max,PM25,T_C,RH_pct,above_1000_min,sampled_min,lux,mean_score,CO2_drops_15m,night_min,common_min,common_pct,in_range_min,room_index,CO2_out_min,PM25_out_min,T_out_min,RH_out_min,cold_min,hot_min,dry_min,humid_min,morning_primary,morning_secondary,airing_count'.split(',')
   const out=nights.map(n=>{
    const [co,pm,temp,rh,lux,zeref]=n.mean
    const vals=[co,n.peak,pm,temp,rh,co===null?null:n.high/60,n.seconds[0]/60,lux,zeref,step<=300&&co!==null?(trend98(co2Bins(n.pts,duration,toTime),[15]).events.length):null,n.total/60,n.common/60,100*n.common/n.total,n.common?n.good/60:null,n.score,...n.outside.map(s=>n.common?s/60:null)]
    vals.push(...['cold','hot','dry','humid'].map(k=>n.common?n.minutes[k]:null))
    const {tips}=morningAdvice(n,nights)
    return [n.date,...vals.map(x=>Number.isFinite(x)?+x.toFixed(2):''),tips[0]?.reason||'',tips[1]?.reason||'',n.airCount??'']
   })
   if(out.length){
    make(report,'button',t('Ночи · JSON','Noce · JSON','Nights · JSON')).onclick=()=>exportJSON('night',{from,to,zone,step,legacyStep:stepArchive,hourlyPrefix:full.some(p=>p.sleepStep===3600),columns,rows:out,airings:nights.map(n=>({date:n.date,events:serialize(n.airings)}))})
    make(report,'button',t('Ночи · CSV','Noce · CSV','Nights · CSV')).onclick=()=>file98('night',columns.join(',')+'\n'+out.join('\n'))
   }else make(report,'p',t('Нет ночных данных','Brak danych nocnych','No night data'))
   if(!week)return
  }
  const bins=recent.filter(p=>p[0]>=end-86400)
  const forecast=co2Forecast(bins,end),events=inside(end-86400,end),vent=events.at(-1)
  const co=info(t('Прогноз CO₂','Prognoza CO₂','CO₂ forecast')),air=info(t('Проветривание за 24 ч','Wietrzenie w ciągu 24 h','Ventilation over 24 h'))
  co.classList.add('forecast110');air.classList.add('airing110')
  co.dataset.state=forecast.reason||'ready'
  make(co,'p',t('Расчёт на','Obliczono na','Forecast as of')+' '+date(end))
  const {last,rate,estimates,crossing}=forecast
  if(last)line(co,date(last[0])+t(' · 5 мин',' · 5 min',' · 5 min'),fmt(last[1])+' ppm')
  if(estimates){
   if(forecast.model==='hold')make(co,'p',t('Тренд слабый или меняется. За прогноз взято последнее среднее.','Trend jest słaby lub zmienny. Prognoza przyjmuje ostatnią średnią.','Weak or changing trend. Forecast uses the last average.'))
    if(forecast.model==='limited')make(co,'p',t('Изменение ограничено первыми 10 минутами и 20 ppm.','Zmiana ograniczona do pierwszych 10 minut i 20 ppm.','Change capped at 10 minutes and 20 ppm.'))
    line(co,t('Тренд','Trend','Trend'),(rate>0?'+':'')+fmt(rate*60)+t(' ppm/ч',' ppm/godz.',' ppm/h'))
   for(const [minutes,ppm] of estimates){
    const label=minutes===15?t('Через 15 минут','Za 15 minut','In 15 minutes'):t('Через 30 минут','Za 30 minut','In 30 minutes')
    line(co,label,'≈ '+fmt(ppm)+' ppm')
   }
   if(crossing)line(co,(rate>0?'↗ ':'↘ ')+crossing.target+' ppm','≈ '+crossing.minutes+t(' мин',' min',' min'))
   make(co,'p',t('Тренд за последние','Trend z ostatnich','Trend over the last')+' '+forecast.span+t(' мин. Прогноз предполагает, что приток воздуха и число людей сохранятся.',' min. Prognoza zakłada stały dopływ powietrza i liczbę osób.',' min. The forecast assumes steady airflow and occupancy.'))
  }else{
   const reasons={
    few:t('Нужны четыре последовательных пятиминутных интервала.','Potrzeba czterech kolejnych przedziałów po pięć minut.','Four consecutive five-minute intervals are needed.'),
    stale:t('Данные устарели. Обновите историю и проверьте связь со станцией.','Dane są nieaktualne. Odśwież historię i sprawdź połączenie ze stacją.','Data is stale. Refresh history and check the station connection.'),
    unstable:t('Показания резко меняются. Дождитесь устойчивого тренда.','Odczyty zmieniają się gwałtownie. Poczekaj na stabilny trend.','Readings are changing abruptly. Wait for a steadier trend.'),
    range:t('Тренд выходит за пределы модели. Прогноз временно скрыт.','Trend wykracza poza zakres modelu. Prognoza jest chwilowo niedostępna.','The trend is outside the model range. Forecast paused.')
   }
   make(co,'p',reasons[forecast.reason])
  }
  if(estimates&&(last[1]>=1000||estimates.some(([,v])=>v>=1000)))make(co,'p',t('Проверьте вентиляцию и качество воздуха на улице.','Sprawdź wentylację i jakość powietrza na zewnątrz.','Check ventilation and outdoor air quality.'))
  const errors=forecastErrors(bins)
  const review=make(co,'details','','review110')
  make(review,'summary',t('Ошибка прогноза за сутки','Błąd prognozy z ostatniej doby','Forecast error over 24 h'))
  for(const e of errors){
   const prefix=e.minutes+t(' мин',' min',' min')
   line(review,prefix+' · n = '+e.n,e.mae===null?'—':e.mae+' ppm')
  }
  make(review,'p',t('Средняя абсолютная ошибка. Для каждого расчёта берём только доступные к тому моменту показания и сравниваем прогноз с последующими замерами. Нужно 12 сравнений на каждый срок.','Średni błąd bezwzględny. Każdą prognozę wyliczamy z dostępnych wówczas danych i porównujemy z późniejszymi pomiarami. Potrzeba 12 porównań na każdy okres.','Mean absolute error. Each forecast uses only earlier data and is compared with later readings. Each horizon needs at least 12 comparisons.'))
  air.dataset.state=vent?.kind?'manual':vent?(vent.reason||'estimated'):'none'
  if(vent){
   line(air,vent.kind?t('Вручную','Ręcznie','Manual'):t('Последний спад CO₂','Ostatni spadek CO₂','Latest CO₂ decline'),date(vent.start)+' – '+date(vent.end))
   if(!vent.kind){
    line(air,t('Наибольший спад за ','Największy spadek w ','Largest drop over ')+vent.minutes+t(' мин',' min',' min'),fmt(vent.from)+' → '+fmt(vent.to)+' ppm')
   line(air,t('Снижение CO₂','Spadek CO₂','CO₂ drop'),'−'+fmt(vent.delta)+' ppm · −'+vent.percent+'%')
   if(vent.ach){
    line(air,t('Кратность воздухообмена','Krotność wymiany','Air changes per hour'),'≈ '+fmt(vent.ach)+' h⁻¹')
    make(air,'p',t('Модель предполагает равномерное перемешивание, постоянный приток, отсутствие источников CO₂ и фон 420 ppm.','Model zakłada pełne wymieszanie, stały dopływ, brak źródeł CO₂ i tło 420 ppm.','Assumes even mixing, constant airflow, no CO₂ sources and a 420 ppm background.'))
   }else{
    const why={
     occupied:t('Радар фиксировал присутствие.','Radar wykrył obecność.','The radar detected presence.'),
     presence:t('Недостаточно данных радара.','Brak pełnych danych z radaru.','Radar coverage is incomplete.'),
     background:t('CO₂ близок к принятому фону 420 ppm.','CO₂ jest blisko założonego tła 420 ppm.','CO₂ is close to the assumed 420 ppm background.'),
     fit:t('Снижение неравномерно.','Spadek jest nierównomierny.','The decline is uneven.')
    }
    make(air,'p',why[vent.reason]+' '+t('Кратность воздухообмена не рассчитана.','Nie obliczono krotności wymiany.','Air changes per hour could not be estimated.'))
   }
   }
   line(air,t('Эпизодов за сутки','Epizody w ciągu doby','Episodes in 24 h'),events.length)
  }else make(air,'p',t('В доступных данных нет устойчивого снижения.','W dostępnych danych brak trwałego spadku.','No sustained drop in the available data.'))
  make(air,'p',t('Ищем спад от 100 ppm и 10 % за 15 или 30 минут. Пересечения объединяем. Время спада не подтверждает открытие окна.','Szukamy spadku o 100 ppm i 10% w 15 lub 30 minut. Łączymy nakładające się okresy. Spadek nie potwierdza otwarcia okna.','Looking for a drop of at least 100 ppm and 10% over 15 or 30 minutes. Overlaps count once. A drop does not confirm an open window.'))
  airingEditor(air,make,t,date,editor,journal,events,Math.floor(end/60)*60,null,zone)
 }
 async function load(){
  const n=++serial,h=+range.value;end=0;json.disabled=csv.disabled=true;plot.replaceChildren();below.replaceChildren();status.textContent=t('Загрузка…','Ładowanie…','Loading…')
  try{
   const active=()=>n===serial&&root.isConnected
   mode=compare.value;equipment=device?.value||'';focus=null;selectedNight=''
   const count=mode==='day'?72:h
   const res=await source(count,active,night&&h===168&&mode!=='day')
   if(!active())return
   end=res.now;step=res.step;recent=co2Bins(res.recent||res.list,res.recentStep||300,end)
   lower=end-h*3600;upper=end;full=res.list;overlay=[];previousDay=[];runs=[]
   warning=res.warning?t('Архив может быть неполным. Проверьте память. ','Archiwum może być niepełne. Sprawdź pamięć. ','History may be incomplete. Check storage. '):''
   if(res.restored)warning+=t('Учтена прежняя история датчиков. ','Uwzględniono starsze dane czujników. ','Earlier sensor history included. ')
    cutover=res.first||0;stepArchive=res.legacy||0
   if(mode==='day'){
    lower=dayStart(end,zone)
    const prev=dayStart(lower-60,zone)
    previousDay=full.filter(p=>p[0]>=prev&&p[0]<lower)
    overlay=previousDay.map(p=>[nextDay(p[0],zone),...p.slice(1)]).filter(p=>Number.isFinite(p[0]))
   }else if(mode){
    try{overlay=(await options.other(mode,count,active)).list}catch{warning+=t('Нет данных комнаты. ','Brak danych pokoju. ','Room unavailable. ')}
   }
   if(equipment)try{runs=await options.runs(equipment,lower,upper)}catch{warning+=t('История техники недоступна. ','Brak historii urządzenia. ','Equipment history unavailable. ')}
   if(!active())return
   render()
  }catch{if(n===serial)status.textContent=t('История недоступна. Проверь время и источник данных.','Historia niedostępna. Sprawdź czas i źródło danych.','History unavailable. Check clock and data source.')}
 }
 range.onchange=()=>{left.value=right.value=compare.value='';load()};reload.onclick=load;pair.onchange=metric.onchange=()=>{if(end)render()};load()
 return syncAir
}
function options100(view,m){
 const h=view.h
 return {
  rooms:[...(view.rooms||[])].filter(([id])=>id!==m['Zeref UI language']),
  devices:Object.entries(h.states).filter(([id])=>/^(fan|humidifier|switch|climate)\./.test(id)).map(([id,e])=>[id,e.attributes.friendly_name||id]),
  other(id,hours,active){
   const c=document.createElement('zeref-air-view');c.registry=view.registry;c.cfg={language_entity:id};c.h=h
   if(!c.find())throw Error()
   return recorder98(h,c.map,hours,active)
  },
  async runs(id,l,r){
   const [history]=await h.callApi('GET','history/period/'+new Date(l*1000).toISOString()+'?minimal_response&no_attributes&filter_entity_id='+encodeURIComponent(id))
   if(!history?.length)throw Error()
   const out=[]
   for(let j=0;j<history.length;j++){
    const a=history[j],b=history[j+1]
    if(!['off','unavailable','unknown','idle'].includes(a.state))out.push([Math.max(l,Date.parse(a.last_changed)/1000),b?Date.parse(b.last_changed)/1000:r])
   }
   return out
  }
 }
}
// Recorder intervals are UTC seconds. Intersect the actual availability of all
// four sensors inside each bucket, including transitions to unknown/unavailable.
function union110(spans){
 const merged=[]
 for(const [l,r] of [...spans].sort((a,b)=>a[0]-b[0])){
  if(!(l<r))continue
  if(merged.length&&l<=merged.at(-1)[1])merged.at(-1)[1]=Math.max(r,merged.at(-1)[1])
  else merged.push([l,r])
 }
 return merged
}
function intersect110(left,right){
 const result=[]
 let i=0,j=0
 while(i<left.length&&j<right.length){
  const [a,b]=left[i],[c,d]=right[j]
  if(Math.max(a,c)<Math.min(b,d))result.push([Math.max(a,c),Math.min(b,d)])
  if(b<d)i++
  else j++
 }
 return result
}
function recorderRows110(ids,result,extra,step){
 const map=new Map(),valid=extra?.valid||{},channels=[0,1,3,4],known=[]
 let restored=false
 ids.forEach((id,j)=>{
  if(!id)return
  const current=result[id]||[]
  const earlier=extra?.previous?.[id]||[]
  let first=current.reduce((t,r)=>Number.isFinite(r.mean)?Math.min(t,r.start/1000):t,Infinity)
  const prior=[],spans=[...(valid[id]||[])]
  let precise=valid[id]!==undefined||!Number.isFinite(first)
  for(const old of earlier){
   const records=(result[old]||[]).filter(r=>r.start/1000<first&&Number.isFinite(r.mean))
   if(!records.length)continue
   restored=true
   // The old entity can still cover the start of the transition bucket.
   if(valid[old]===undefined)precise=false
   else spans.push(...intersect110(valid[old],[[-Infinity,first+step]]))
   for(const r of records){first=Math.min(first,r.start/1000);prior.push(r)}
  }
  if(channels.includes(j)&&precise)known.push(union110(spans))
  for(const r of [...prior,...current]){
   if(!Number.isFinite(r.mean)||!Number.isFinite(r.start))continue
   const t=Math.floor(r.start/1000)
   if(!map.has(t))map.set(t,[t,...Array(13).fill(null)])
   map.get(t)[j+1]=r.mean
  }
 })
 const list=[...map.values()].sort((a,b)=>a[0]-b[0])
 const common=known.length===4?known.reduce(intersect110):null
 const hits=union110(extra?.hits||[])
 const radar=extra?.radar
 if(step===300)for(const p of list){
  const bucket=[[p[0],p[0]+300]]
  if(common)p.available=intersect110(bucket,common)
  if(hits.length&&intersect110(bucket,hits).length)p.radarHit=true
  if(radar&&intersect110(bucket,radar).reduce((n,[a,b])=>n+b-a,0)<300)p.radarUnknown=true
 }
 return {list,restored}
}
async function recorder98(h,m,hours,active,week=false){
 const now=Math.floor(Date.now()/1000),ids=measures.map(n=>n===42?m["sensor/Zeref Occupancy ratio"]:m[rows[n][4]])
 let extra=null,restored=false
 if([0,1,3,4].every(j=>ids[j])){
  try{
   extra=await h.callWS({type:'zeref_comfort_air/sleep_sources',week,co2:ids[0],pm:ids[1],temp:ids[3],rh:ids[4]})
  }catch{} // Recorder or the optional station mapping may be unavailable.
  if(!active())throw Error()
 }
 const requested=[...new Set([...ids.filter(Boolean),...Object.values(extra?.previous||{}).flat()])]
 const read=async(big,count)=>{
  const result=await h.callWS({type:'recorder/statistics_during_period',statistic_ids:requested,period:count>720?'day':big?'hour':'5minute',types:['mean'],start_time:new Date((now-count*3600)*1000).toISOString(),end_time:new Date(now*1000).toISOString(),units:{temperature:'°C'}})
  const rows=recorderRows110(ids,result,extra,count>720?86400:big?3600:300)
  restored||=rows.restored
  return rows.list
 }
 // Keep Recorder gaps visible instead of filling half-hour bins from one sample.
 if(week)return {list:await read(false,194),now,step:300,restored}
 const recent=await read(false,24);if(!active())throw Error()
 if(hours===1&&h.callApi){
  try{
   const from=now-3600
   const response=await h.callApi('GET','history/period/'+new Date(from*1000).toISOString()+'?minimal_response&no_attributes&filter_entity_id='+encodeURIComponent(ids.filter(Boolean).join(',')))
   const buckets=new Map()
   for(const series of response){
    const j=ids.indexOf(series[0]?.entity_id)
    if(j<0)continue
    for(const entry of series){
     const dt=Date.parse(entry.last_changed)/1000,v=Number(entry.state)
     if(!Number.isFinite(dt)||!Number.isFinite(v)||dt<from||dt>now)continue
     const ts=Math.floor(dt/30)*30
     if(!buckets.has(ts))buckets.set(ts,[ts,...Array(13).fill(null)])
     buckets.get(ts)[j+1]=v
    }
   }
   if(buckets.size)return {now,recent,step:30,restored,list:[...buckets.values()].sort((a,b)=>a[0]-b[0])}
  }catch{}
 }
 const step=hours<=24?300:hours<=168?1800:hours<=720?3600:86400
 if(hours<=24)return {list:recent,now,recent,step,restored}
 const bins=new Map()
 for(const p of await read(hours>168,hours)){
  const ts=Math.floor(p[0]/step)*step
  if(!bins.has(ts))bins.set(ts,Array.from({length:13},()=>[]))
  p.slice(1).forEach((v,j)=>{if(Number.isFinite(v))bins.get(ts)[j].push(v)})
 }
 const list=[...bins].map(([ts,cols])=>[ts,...cols.map(c=>c.length?c.reduce((x,y)=>x+y)/c.length:null)])
 return {list,now,recent,step,restored}
}
async function climate98(view,root,make,t,m,zone){
 const h=view.h,dev=view.registry.find(r=>r.entity_id===m['Zeref UI language'])?.device_id
 const note=make(root,'div','','hint')
 if(!h.user?.is_admin){note.textContent=t('Требуются права администратора','Wymagany administrator','Administrator access required');return}
 const request=rules=>h.callWS({type:'zeref_comfort_air/control',device:dev,...(rules?{rules}:{})})
 const fail=t('Проверь сущности, права, пороги и повторное использование оборудования.','Sprawdź encje, uprawnienia, progi i powtarzające się urządzenia.','Check entities, permissions, thresholds and duplicate equipment.')
 try{
  const {rules,status,journal=[],paused=false}=await request()
  const grid=make(root,'div','','grid98'),readers={}
  const msg={paused:t('Пауза','Pauza','Paused'),resumed:t('Возобновлено','Wznowiono','Resumed'),waiting:t('Ожидание','Oczekiwanie','Waiting'),stable:t('Без изменений','Bez zmian','Stable'),missing:t('Нет свежих данных','Brak aktualnych danych','Data unavailable'),changed:t('Изменена привязка','Zmieniono powiązanie','Binding changed'),error:t('Ошибка','Błąd','Error'),on:t('Включено','Włączono','On'),off:t('Выключено','Wyłączono','Off')}
  let hold=paused
  const pause=make(root,'button','','save98')
  const sync=()=>pause.textContent=hold?t('Возобновить управление','Wznów sterowanie','Resume control'):t('Ручное управление на 1 ч','Sterowanie ręczne na 1 godz.','Manual control for 1 h')
  pause.onclick=async()=>{try{const r=await h.callWS({type:'zeref_comfort_air/control',device:dev,pause:!hold});hold=r.paused;sync()}catch{note.textContent=fail}}
  sync();root.insertBefore(pause,grid)
  const log=make(root,'ha-card','','ac98')
  make(log,'h3',t('Журнал решений','Dziennik decyzji','Decision log'))
  for(const [ts,id,code] of journal)make(log,'p',new Date(ts*1000).toLocaleString(undefined,{timeZone:zone})+' · '+id+' · '+(msg[code]||code))
  if(!journal.length)make(log,'p',t('Пока нет событий','Brak zdarzeń','No events yet'))
  for(const [key,title,n,domains,normal,quiet,unit] of [
   ['purify',t('Очиститель','Oczyszczacz','Purifier'),4,['fan','switch'],[15,20,5],[20,30,10],'PM2.5'],
   ['vent',t('Вентиляция','Wentylacja','Ventilation'),3,['fan','switch'],[800,1000,5],[850,1100,10],'CO₂ ppm'],
   ['humid',t('Увлажнитель','Nawilżacz','Humidifier'),11,['humidifier','switch'],[40,45,5],[38,43,10],'%'],
   ['dry',t('Осушитель','Osuszacz','Dehumidifier'),11,['humidifier','switch'],[55,60,10],[57,63,15],'%'],
   ['light',t('Свет при присутствии','Światło przy obecności','Presence light'),13,['light','switch'],[10,40,1],[5,30,2],'lx']]){
   const box=make(grid,'ha-card','','ac98'),r=rules[key]
   make(box,'h3',title+' · '+unit)
   const select=make(box,'select');select.ariaLabel=title
   make(select,'option',t('Отключено','Wyłączone','Disabled')).value=''
   for(const id of Object.keys(h.states).sort()){
    if(!domains.includes(id.split('.')[0])||view.registry.find(x=>x.entity_id===id)?.device_id===dev)continue
    make(select,'option',(h.states[id].attributes.friendly_name||id)+' · '+id).value=id
   }
   if(r&&!Array.from(select.options).some(o=>o.value===r.target))make(select,'option',r.target).value=r.target
   select.value=r?.target||''
   const profile=make(box,'select');profile.ariaLabel=t('Профиль','Profil','Profile')
   ;[t('Дом','Dom','Home'),t('Тихий','Cichy','Quiet'),t('Свой','Własny','Custom'),t('Дом + тихий 22–07','Dom + cichy 22–07','Home + quiet 22–07')].forEach((v,j)=>make(profile,'option',v).value=['home','quiet','custom','night'][j])
   profile.value=r?.profile||'home'
   const rise=['purify','vent','dry'].includes(key)
   const low=t('Нижний','Dolny','Low'),high=t('Верхний','Górny','High')
   const nums=[low+' · '+(rise?msg.off:msg.on),high+' · '+(rise?msg.on:msg.off),t('Мин. пауза, мин','Min. przerwa, min','Min. interval, min')].map((x,j)=>{
    const row=make(box,'label','','sysItem');make(row,'span',x);const el=make(row,'input');el.type='number';el.step='any';el.value=r?.[['low','high','delay'][j]]??normal[j];el.oninput=()=>profile.value='custom';return el
   })
   profile.onchange=()=>{if(profile.value!=='custom')nums.forEach((x,j)=>x.value=(profile.value==='quiet'?quiet:normal)[j])}
   make(box,'p',msg[status[key]]||msg.off)
   readers[key]=()=>{if(!select.value)return null
    const [low,high,delay]=nums.map(x=>x.valueAsNumber)
    if(!m[rows[n][4]]||!Number.isFinite(low+high+delay)||low>=high||delay<1||delay>60)throw Error()
    return {source:m[rows[n][4]],target:select.value,low,high,delay,profile:profile.value,...(key==='light'?{presence:m[rows[42][4]]}:{})}
   }
  }
  const save=make(root,'button',t('Сохранить правила','Zapisz reguły','Save rules'),'save98')
  const result=make(root,'p','','hint');root.append(log)
  save.onclick=async()=>{
   try{
    const next=Object.fromEntries(Object.entries(readers).map(([k,f])=>[k,f()]).filter(x=>x[1]))
    if(!confirm(t('HA будет управлять выбранными устройствами каждые 30 с. Отключение правила оставляет текущее состояние.','HA sprawdza reguły co 30 s. Usunięcie reguły zachowuje stan urządzenia.','HA checks rules every 30 s. Removing a rule leaves its current output unchanged.')+'\n'+Object.values(next).map(x=>x.target).join('\n')))return
    save.disabled=true;await request(next);result.textContent=t('Сохранено','Zapisano','Saved')
   }catch{result.textContent=fail}finally{save.disabled=false}
  }
 }catch{note.textContent=fail}
}
function home98(view,root,make,t){
 const overview=make(root,'div','','summary99'),list=make(root,'div','','grid98 roomList99'),warnings=make(root,'div','','hint')
 const rooms=[],admin=!!view.h.user?.is_admin
 const fmt=v=>Number.isFinite(v)?v.toLocaleString(['ru-RU','pl-PL','en-GB'][languages.indexOf(view.h.states[view.cfg.language_entity]?.state)]||'en-GB',{maximumFractionDigits:1}):'—'
 for(const [id,name] of view.rooms||[]){
  const c=document.createElement('zeref-air-view');c.registry=view.registry;c.cfg={language_entity:id};c.h=view.h
  if(!c.find())continue
  const box=make(list,'ha-card','','ac98 room99'),label=make(box,'label','','head99'),check=make(label,'input')
  check.type='checkbox';check.hidden=!admin
  make(label,'strong',name)
  const badge=make(label,'small'),grid=make(box,'div','','metrics99')
  const fields=[0,3,4,10,11].map((n,j)=>{
   const item=make(grid,'div');make(item,'small',[t('Индекс качества воздуха','Wskaźnik jakości powietrza','Air quality index'),'CO₂','PM2.5',t('Температура','Temperatura','Temperature'),t('Влажность','Wilgotność','Humidity')][j])
   return [c.map[rows[n][4]],make(item,'strong')]
  })
  const meter=make(grid.firstChild,'meter');meter.max=100;meter.ariaLabel='Zeref'
  const alert=make(box,'p'),foot=make(box,'div','','foot99'),fw=make(foot,'small'),link=make(foot,'button',t('Открыть','Otwórz','Open'));link.onclick=()=>view.chooseRoom(id)
  const dev=view.registry.find(x=>x.entity_id===id)?.device_id
  rooms.push({check,name,fields,fw,alert,dev,m:c.map,meter,badge,id})
 }
 if(!rooms.length){overview.textContent=t('Нет устройств','Brak urządzeń','No devices');return}
 const single=rooms.length===1
 if(single){rooms[0].check.hidden=true;rooms[0].check.checked=true;overview.hidden=true;overview.style.display='none'}
 const paint=()=>{
  const flags=[],scores=[];let online=0
  for(const {fields,m,fw,name,meter,badge,id} of rooms){
   const connected=languages.includes(view.h.states[id]?.state)
   badge.textContent=connected?t('● На связи','● Połączono','● Online'):t('○ Нет связи','○ Offline','○ Offline')
   if(connected)online++
   fields.forEach(([key,el],j)=>{
    const x=view.h.states[key],v=connected&&x?.state?Number(x.state):NaN
    el.textContent=Number.isFinite(v)?fmt(v)+' '+(j===0?'/ 100':x.attributes.unit_of_measurement||['','ppm','µg/m³','°C','%'][j]):'—'
    if(j===0){meter.hidden=!Number.isFinite(v);if(!meter.hidden){meter.value=v;scores.push([name,v])}}
    if((j===1&&v>=1000)||(j===2&&v>=20))flags.push(name+' · '+['','CO₂','PM2.5'][j]+' '+el.textContent)
   })
   const u=view.h.states[m['update/Zeref Firmware']]
   fw.textContent=t('Прошивка','Firmware','Firmware')+' · '+(u?.attributes.installed_version||'—')+(u?.state==='on'?' → '+u.attributes.latest_version:'')
  }
  if(!single){
   scores.sort((a,b)=>a[1]-b[1])
   overview.replaceChildren();make(overview,'span',t('На связи','Dostępne','Online')+' '+online+' / '+rooms.length)
   if(scores.length)make(overview,'span',t('Средний индекс','Średnia','Mean index')+' · '+fmt(scores.reduce((sum,r)=>sum+r[1],0)/scores.length)+' / 100')
   if(scores.length>1&&scores[0][1]!==scores.at(-1)[1])make(overview,'span',t('Минимум','Minimum','Lowest')+' · '+scores[0][0]+' · '+fmt(scores[0][1]))
  }
  warnings.hidden=!flags.length;warnings.textContent=flags.join('   •   ')
 }
 view.updates.push(paint);paint()
 if(!admin)return
 const tools=make(root,'details','','tools99'),heading=make(tools,'summary'),controls=make(tools,'div','','bar98'),state=make(root,'div','','hint')
 const actions=[]
 const selection=()=>{
  const count=rooms.filter(r=>r.check.checked).length
  heading.textContent=single?t('Управление устройством','Sterowanie urządzeniem','Device controls'):t('Групповые действия','Akcje grupowe','Group actions')+' · '+count+' / '+rooms.length
  for(const b of actions)b.disabled=!count
 }
 for(const r of rooms)r.check.onchange=selection
 selection()
 make(tools,'p',t('Во время OTA оставь вкладку открытой.','Podczas OTA nie zamykaj karty.','Keep the tab open during OTA.'),'hint')
 const saveAlerts=make(controls,'button',t('Настроить уведомления','Ustaw powiadomienia','Set notifications'))
 const alerts=async changes=>{
  try{
   const ids=await view.h.callWS({type:'zeref_comfort_air/alerts',...changes})
   if(single)saveAlerts.textContent=ids.includes(rooms[0].dev)?t('Отключить уведомления','Wyłącz powiadomienia','Disable notifications'):t('Включить уведомления','Włącz powiadomienia','Enable notifications')
   for(const r of rooms)r.alert.textContent=ids.includes(r.dev)?t('Уведомления включены','Powiadomienia włączone','Notifications on'):''
  }catch{state.textContent=t('Ошибка уведомлений','Błąd powiadomień','Notification error')}
 }
 alerts({})
 saveAlerts.onclick=()=>{
  const selected=rooms.filter(x=>x.check.checked)
  if(single&&rooms[0].alert.textContent)selected.length=0
  if(confirm(t('Заменить список для всех пользователей HA? Через 5 мин при CO₂ ≥ 1000, PM2.5 ≥ 20 или потере данных. Пустой выбор отключает уведомления.','Zastąpić listę dla całego HA? Po 5 min przy CO₂ ≥ 1000, PM2.5 ≥ 20 lub braku danych. Pusta lista wyłącza powiadomienia.','Replace the HA-wide list? After 5 min of CO₂ ≥ 1000, PM2.5 ≥ 20 or missing data. Empty selection disables alerts.')+'\n'+selected.map(x=>x.name).join('\n')))
   alerts({rooms:Object.fromEntries(selected.map(r=>[r.dev,{name:r.name,sources:r.fields.slice(1,3).map(x=>x[0])}]))})
 }
 let running=false,cancel=false
 const stop=make(controls,'button',t('Остановить очередь','Zatrzymaj kolejkę','Stop queue'));stop.hidden=true;stop.onclick=()=>cancel=true
 for(const [title,op] of [[t('Ночь вкл.','Włącz noc','Night on'),'night_on'],[t('Ночь выкл.','Wyłącz noc','Night off'),'night_off'],[t('Включить кольца','Włącz pierścienie','Rings on'),'turn_on'],[t('Выключить кольца','Wyłącz pierścienie','Rings off'),'turn_off'],[t('Проверить OTA','Sprawdź OTA','Check OTA'),'press'],[t('Обновить по очереди','Aktualizuj kolejno','Update in sequence'),'install']]){
  const action=make(controls,'button',title);action.disabled=!rooms.some(r=>r.check.checked);actions.push(action);action.onclick=async()=>{
   const selected=rooms.filter(x=>x.check.checked)
   if(running||!selected.length||!confirm(title+'?\n'+selected.map(x=>x.name).join('\n')))return
   running=true;cancel=false;stop.hidden=false;actions.forEach(b=>b.disabled=true);rooms.forEach(r=>r.check.disabled=true);saveAlerts.disabled=true
   try{
    for(const {m,name} of selected){
     if(cancel||!root.isConnected)throw Error()
     const id=m[op==='install'?'update/Zeref Firmware':op==='press'?'button/Zeref Check firmware':rows[op.startsWith('night')?35:28][4]]
     const h=view.h,s=h.states[id];state.textContent=name+' · '+title
     if(!id||!s||s.state==='unavailable')throw Error()
     const version=s.attributes.latest_version
     if(op==='install'&&(s.state!=='on'||!version||s.attributes.in_progress||h.states[m['switch/Zeref Auto install']]?.state!=='off'))throw Error()
     await h.callService(id.split('.')[0],op.replace('night_','turn_'),{entity_id:id})
     if(op==='install'){
      let done=false
      for(let j=0;j<180;j++){
       await new Promise(resolve=>setTimeout(resolve,5000))
       if(cancel||!root.isConnected)throw Error()
       const u=view.h.states[id],boot=view.h.states[m['sensor/Zeref Service boot']]
       if(u?.attributes.installed_version===version&&boot?.state==='passed'&&j>=32&&view.h.states[m['sensor/Zeref Service health']]?.state==='0'){done=true;break}
      }
      if(!done)throw Error()
     }
    }
    state.textContent=t('Готово','Gotowe','Done')
   }catch{state.textContent=t('Очередь остановлена. Проверь устройство','Kolejka zatrzymana. Sprawdź urządzenie','Queue stopped. Check device')+' · '+state.textContent}
   finally{running=false;stop.hidden=true;rooms.forEach(r=>r.check.disabled=false);saveAlerts.disabled=false;selection()}
  }
 }
}

groups.splice(9,0,['Система','System','System'])
groups[14]=['Тест нагрева','Test nagrzewania','Thermal Test']
hints[9]=['Обновления, расписание и сведения об устройстве','Aktualizacje, harmonogram i urządzenie','Updates, schedule and device information']
const icons='gauge air-filter chart-line molecule-co2 blur blur-linear blur-radial blur-off flask-outline molecule thermometer water-percent home-thermometer brightness-6 weather-sunny text-box-outline'.split(' ')
const groupIcons='air-filter chart-line lightbulb led-strip-variant weather-night motion-sensor radar cog-outline signal'.split(' ')
const css=`:host{display:block;color:var(--primary-text-color);font-family:var(--ha-font-family-body,var(--primary-font-family,inherit));font-size:var(--ha-font-size-m,14px);line-height:1.45;--accent:var(--primary-color,#03a9f4);--muted:var(--secondary-text-color,#777);--line:var(--divider-color,#ddd);--surface:var(--ha-card-background,var(--card-background-color,#fff))}
*{box-sizing:border-box}
.brief{margin-top:12px;padding:14px 18px}
.headline,.bands{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.headline button{padding:0;min-height:30px;font-size:18px;font-weight:500;text-align:left}
.grade,.here{background:color-mix(in srgb,var(--accent) 12%,transparent);color:var(--primary-text-color);border-radius:14px;padding:3px 10px;font-weight:500}
.explain{color:var(--muted);margin:3px 0 12px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.facts[hidden]{display:none}.facts>div{overflow-wrap:anywhere}
.facts>div+div{border-left:1px solid var(--line);padding-left:16px}
.brief details{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}
.brief summary{color:var(--accent);cursor:pointer;width:fit-content;font-weight:500}
.brief details div{margin-top:8px}.bands span{padding:4px 8px;font-size:13px}
@media(max-width:650px){.facts{grid-template-columns:1fr;gap:6px}.facts>div+div{border:0;padding:0}.facts>div{display:flex;justify-content:space-between;align-items:center;gap:8px}.facts>div div{text-align:right}.facts small{flex:0 0 37%}.brief{padding:12px}.headline button{font-size:16px}}

main{max-width:1160px;margin:auto;padding:0 20px 32px}
header,.row,nav,.top,.tile,label,.columns{display:flex;align-items:center;gap:12px}
header{margin:8px 0 16px}h2,h3{font-weight:var(--ha-font-weight-medium,500);margin:0}h2{font-size:22px;flex:1}h3{font-size:18px;padding:17px 18px 10px}
header svg{width:53px;height:48px;fill:currentColor}
button,input,select{font:inherit;background:transparent;color:inherit;border:0;cursor:pointer;min-height:42px;padding:0 12px;border-radius:var(--ha-border-radius-md,10px)}
button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
button:disabled,select:disabled,input:disabled{opacity:.55;cursor:default}
input,select{background:var(--input-fill-color,var(--secondary-background-color,#eee));max-width:100%;border-radius:8px}
input[type=number]{width:100px}label{max-width:100%;gap:5px}
button:hover:not(:disabled){background:color-mix(in srgb,var(--accent) 8%,transparent)}
.top,.columns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:stretch}
ha-card{display:block;background:var(--surface);border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--line));border-radius:var(--ha-card-border-radius,16px);box-shadow:var(--ha-card-box-shadow,none);min-width:0}
.tile{text-align:left;width:100%;height:100%;padding:14px;border-radius:inherit;gap:11px}
.tile ha-icon{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,currentColor 12%,transparent);color:var(--accent)}
.tile span{overflow-wrap:anywhere}small,.hint{font-size:var(--ha-font-size-s,13px);color:var(--muted)}
strong{display:block;font-size:19px;font-weight:var(--ha-font-weight-medium,500);font-variant-numeric:tabular-nums}
nav{margin:14px 0 10px;overflow-x:auto;gap:2px;border-bottom:1px solid var(--line);scrollbar-width:thin}
nav button{white-space:nowrap;flex:1;color:var(--muted);font-weight:500;min-height:48px;border-radius:6px 6px 0 0;padding:0 10px;border-bottom:3px solid transparent}
nav .active{color:var(--accent);border-color:currentColor}
.hint{margin:12px 3px 16px}footer{text-align:center}
.columns{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
.row{margin:0 16px;min-height:51px;gap:10px;padding:5px 0;overflow-wrap:anywhere;flex-wrap:wrap}
.row+.row{border-top:1px solid var(--line)}
.row ha-icon{color:var(--state-icon-color,var(--muted));--mdc-icon-size:21px}
.row span{flex:1 1 112px}
.row button{color:var(--accent);font-weight:500;margin-left:auto}
.row .value{color:inherit;font-weight:400;text-align:right;font-variant-numeric:tabular-nums;max-width:58%;padding:4px 0 4px 4px}
.row .bad,.bad{color:var(--error-color,#db4437)}
.row .switch{width:48px;position:relative;padding:0}
.switch:before,.switch:after{content:'';position:absolute;top:50%;transform:translateY(-50%);border-radius:16px;transition:left .16s}
.switch:before{width:36px;height:16px;background:var(--muted);opacity:.45;left:6px}
.switch:after{width:20px;height:20px;left:4px;background:var(--surface);box-shadow:0 1px 4px #0005}
.switch.active:before,.switch.active:after{background:var(--accent)}.switch.active:after{left:24px}
@media(max-width:930px){.top{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.columns{grid-template-columns:1fr}main{padding:0 10px 24px}header{gap:9px}header svg{width:41px}h2{font-size:18px}header select{max-width:34%;padding:0 4px}.tile{padding:10px;gap:7px}.tile ha-icon{width:32px;height:32px;--mdc-icon-size:20px}.top{gap:8px}strong{font-size:16px}.row{margin:0 12px}.row .value{max-width:100%;flex-shrink:1}.row select{margin-left:auto}nav{scrollbar-width:none}}
.ota{background:var(--surface);border:1px solid var(--line);border-radius:16px;margin-top:12px;padding:12px 16px}
.ota .dates{display:flex;gap:8px 24px;flex-wrap:wrap;margin:12px 0;color:var(--secondary-text-color);font-size:13px}
.ota label{display:flex;gap:10px;align-items:center;margin:10px 0;cursor:pointer}
.ota input[type=checkbox]{width:19px;height:19px;accent-color:var(--primary-color)}
.ota .notes{white-space:pre-line;overflow-wrap:anywhere;line-height:1.55;border-left:3px solid var(--primary-color);padding:4px 12px;margin:12px 0}
.ota a{color:var(--primary-color)}
.ota progress{width:100%;accent-color:var(--primary-color)}
.mode130{display:block;box-sizing:border-box;min-width:0;margin:0 0 14px;padding:16px;overflow-wrap:anywhere}
.mode130 h3{padding:0;margin:0}
.mode130 p{margin:8px 0;line-height:1.45}
.mode130 small{display:block;margin-top:8px;color:var(--secondary-text-color,var(--muted))}
.zone130 label{display:block;max-width:100%;margin-bottom:10px}
.zone130 select{display:block;width:100%;max-width:26rem;margin-top:6px;padding:9px;font:inherit;box-sizing:border-box}
.zone130 .modeActions button:disabled{opacity:.55}
.modeActions{display:flex;flex-wrap:wrap;gap:8px}
.modeActions button{font:inherit;border:1px solid var(--accent);border-radius:12px;padding:10px 14px;max-width:100%;background:transparent;color:var(--accent);cursor:pointer}
.modeActions button[aria-pressed=true]{background:var(--accent);color:var(--surface,#fff);opacity:1;cursor:default}
.mode130[hidden],.setup130 [hidden]{display:none!important}
.setupHead,.setupTrack{display:flex;align-items:center;justify-content:space-between;gap:6px}
.setupHead strong{color:var(--accent);font-variant-numeric:tabular-nums}
.setupTrack{margin:12px 0 16px}
.setupTrack span{height:4px;flex:1;background:var(--divider-color,#d7e1e4);border-radius:4px}
.setupTrack span.done,.modeActions button.primary130{background:var(--accent);color:var(--surface,#fff)}
.setupFields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:12px}
.setupFields label,.roomName130 label{display:block;min-width:0}
.setupFields select,.mode130 input{margin:6px 0 0;padding:9px;display:block;box-sizing:border-box;font:inherit;width:100%;max-width:100%;min-height:42px}
.roomName130 input{max-width:26rem;margin-bottom:12px}
.setupActions{justify-content:flex-end;margin-top:16px}
.setupReview{border-left:3px solid var(--accent);padding:4px 10px;line-height:1.55}
.setup130 .bad,.roomName130 .bad{margin-top:8px}
.mode130 button:disabled{cursor:default}
main:has(>.setup130.full){width:100%;padding:0 20px;max-width:none;min-height:100vh;min-height:100dvh;background:#edf5f5;color:#163440}
main:has(>.setup130.full)>:not(.setup130){display:none!important}
.setup130.full{--accent:#006f75;--surface:#fff;--muted:#496675;--secondary-text-color:#496675;--primary-text-color:#163440;--card-background-color:#fff;--divider-color:#e0eded;--error-color:#a03928;box-shadow:none;background:none;border:0;border-radius:0;color:#163440;width:min(100%,450px);margin:0 auto;padding:clamp(20px,5vh,52px) 0;font:16px/1.45 "Segoe UI",system-ui,sans-serif}
.setupBrand{display:flex;align-items:center;font-size:21px;letter-spacing:-.7px;gap:12px;margin:0 0 24px}
.setupBrand b{font-weight:650}.setupBrand svg{width:50px;height:44px;fill:currentColor}
.setupBrand button{margin-left:auto;background:#fff;border:1px solid #c8dadd;border-radius:13px;font-size:24px;color:#24545b;min-width:42px;padding:0;min-height:42px}
.setup130.full .setupContent{border:1px solid #d5e5e6;border-radius:24px;padding:clamp(17px,5vw,28px);background:white;box-shadow:0 12px 42px #154a4b09}
.setup130.full .setupHead h3,.setup130.full .setupHead strong{font:650 13px/1.45 "Segoe UI",system-ui,sans-serif;color:var(--accent);letter-spacing:.7px;margin:0;padding:0}
.setup130.full h2{color:#163440;font-size:clamp(24px,6.6vw,29px);font-weight:650;letter-spacing:-.7px;line-height:1.16;margin:20px 0}
.setup130.full .setupFields{grid-template-columns:1fr;gap:16px}
.setup130.full label{font-size:14px;font-weight:600}
.setup130.full :is(input,select){border-radius:13px;color:#163440;background:#fff;border:1px solid #c8dadd;font-size:16px;font-weight:400;padding:10px 12px;min-height:48px}
.setup130.full p{color:#496675;font-size:15px;margin-top:16px}
.setup130.full small{font-size:14px;color:#496675}
.setup130.full .setupReview,.haOffer{border:0;background:#edf7f6;color:#19505b;padding:12px;border-radius:14px;font-size:15px;margin:14px 0}
.setup130.full .setupActions{margin-top:22px;display:grid;grid-template-columns:auto 1fr}
.setup130.full .setupActions [hidden]+button{grid-column:1/-1}
.setup130.full .modeActions button{font-weight:600;font-size:15px;min-height:48px}
.setup130.full .modeActions button.primary130{min-height:52px}
.setup130.full .quickSetup{grid-column:1/-1;border-color:transparent;padding:8px 4px;line-height:1.3}
.setup130.full .modeActions button:disabled{opacity:.6}
.setup130.full .setupHead strong{white-space:nowrap}
.setup130.full .setupFields button{flex:1 1 124px;padding:10px 6px}
.setup130.full .setupFields button[aria-pressed=true]{background:#e9f8f6;border:2px solid #00858a;color:#00646b}
.setup130.full :focus-visible{outline:3px solid #33949a;outline-offset:2px}
.launchSetup{display:block;color:var(--accent);font:inherit;font-weight:600;padding:10px 16px;background:none;border:1px solid var(--accent);border-radius:13px;margin:0 0 16px}
.haOffer a{color:#00666c;font-weight:600;display:inline-block;margin:8px 0 0}
.haOffer p{font-size:14px;margin:6px 0}

header h2,header>div{min-width:0}
header .roomCaption{display:block;font-size:13px;font-weight:400;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:clamp(74px,30vw,340px)}
.mode130 .bad:empty{display:none}
.thermal101{padding:16px;overflow-wrap:anywhere;min-width:0}
.thermal101[hidden],.thermal101 [hidden],.thermal101 .hint:empty{display:none!important}
.thermal101 .bar98{margin:12px 0}.thermal101 .bar98 select{min-width:0;max-width:100%}
.thermalActions{margin:8px 0}.thermal101 .thermalStop{padding:10px 18px;border-radius:12px;background:#b91c1c;color:white}
.thermal101 .sysItem{margin:0;flex-wrap:wrap}
.thermal101 .headline{font-weight:600;line-height:1.5;color:var(--accent)}
.thermal101 .facts strong{display:block;font-variant-numeric:tabular-nums}
.thermal101 canvas{max-width:680px}
.thermal101 h3{padding:0 0 12px}
.ota [hidden]{display:none!important}
.maintenance{margin-top:14px;overflow-wrap:anywhere;line-height:1.45}
.maintenance input[hidden],.maintenance p:empty,.maintenance [hidden]{display:none}
.maintenance p,.svcEmpty{margin:12px 16px 16px;color:var(--muted);font-size:13px}
.svcActions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,max(174px,45%)),1fr));gap:8px;margin:12px 16px}
.svcActions button{background:var(--secondary-background-color,#f3f5f6);border:1px solid var(--line);border-radius:12px;min-height:44px;height:auto;white-space:normal;line-height:1.35;padding:9px 10px;overflow-wrap:anywhere;font-weight:500}
.svcActions button:hover:not(:disabled){background:color-mix(in srgb,var(--accent) 12%,transparent)}
.svcReset{margin:0 16px;padding:10px 0;border-top:1px solid var(--line);display:flex;justify-content:flex-end}
.svcReset:empty{display:none}.svcReset button{color:var(--error-color,#c62828);font-weight:500}
.svcEvents{margin-top:14px}.svcEvents .sysItem:last-child{padding-bottom:16px}
.maintenance .sysItem strong{max-width:60%}
.ac98{display:block;min-width:0;padding:14px 0;margin:0 0 14px;overflow-wrap:anywhere}
.ac98 p,.ac98 .hint{color:var(--muted);margin:10px 16px}.ac98 select{display:block;width:calc(100% - 32px);max-width:100%;margin:8px 16px;min-width:0}
.filters100{margin:8px 16px 14px}.filters100 summary{cursor:pointer;color:var(--accent);font-weight:500;padding:8px 0}
.filters100 .bar98{margin:8px 0}.filters100 label{flex:1 1 165px;min-width:0;font-size:13px;overflow:hidden}
.filters100 input,.filters100 select{display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:6px 0;padding:9px;font:inherit;color:inherit;background:var(--secondary-background-color,#efefef);border:0;border-radius:9px}
.ac98 .bar98 select{min-width:0;max-width:100%}
.chart100{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px;margin:0 12px}
.chart100 canvas{width:100%;height:210px;touch-action:none;min-width:0}
.chart100>div{display:flex;flex-direction:column;justify-content:space-between;font-size:11px;text-align:right;padding:2px 0 32px}
.chart100>div:last-child{color:#c57117}
.times100{display:flex;justify-content:space-between;gap:4px;margin:0 16px 12px;font-size:11px}
.times100 span:nth-child(2){text-align:center}.times100 span:last-child{text-align:right}
@media(max-width:550px){.times100 span:nth-child(2){display:none}}
.bar98{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 16px 12px}.bar98 select{flex:1 1 124px;width:auto;margin:0}
.ac98 button,.bar98 button,.save98{border-radius:12px;padding:8px 14px;min-height:42px;background:var(--secondary-background-color,#eef3f6);color:var(--accent);white-space:normal}
.ac98>button{margin:8px 16px}.grid98{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0 14px}
.ac98 .sysItem{min-width:0;white-space:normal}.ac98 input[type=number]{width:90px;max-width:48%}
.ac98 canvas{display:block;cursor:crosshair;touch-action:pan-y}.ac98 [hidden],.bar98 [hidden]{display:none}
nav.nav99{display:block;container-type:inline-size;overflow:visible;border:0;margin:16px 0 12px}
.nav99 .main99,.nav99 .sub99{display:flex;flex-wrap:wrap;gap:6px;min-width:0}
.nav99 .main99{border-bottom:1px solid var(--line)}
.nav99 button{white-space:normal;overflow-wrap:anywhere;line-height:1.35;min-height:44px;padding:8px 10px}
.nav99 .sub99{padding-top:10px}
.nav99 .sub99 button{flex:0 1 auto;border:0;border-radius:20px;min-height:38px;padding:7px 16px}
.nav99 .sub99 button.active{background:color-mix(in srgb,var(--accent) 12%,transparent)}
.nav99 select{display:none;width:100%;max-width:100%;min-height:46px;color:var(--primary-text-color);font-weight:500}
@container(max-width:640px){.nav99 .main99,.nav99 .sub99{display:none}.nav99 select{display:block}}
.grid98{gap:14px;align-items:start;margin:14px 0}
.grid98>ha-card{margin:0;min-width:0;overflow-wrap:anywhere}
.grid98>ha-card>p,.ac98>p,.ac98 .hint{margin:10px 16px 14px;line-height:1.55;color:var(--muted)}
.grid98>ha-card>p:empty,.ac98>p:empty{display:none}
.grid98 .sysItem,.ac98 .sysItem{gap:10px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);align-items:center}
.grid98 .sysItem strong,.ac98 .sysItem strong{white-space:normal;overflow-wrap:anywhere;justify-self:end}
.grid98 .sysItem span{overflow-wrap:anywhere}
.grid98 .intro99{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:6px 16px;padding:14px 16px}
.grid98 .intro99 h3,.grid98 .intro99 p,.grid98 .intro99 button{margin:0;padding:0}
.grid98 .intro99 p{flex:1 1 270px}
.grid98 .intro99 button{padding:9px 14px}
.ac98 .bar98{row-gap:10px}
.sleep110,.sleepNight{font-family:var(--primary-font-family,system-ui,sans-serif)}
.sleep110 .sleepSummary{display:flex;align-items:center;gap:12px;margin:12px 16px;color:var(--muted);flex-wrap:wrap}
.sleep110 .sleepSummary strong{font-size:24px;color:var(--accent);font-variant-numeric:tabular-nums}
.sleep110 .sleepStrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin:14px 10px}
.sleep110 .sleepStrip button{display:flex;align-items:center;flex-direction:column;gap:4px;padding:8px 0;margin:0;min-width:0;font:inherit;font-size:12px;color:inherit;background:transparent;cursor:pointer}
.sleep110 .sleepStrip button[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 12%,transparent);box-shadow:inset 0 0 0 1px var(--accent)}
.sleep110 .sleepTrack{height:68px;width:50%;max-width:22px;border-radius:6px;overflow:hidden;background:var(--line);display:flex;align-items:flex-end}
.sleep110 .sleepTrack span{display:block;width:100%;border-radius:5px;background:var(--accent)}
.sleep110 .sleepTrack.missing{background:repeating-linear-gradient(135deg,var(--line) 0 3px,transparent 3px 6px)}
.sleep110 details{margin:12px 16px;color:var(--muted);line-height:1.55}
.sleep110 details p{margin:8px 0}
.sleep110 summary{cursor:pointer;color:var(--accent)}
.sleep110>button{margin:6px 0 0 12px}
.sleepNight{font-variant-numeric:tabular-nums}
.grid98>ha-card.ac98>small{display:block;margin:4px 16px 10px;line-height:1.45}
.review110{margin:12px 16px;line-height:1.55}
.review110 summary{cursor:pointer;color:var(--accent)}
.review110 p{margin:8px 0}
.grid98:has(.sleepStrip){container-type:inline-size}
@container (min-width:990px){
 .grid98 .sleep110{display:grid;grid-column:1/-1;grid-template-columns:max-content minmax(0,1fr) minmax(0,1.35fr);align-items:center}
 .grid98 .sleep110>h3,.sleep110>p,.sleep110>.sleepSummary,.sleep110>details{grid-column:1/3;margin:6px 16px}
 .sleep110>.sleepStrip{grid-column:3;grid-row:1/6;margin:0 16px;gap:8px}
 .sleep110>button{justify-self:start}
}
.morning110{margin:12px 16px 16px;border-inline-start:3px solid var(--accent);border-radius:0 12px 12px 0;background:color-mix(in srgb,var(--accent) 8%,transparent);padding:12px 14px;line-height:1.45}
.morning110 h4{font-size:15px;margin:0 0 8px}
.morning110 p{margin:4px 0}
.morning110 small{color:var(--muted);font-size:13px}
.morning110 div+div{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.airLog{margin:12px 16px;min-width:0;line-height:1.45;overflow-wrap:anywhere}
.airLog summary{cursor:pointer;padding:7px 0;font-weight:600}
.airLog .airEntry,.airLog .airForm:not(:empty){border-top:1px solid var(--divider-color,#8886);padding:10px 0}
.airLog small{display:block;color:var(--secondary-text-color,var(--muted));margin:6px 0}
.airLog .airActions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.airLog button{max-width:100%;white-space:normal;overflow-wrap:anywhere;margin:2px 0}
.airLog label{display:block;margin:8px 0}
.airLog input[type=datetime-local]{display:block;box-sizing:border-box;min-width:0;max-width:100%;width:100%;font-size:16px;padding:7px 4px;min-height:42px}
.airLog p.bad{margin:6px 0;color:var(--error-color,#b43a32)}
.airLog .bad.saved{color:inherit}
.airLog .bad:empty{display:none}
.forecast110,.airing110{font-family:var(--primary-font-family,system-ui,sans-serif);font-variant-numeric:tabular-nums}
.save98{margin:4px 0 12px}
.roomList99{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))}
.room99 .head99,.room99 .foot99,.summary99{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 16px}
.room99 .head99{padding:3px 0 14px;border-bottom:1px solid var(--line)}
.head99 input{width:18px;height:18px;margin:0;accent-color:var(--accent)}
.head99 strong{flex:1;min-width:110px;font-size:17px}
.head99 small{color:var(--accent)}
.room99 .foot99{border-top:1px solid var(--line);padding-top:12px;justify-content:space-between}
.room99 .foot99 button{margin:0}
.summary99{margin:16px 0;color:var(--muted);justify-content:space-between}
.metrics99{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 12px;margin:16px}
.roomList99{container-type:inline-size}@container(min-width:730px){.room99:only-child .metrics99{grid-template-columns:repeat(4,minmax(0,1fr))}}.metrics99 strong{font-size:18px;line-height:1.45}
.metrics99 small{display:block;margin-bottom:3px}
.metrics99>div:first-child{grid-column:1/-1}
.metrics99>div:first-child strong{font-size:26px;color:var(--accent)}
.metrics99 meter{width:100%;height:12px;accent-color:var(--accent)}
.tools99{display:block;padding:14px 16px;margin:14px 0}
.tools99 summary{cursor:pointer;color:var(--accent);font-weight:500}
.tools99 .bar98{margin:14px 0 0}.tools99 .bar98 button{flex:1 1 175px}
.tools99 .bar98 button:disabled{opacity:.55}
.sys93{display:grid;grid-template-columns:1.15fr 1fr;gap:14px;align-items:start}
.sys93>*{min-width:0}.sys93 ha-card{display:block}.sys93 .ota{margin:0 0 14px}
.sysItem{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;margin:0 16px;overflow-wrap:anywhere}
.sysItem+.sysItem{border-top:1px solid var(--line)}.sysItem strong{font-size:14px;font-weight:500;text-align:right}
.sysTimes{display:flex;gap:16px;flex-wrap:wrap}.sysTimes label{margin:0}
.isCurrent{color:#24945b;font-weight:500}.isCurrent:before{content:'✓';display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#228552;color:white;margin-right:8px}
.ota input[role=switch]{appearance:none;cursor:pointer;background:var(--muted);border-radius:16px;border:0;width:38px;min-width:38px;min-height:21px;height:21px;padding:0;position:relative}
.ota input[role=switch]:checked{background:var(--accent)}
.ota input[role=switch]:before{content:'';position:absolute;top:3px;left:3px;width:15px;height:15px;background:white;border-radius:50%;transition:left .16s}
.ota input[role=switch]:checked:before{left:20px}
.countdown{font-variant-numeric:tabular-nums;font-weight:500;color:var(--accent);margin-top:12px}
@media(max-width:760px){.sys93{grid-template-columns:minmax(0,1fr)}}
.ota summary{color:var(--accent);cursor:pointer;font-weight:500;min-height:22px}
.ota[open] summary{margin-bottom:10px}
.ota button{background:var(--secondary-background-color);margin:4px 8px 0 0}
.ota button.active{background:var(--accent);color:var(--surface)}
`;
function stationURL(device){
 try{
  const url=new URL(device?.configuration_url)
  if(['http:','https:'].includes(url.protocol)&&!url.username&&!url.password)return url
 }catch{}
}
class Zeref extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this.tab=0;this.registry=[]}
 setConfig(c){this.cfg=c;this.key='';this.map=null}
 getCardSize(){return 12}
 set hass(h){
  this.h=h;
  if(!this.fetched){this.fetched=true;h.callWS({type:'config/entity_registry/list'}).then(list=>{this.registry=list;this.map=null;this.draw()}).catch(()=>{})}
  this.draw()
 }
 find(){
  const h=this.h, states=h.states,reg=Object.fromEntries(this.registry.map(r=>[r.entity_id,r]));
  const device=id=>reg[id]?.device_id||h.entities?.[id]?.device_id;
  const langs=Object.keys(states).filter(k=>k.startsWith('select.')&&languages.every(l=>states[k].attributes.options?.includes(l))&&
   (this.cfg.language_entity===k||labels['Zeref UI language'].some(n=>[reg[k]?.original_name,states[k].attributes.friendly_name].some(x=>x?.endsWith(n)))));
  const lang=this.cfg.language_entity||(langs.length===1?langs[0]:null);
  if(!lang||!states[lang]||!device(lang)){this.shadowRoot.textContent=langs.length>1?'Укажи language_entity в YAML / Ustaw language_entity / Set language_entity':'Zeref HA 0.8.0 · Проверь подключение и language_entity / Sprawdź połączenie / Check connection';return false}
  const map={'Zeref UI language':lang}, ids=Object.keys(states).filter(k=>device(k)===device(lang));
  for(const [name,names] of Object.entries(labels)){
   const dom=rows.find(x=>x[4]===name)?.[1]||'sensor';
   const found=ids.find(k=>k.startsWith(dom+'.')&&names.includes(reg[k]?.original_name))||
    ids.find(k=>k.startsWith(dom+'.')&&names.some(n=>{const f=states[k].attributes.friendly_name;return f===n||f?.endsWith(' '+n)}));
   if(found)map[name]=found;
  }
  map['Zeref UI language']=lang;
  const system=['sensor/Zeref Occupancy ratio','sensor/Zeref WiFi switch','update/Zeref Firmware','button/Zeref Check firmware','switch/Zeref Auto install','button/Zeref OTA cancel','time/Zeref OTA begin','time/Zeref OTA end']
  for(const name of ['last check','next check','release notes','countdown','history','hardware','esphome','uptime','ip','mac','size','pm backup','status'])system.push('sensor/Zeref OTA '+name)
  system.push(...roomKeys,airingKey,modeKey,zoneKey,clockKey,nameKey)
  system.push('sensor/Zeref Thermal status','sensor/Zeref Thermal series')
  system.push('button/Zeref Service probe','button/Zeref Service reset WiFi',...['health','boot','rollback','resets','action','events'].map(k=>'sensor/Zeref Service '+k))
  for(const key of system){
   const [domain,name]=key.split('/')
   const matches=ids.filter(id=>id.startsWith(domain+'.')&&(!reg[id]?.platform||['esphome','zeref_comfort_air'].includes(reg[id].platform)))
   const id=matches.find(id=>reg[id]?.original_name===name)||matches.find(id=>{const n=states[id].attributes.friendly_name;return n===name||n?.endsWith(' '+name)})
   if(id)map[key]=id
  }
  this.count=Object.keys(states).length
  const station=device(lang)
  // HA adds and removes thermal_request during every read. Recreating the
  // card would discard the accumulated pages and immediately issue another read.
  if(this.tab===14&&this.mappedDevice===station&&this.map&&
     JSON.stringify(this.map)===JSON.stringify(map)){
   this.refreshReferences(station)
   return true
  }
  this.mappedDevice=station
  this.map=map;this.key='';return true
 }
 thermalReferences(device){
  const local=new Set(this.registry.filter(r=>r.device_id===device).map(r=>r.entity_id))
  return Object.entries(this.h.states).filter(([id,s])=>id.startsWith('sensor.')&&!local.has(id)&&
   s.attributes.device_class==='temperature'&&s.attributes.unit_of_measurement==='°C')
   .map(([id,s])=>[id,s.attributes.friendly_name||id])
 }
 refreshReferences(device){
  const select=this.shadowRoot.querySelector('.thermal101 select')
  if(!select)return
  const entries=this.thermalReferences(device)
  const options=Array.from(select.options).slice(1)
  if(entries.length===options.length&&entries.every(([id,name],i)=>options[i].value===id&&options[i].textContent===name))return
  const previous=select.value
  select.replaceChildren(select.options[0],...entries.map(([id,name])=>new Option(name,id)))
  if(entries.some(([id])=>id===previous))select.value=previous
  else if(previous){select.value='';select.onchange()}
 }
 draw(){
  const h=this.h;if(!h||!this.cfg)return;
  if((!this.map||this.count!==Object.keys(h.states).length)&&!this.find())return;
  const m=this.map, lang=m['Zeref UI language'],i=Math.max(0,languages.indexOf(h.states[lang]?.state)),t=(...a)=>a[i];

  const modeId=m[modeKey],mode=h.states[modeId]?.state
  if(mode==='Setup'&&this.previousSetupMode!=='Setup')this.setupDismissed=false
  this.previousSetupMode=mode
  const manual=h.states[m[zoneKey]]?.state,clockState=h.states[m[clockKey]]?.state
  const tzName=h.config?.time_zone||clockState?.split('|')[1]
  if(tzName!==this.tzName){this.tzName=tzName;this.zone=knownZone(tzName)}
  const zone=this.zone||'Europe/Warsaw'
  // Older stations have no mode selector. Keep all their existing controls.
  const expert=!modeId||mode==='Expert'
  const native=this.registry.some(r=>r.entity_id===lang&&r.platform==='zeref_comfort_air')
  if((!expert&&expertPages.includes(this.tab))||(native&&this.tab===6))this.tab=9
  const key=native+'-'+i+'-'+this.tab+'-'+lang+'-'+!!h.user?.is_admin+'-'+mode+
   ([9,10,11,12].includes(this.tab)||this.tab===0&&mode==='Setup'?zone:'')+
   (this.tab===9||this.tab===0&&mode==='Setup'?manual+'|'+clockState:'');
  if(this.key!==key){
   this.key=key;this.updates=[];const root=this.shadowRoot;root.replaceChildren();
   const add=(parent,tag,txt='',cl='')=>{let e=document.createElement(tag);e.className=cl;e.textContent=txt;parent.append(e);return e};
   add(root,'style',css);const main=add(root,'main'),head=add(main,'header');
   head.innerHTML=`<svg viewBox="0 0 6950 6170" aria-label="Zeref"><g transform="translate(0 6170) scale(1 -1)" fill="currentColor"><path d="M3180 6123 c-233 -35 -320 -56 -480 -114 -300 -111 -618 -334 -828
-582 -114 -134 -179 -234 -257 -392 -115 -232 -179 -457 -204 -719 -65 -664
195 -1326 687 -1748 388 -333 866 -508 1353 -496 140 3 141 3 165 31 l24 28 0
1169 0 1169 76 36 c196 95 310 306 276 511 -49 299 -359 483 -644 385 -185
-64 -318 -254 -318 -456 0 -190 103 -356 270 -437 l70 -33 0 -1042 c0 -697 -3
-1044 -10 -1048 -10 -6 -178 10 -212 21 -17 5 -18 26 -18 259 0 347 17 309
-257 586 l-213 216 0 109 0 109 67 35 c174 90 275 282 245 465 -37 224 -226
385 -453 385 -126 0 -241 -51 -327 -145 -62 -68 -98 -141 -114 -234 -33 -191
76 -396 253 -479 l59 -27 0 -136 c0 -207 -8 -193 251 -454 l219 -221 0 -203 0
-202 -22 7 c-62 19 -190 80 -273 129 -416 245 -722 666 -824 1136 -116 538 30
1111 386 1515 343 388 829 591 1366 571 257 -9 448 -57 682 -172 510 -248 869
-746 950 -1318 92 -648 -216 -1317 -778 -1690 -60 -40 -226 -127 -242 -127 -3
0 -5 245 -5 544 l0 543 150 149 151 149 52 2 c94 3 138 13 189 40 132 72 208
233 178 379 -47 232 -285 352 -504 255 -68 -30 -139 -102 -172 -174 -25 -53
-29 -74 -29 -147 1 -72 5 -93 27 -136 l27 -51 -144 -143 c-105 -105 -150 -158
-167 -195 l-23 -50 0 -630 c0 -621 0 -631 21 -675 43 -91 144 -160 235 -160
121 0 359 120 584 295 99 77 282 266 365 377 272 364 415 829 397 1287 -14
333 -78 586 -223 875 -255 506 -736 886 -1294 1021 -177 42 -297 55 -515 53
-110 0 -211 -2 -225 -5z m444 -1026 c93 -71 103 -211 20 -289 -62 -58 -163
-70 -232 -28 -56 34 -86 86 -90 154 -3 54 0 66 27 108 42 66 89 89 172 85 54
-2 73 -7 103 -30z m907 -766 c47 -48 35 -119 -26 -148 -35 -17 -38 -17 -73 2
-85 46 -52 173 46 175 13 0 37 -13 53 -29z m-1929 -67 c57 -29 96 -112 84
-179 -4 -20 -23 -53 -43 -76 -60 -66 -151 -76 -219 -24 -46 35 -64 74 -64 136
0 128 126 202 242 143z"/>
<path d="M6458 2114 c-76 -18 -130 -46 -185 -97 -90 -83 -113 -155 -113 -357
l0 -130 -125 0 -125 0 0 -145 0 -145 125 0 125 0 0 -610 0 -610 190 0 190 0 0
610 0 610 170 0 170 0 0 145 0 145 -132 1 c-73 1 -150 0 -172 -1 l-38 -2 4
104 c3 89 7 108 27 137 37 52 72 61 231 61 l140 0 0 150 0 150 -212 -1 c-145
0 -231 -5 -270 -15z"/>
<path d="M2105 1550 c-141 -30 -243 -86 -346 -189 -108 -109 -169 -222 -200
-376 -28 -135 -23 -363 11 -470 40 -126 97 -222 185 -311 89 -90 167 -138 287
-178 72 -24 88 -26 275 -26 193 0 200 1 282 30 162 56 299 177 371 325 21 44
42 90 45 103 l6 22 -154 0 c-194 0 -211 -3 -238 -46 -89 -145 -352 -199 -522
-106 -107 58 -169 159 -191 310 l-6 42 566 0 567 0 -6 143 c-6 169 -28 264
-88 387 -77 155 -239 287 -414 335 -97 27 -319 29 -430 5z m320 -285 c107 -30
184 -102 225 -211 38 -103 74 -94 -359 -94 l-379 0 9 40 c49 218 264 331 504
265z"/>
<path d="M4945 1560 c-140 -22 -265 -84 -369 -181 -175 -163 -255 -377 -243
-649 7 -149 25 -225 82 -345 53 -110 112 -186 196 -250 143 -108 241 -135 494
-135 173 0 192 2 263 26 187 62 346 206 412 374 34 86 43 81 -154 80 l-174 -2
-28 -40 c-86 -123 -248 -181 -416 -148 -179 35 -274 144 -302 348 l-6 42 566
0 567 0 -6 133 c-9 203 -45 324 -134 459 -83 126 -211 219 -368 268 -81 25
-281 35 -380 20z m323 -314 c96 -44 168 -139 187 -248 l7 -38 -377 0 -377 0 7
33 c14 64 68 158 118 203 70 63 143 85 272 81 85 -2 110 -7 163 -31z"/>
<path d="M3909 1521 c-31 -10 -77 -32 -102 -50 -48 -33 -117 -114 -117 -137 0
-8 -5 -14 -11 -14 -7 0 -8 33 -4 105 l6 105 -191 0 -190 0 0 -755 1 -755 194
0 194 0 3 493 c3 484 3 493 25 533 30 56 80 98 148 123 47 18 78 21 195 21
l140 0 0 175 0 175 -117 -1 c-85 0 -134 -5 -174 -18z"/>
<path d="M40 1375 l0 -155 395 2 c217 2 395 1 395 -1 0 -2 -24 -29 -52 -60
-29 -31 -165 -189 -303 -350 -137 -162 -292 -344 -342 -403 l-93 -108 0 -140
0 -140 650 0 650 0 0 155 0 155 -396 0 c-386 0 -396 0 -383 19 13 18 319 381
616 732 l143 168 0 141 0 140 -640 0 -640 0 0 -155z"/>
</g>
</svg>
`;
   const caption=add(add(head,'h2','Comfort Air'),'span','','roomCaption')
   this.updates.push(()=>{caption.textContent=roomDisplay(this.h.states[m[nameKey]]?.state)})
   const icon=(e,k)=>{const a=add(e,'ha-icon');a.setAttribute('icon','mdi:'+k);a.setAttribute('aria-hidden','true');return a}

   const select=(parent,vals,texts,fn)=>{const a=add(parent,'select');vals.forEach((v,j)=>add(a,'option',texts[j]).value=v);a.onchange=()=>fn(a.value);return a};
   const svc=async(id,fn,params={})=>{try{err.textContent='';await this.h.callService(id.split('.')[0],fn,{entity_id:id,...params})}catch(e){err.textContent=String(e.message||e)}};
   const langSel=select(head,languages,languages,option=>svc(lang,'select_option',{option}));langSel.value=languages[i];langSel.ariaLabel='Language';
   this.updates.push(()=>langSel.disabled=['unavailable','unknown'].includes(this.h.states[lang]?.state));
   const top=add(main,'div','','top');
   const info=id=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
   const val=(s,metric)=>{if(!s||['unknown','unavailable'].includes(s.state))return '—';
    if(s.state==='on')return t('Да','Tak','Yes');if(s.state==='off')return t('Нет','Nie','No');
    const num=Number(s.state),idx=rows.findIndex(r=>m[r[4]]===s.entity_id);
    const precision=idx===3?0:[13,14,19,20].includes(idx)?2:1;
    if((metric===rows[0][4]||s.entity_id===m[rows[0][4]])&&Number.isFinite(num))return num.toLocaleString(['ru-RU','pl-PL','en-US'][i],{maximumFractionDigits:1})+' / 100';
    const value=Number.isFinite(num)&&s.state!==''?num.toLocaleString(['ru-RU','pl-PL','en-US'][i],{maximumFractionDigits:precision}):s.state;
    return value+(s.attributes.unit_of_measurement?' '+s.attributes.unit_of_measurement:'')};
   for(const k of ['Zeref Air Quality (prototype)','CO2','PM2.5','Presence']){
    const b=add(add(top,'ha-card'),'button','','tile');const n=rows.findIndex(r=>r[4]===k);
    icon(b,n===42?'motion-sensor':icons[n]);const box=add(b,'span');add(box,'small',labels[k][i]);const v=add(box,'strong');b.onclick=()=>info(m[k]);b.disabled=!m[k];this.updates.push(()=>v.textContent=val(this.h.states[m[k]],k))
   }
   const grades=[
    ['Очень плохое','Плохое','Умеренное','Хорошее','Отличное'],
    ['Bardzo zła','Zła','Umiarkowana','Dobra','Doskonała'],
    ['Very poor','Poor','Moderate','Good','Excellent']
   ][i]
   const summary=add(main,'ha-card','','brief')
   const line=add(summary,'div','','headline')
   const title=add(line,'button',t('Сводка по воздуху','Podsumowanie jakości powietrza','Air quality summary'))
   const keySummary=rows[15][4]
   const summaryId=m[keySummary]||m['UI '+keySummary]
   title.disabled=!summaryId;title.onclick=()=>info(summaryId)
   const badge=add(line,'span','','grade')
   add(summary,'div',t('Индекс Zeref от 0 до 100. Чем выше балл, тем лучше воздух.','Indeks Zeref od 0 do 100. Im wyższy wynik, tym lepsza jakość powietrza.','The Zeref score ranges from 0 to 100. Higher scores mean better air quality.'),'explain')
   const grid=add(summary,'div','','facts')
   const facts=[t('Основной фактор','Główny czynnik','Main factor'),t('Частицы за 24 часа','Pyły w ciągu 24 h','Particles over 24 h'),t('Микроклимат','Komfort','Comfort')].map(label=>{
    const col=add(grid,'div');add(col,'small',label);return add(col,'div')
   })
   const note=add(summary,'div','','note')
   const details=add(summary,'details')
   details.open=!!this.showScale
   details.ontoggle=()=>{this.showScale=details.open}
   add(details,'summary',t('Как рассчитывается индекс?','Jak obliczamy indeks?','How is the score calculated?'))
   add(details,'div',t('Датчик отдельно оценивает PM2.5, PM10 и CO₂. Если доступны показатели VOC и NOx, они тоже участвуют. Итоговый балл равен самой низкой из этих оценок. Сравнение с рекомендациями ВОЗ за 24 часа показано отдельно.','Czujnik ocenia osobno PM2.5, PM10 i CO₂ oraz dostępne odczyty VOC i NOx. Najniższa ocena wyznacza wynik. Porównanie z zaleceniami WHO za 24 godziny jest oddzielne.','The device scores PM2.5, PM10 and CO₂ separately, plus VOC and NOx when available. The lowest score determines the result. The 24-hour WHO comparison is shown separately.'))
   const bands=add(details,'div','','bands')
   const segments=grades.map((grade,j)=>add(bands,'span',(j*20)+'–'+(j===4?'100':'<'+((j+1)*20))+' · '+grade))
   this.updates.push(()=>{
    const state=this.h.states[m[rows[0][4]]]?.state
    const raw=state?.trim()?Number(state):NaN
    const band=Number.isFinite(raw)&&raw>=0&&raw<=100?Math.min(4,Math.floor(raw/20)):-1
    badge.textContent=band<0?t('Нет данных','Brak danych','No data'):grades[band]
    segments.forEach((v,j)=>v.classList.toggle('here',j===band))
    const local=this.h.states[m['UI '+keySummary]]
    const reading=val(local&&!['unknown','unavailable'].includes(local.state)?local:this.h.states[m[keySummary]])
    const parts=reading.split('|').map(v=>v.trim())
    grid.hidden=parts.length!==3;note.hidden=!grid.hidden
    note.textContent=grid.hidden?(reading==='—'?t('Нет данных для сводки','Brak danych do podsumowania','No summary data'):reading):''
    facts.forEach((v,j)=>v.textContent=parts[j]||'—')
   })
   navigation99(main,add,i,this.tab,j=>{this.tab=j;this.draw()},expert,native)
   if(this.tab!==13)add(main,'div',hints[this.tab][i],'hint')
   const device=this.registry.find(r=>r.entity_id===lang)?.device_id
   const station=h.devices?.[device]
   const statusId=m['sensor/Zeref Thermal status']
   const compact=this.tab!==14
   const stationName=station?.name_by_user||station?.name||'Zeref'
   let nativeSeries
   const thermal={
    station:compact?(stationURL(station)?.hostname||stationName):stationName+' · '+lang,
    admin:()=>!!this.h.user?.is_admin,live:()=>!!statusId&&this.h.states[lang]?.state!=='unavailable',
    status:()=>this.h.states[statusId]?.state,series:()=>nativeSeries??this.h.states[m['sensor/Zeref Thermal series']]?.state,
    values:()=>[10,11,13].map(k=>val(this.h.states[m[rows[k][4]]],rows[k][4])),
    send:async command=>{
     const reply=await this.h.callWS({type:'zeref_comfort_air/thermal',entity:statusId,device,command})
     if(native&&command.startsWith('read-')&&typeof reply?.series==='string'&&this.map===m){
      nativeSeries=reply.series
      try{paintThermal()}finally{nativeSeries=undefined}
     }
    },
    refs:this.tab===14?this.thermalReferences(device):[],
    reference:async(id,epoch)=>{
     const from=new Date((epoch-300)*1000).toISOString()
     const [history]=await this.h.callApi('GET','history/period/'+from+'?end_time='+new Date((epoch+6300)*1000).toISOString()+'&filter_entity_id='+encodeURIComponent(id))
     if(!history?.length)throw Error()
     return history.map(r=>[Date.parse(r.last_updated||r.last_changed)/1000,
      r.attributes?.unit_of_measurement==='°C'&&Number.isFinite(Number(r.state))?Number(r.state):null])
    }
   }
   const paintThermal=thermalUI(main,add,t,thermal,compact)
   let previousThermal
   this.updates.push(()=>{
    // A hass update may belong to any entity in the home.
    const snapshot=[thermal.status(),thermal.live(),thermal.admin()]
    if(!compact)snapshot.push(thermal.series(),...thermal.values())
    if(previousThermal&&snapshot.every((value,j)=>value===previousThermal[j]))return
    previousThermal=snapshot
    paintThermal()
   })
   modeUI(main,add,t,mode,this.tab,()=>!!this.h.user?.is_admin&&this.map===m&&this.h.states[modeId]?.state===mode,
    option=>this.h.callService('select','select_option',{entity_id:modeId,option}))
   zoneUI(main,add,t,mode,this.tab,zone,manual,clockState,
    ()=>!!this.h.user?.is_admin&&this.map===m&&this.h.states[m[zoneKey]]?.state===manual,
    value=>this.h.callService('text','set_value',{entity_id:m[zoneKey],value}))
   const preferences={
    read:k=>this.h.states[m[k]]?.state,zone:()=>zone,source:()=>'Home Assistant',
    allowed:()=>!!this.h.user?.is_admin&&this.mappedDevice===device&&this.map?.[modeKey]===modeId&&languages.includes(this.h.states[lang]?.state),
    active:()=>this.isConnected&&this.tab===0&&(this.setupAgain||this.h.states[modeId]?.state==='Setup'),
    canOpen:()=>!!this.h.user?.is_admin,synced:()=>true,
    close:success=>{
     this.setupDismissed=true;this.setupAgain=false;this.setupDraft=null
     this.tab=success?0:9;this.key='';this.draw()
    },
    write:(k,value)=>{
     const id=m[k]
     if(!id||!preferences.allowed()||this.map[k]!==id)throw Error()
     return id.startsWith('text.')?this.h.callService('text','set_value',{entity_id:id,value}):
      this.h.callService('select','select_option',{entity_id:id,option:value})
    }
   }
   this.paintSetup=null
   if(this.setupDevice!==device||!h.user?.is_admin){
    this.setupDraft=null;this.setupAgain=false;this.setupDismissed=false
   }
   this.setupDevice=device
   if((mode==='Setup'&&!this.setupDismissed||this.setupAgain)&&this.tab===0){
    this.updates.push(setupUI(main,add,this,preferences))
   }else this.setupDraft=null
   if(this.tab===9&&modeId&&m[nameKey]&&h.user?.is_admin){
    setupLaunch(main,add,t,()=>{
     this.setupDraft=null;this.setupAgain=true;this.tab=0;this.key='';this.draw()
     const panel=this.getRootNode().host
     if(panel?.localName==='zeref-air-panel')panel.scrollTop=0
     else this.scrollIntoView({block:'start'})
    })
   }
   if(this.tab===9){
    this.updates.push(nameUI(main,add,t,preferences))
    const local=stationURL(station)
    if(local&&modeId&&m[nameKey]&&h.user?.is_admin){
     const wifi=add(main,'ha-card','','mode130 wifi130')
     const link=add(wifi,'a',t('Сменить Wi-Fi на станции','Zmień Wi-Fi na stacji','Change Wi-Fi on the station'))
     link.href=local.origin+'/#network';link.target='_blank';link.rel='noopener noreferrer'
     add(wifi,'small',t('Пароль вводится в локальной панели станции.','Wprowadź hasło w panelu lokalnym stacji.','Enter the password in the local station panel.'))
    }
   }
   const area=add(main,'section'),err=add(main,'div','','bad');err.setAttribute('role','alert');
   const roomValue=k=>{
    const state=this.h.states[m[k]]?.state
    // Match ESPHome's display precision for the two lighting sensors.
    return k.startsWith('sensor/')&&typeof state==='string'&&state.trim()&&Number.isFinite(+state)?(+state).toFixed(1):state
   }
   const paintRoom=this.tab===3&&!expert?null:roomUI(main,add,t,this.tab,roomValue,(k,value)=>{
    if((this.tab===3||this.tab===6)&&!this.h.user?.is_admin)throw Error()
    const select=k.startsWith('select/')
    return this.h.callService(k.split('/')[0],select?'select_option':'set_value',
      {entity_id:m[k],...select?{option:value}:{value:k.startsWith('text/')?value:+value}})
   },()=>!!this.h.user?.is_admin)
   if(paintRoom)this.updates.push(paintRoom)
   if(this.tab===10||this.tab===11){
    const target=m[airingKey]
    const allowed=()=>!!target&&!!this.h.user?.is_admin&&this.map===m&&!!this.h.states[target]&&
     !['unavailable','unknown'].includes(this.h.states[lang]?.state)
    const airing={
     read:()=>this.h.states[target]?.state,allowed,
     send:value=>{
      if(!allowed())throw Error()
      return this.h.callService('text','set_value',{entity_id:target,value})
     }
    }
    this.updates.push(analytics98(area,add,t,i,(hours,active,week)=>recorder98(this.h,m,hours,active,week),
     this.tab===11,()=>[37,38].map(n=>this.h.states[m[rows[n][4]]]?.state),{...options100(this,m),zone,airing}))
   }
   if(this.tab===12)climate98(this,area,add,t,m,zone)
   if(this.tab===13)home98(this,area,add,t)
   if(this.tab===9&&native){
    const api=add(main,'ha-card','','mode130 native080')
    add(api,'h3',['Zeref API v1','ESP-IDF',station?.sw_version].filter(Boolean).join(' · '))
    add(api,'p',t('Настройки и резервные копии доступны в панели станции. OTA и запись порогов радара отключены.',
     'Ustawienia i kopie zapasowe są w panelu stacji. OTA i zapis progów radaru są wyłączone.',
     'Settings and backups are in the station panel. OTA and radar threshold writes are disabled.'))
    const url=stationURL(station)
    if(url&&h.user?.is_admin){
     const link=add(api,'a',t('Панель станции','Panel stacji','Station panel'))
     link.href=url.origin;link.target='_blank';link.rel='noopener noreferrer'
    }
    const sdk=add(api,'p')
    this.updates.push(()=>sdk.textContent=['hardware','esphome','ip','mac'].map(s=>
     this.h.states[m['sensor/Zeref OTA '+s]]?.state).filter(Boolean).join(' · '))
    const probe=m['button/Zeref Service probe']
    const network=add(api,'p')
    this.updates.push(()=>{
     const state=this.h.states[m['sensor/Zeref WiFi switch']]?.state
     network.hidden=!state||['unknown','unavailable','idle'].includes(state)
     const phase=state?.split('|')[0]
     const labels={
      joining:t('Подключение','Łączenie','Connecting'),
      queued:t('Ожидание','Oczekiwanie','Waiting'),
      confirm:t('Подтвердите смену сети в панели станции','Potwierdź zmianę sieci w panelu stacji','Confirm network change on the station'),
      saved:t('Сеть сохранена','Sieć zapisana','Network saved'),
      reverted:t('Возврат к прежней сети','Powrót do poprzedniej sieci','Previous network restored')
     }
     network.textContent='Wi-Fi · '+(labels[phase]||t('Проверьте сеть','Sprawdź sieć','Check network'))
    })
    if(expert&&probe&&h.user?.is_admin){
     const b=add(api,'button',t('Проверить датчики','Sprawdź czujniki','Probe sensors'))
     b.onclick=()=>svc(probe,'press')
     this.updates.push(()=>b.disabled=this.h.states[probe]?.state==='unavailable')
    }
   }
   if(this.tab===9&&!native){
 const make=add,page=9,lang=i,admin=()=>!!this.h.user?.is_admin
 const entity=k=>this.h.states[m[k]]
 const can=k=>!!entity(k)&&entity(k).state!=='unavailable'
 const read=k=>can(k)&&entity(k).state!=='unknown'?entity(k).state:''
 const display=n=>val(entity(rows[n][4]),rows[n][4])
 let live=false
 const post=async(k,command)=>{
  if(!live||!admin()||!can(k))throw Error('Unavailable')
  let fn=command,params={}
  if(k.startsWith('time/')){fn='set_value';params.time=decodeURIComponent(command.split('=')[1])}
  err.textContent=''
  try{await this.h.callService(m[k].split('.')[0],fn,{entity_id:m[k],...params})}
  catch(e){err.textContent=String(e.message||e);throw e}
 }
const firmware={state:'UNKNOWN',value:''}
let otaMessage='waiting',otaBox,otaCheck,otaInstall,otaState,otaVersion,otaLabel,otaOpen=false,otaSending=false
const version='—'
const metaOTA={},errorsOTA=['manifest','offline','timeout','clock','download','error','rejected']
let otaDates,otaNotes,otaLink,otaToggle,otaBar,otaPercent=null,otaPending=false
function otaDate(v){
 if(!v||!Number.isFinite(Date.parse(v)))return '—'
 return new Date(v).toLocaleString(['ru-RU','pl-PL','en-GB'][lang],{timeZone:zone,day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})
}
let sysContainer,sysFields={},sysTime={},sysCountdown,sysCancel,sysLog
const svc94=k=>read('sensor/Zeref Service '+k),perm94=admin,raw94=k=>read(rows[k][4])
const write94=async(k,v)=>{
 const d=kind(k),id=m[typeof k==='string'?k==='auto'?'switch/Zeref Auto install':'time/Zeref OTA '+k:rows[k][4]]
 if(!id||!admin()||id.split('.')[0]!==d)throw Error()
 const args=d==='time'?{time:v}:d==='select'?{option:v}:d==='number'?{value:v}:{}
 await this.h.callService(d,d==='switch'?(v?'turn_on':'turn_off'):d==='select'?'select_option':'set_value',{entity_id:id,...args})
}
let serviceBox
const svcKeys=['health','boot','rollback','resets','action','events']
const svcNames={
warmup:t('Прогрев','Rozgrzewanie','Warming up'),passed:t('Проверка пройдена','Test zakończony pomyślnie','Passed'),testing:t('Самопроверка','Autotest','Self-test'),pending:t('Проверка после OTA','Test po OTA','Verifying OTA'),degraded:t('Есть замечания','Wykryto problemy','Degraded'),
yes:t('Да','Tak','Yes'),no:t('Нет','Nie','No'),no_rollback:t('Откат недоступен','Brak możliwości powrotu','Rollback unavailable'),rollback:t('Попытка отката','Próba powrotu','Rollback attempted'),verify_error:t('Ошибка подтверждения','Błąd potwierdzenia','Confirmation failed'),
blocked:t('Операция заблокирована','Operacja zablokowana','Operation blocked'),storage:t('Ошибка записи','Błąd zapisu','Write error'),requested:t('Запрошены данные','Wysłano zapytanie','Read requested'),retry:t('Повторный опрос','Ponowny odczyt','Automatic retry'),idle:'—',
healthy:t('Данные в норме','Dane prawidłowe','Readings OK'),recovery:t('Попытка перезапуска','Próba restartu','Restart requested'),ota_failed:t('Ошибка OTA','Błąd OTA','OTA failed'),panic:t('Сбой программы','Awaria programu','Crash'),watchdog:t('Сторожевой таймер','Watchdog','Watchdog'),brownout:t('Просадка питания','Spadek napięcia','Brownout'),
measurement:t('Неполные данные SEN66','Niepełne dane SEN66','Incomplete SEN66 data'),uv:'UV'}
for(const k of ['sen66','ld2410s','ltr390'])svcNames[k]=k.toUpperCase()+t(' без данных',' brak danych',' missing data')
const ranges={24:[1,100,1],25:[1,60,1],26:[1,600,1],27:[1,500,1],33:[.1,100,.1],39:[0,15,.1],45:[1,120,1],46:[.5,8,.5]}
const fields94=[24,25,26,27,23,22,33,32,31,30,28,37,38,39,35,40,45,46,47,'begin','end','auto',82]
const kind=k=>k==='auto'?'switch':typeof k==='string'?'time':rows[k][1]
function validate94(o){
 if(o?.format!=='zeref-comfort-air/settings-v1'||o.model!=='C6 r1'||Object.keys(o).length!==3||Object.keys(o.settings).length!==fields94.length)throw Error()
 for(const k of fields94){
  const v=o.settings[k],d=kind(k)
  if(d==='number'){
   const [lo,hi,step]=ranges[k]
   if(!Number.isFinite(v)||v<lo||v>hi||Math.abs(v/step-Math.round(v/step))>1e-5)throw Error()
  }else if(d==='switch'?typeof v!=='boolean':d==='select'?!(k===82?languages:fx).includes(v):typeof v!=='string'||!/^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(v))throw Error()
 }
 return o
}
function snapshot94(){
 const settings={}
 for(const k of fields94){
  const v=typeof k==='string'?metaOTA[k]:raw94(k),d=kind(k)
  if(v==null||v==='')throw Error()
  settings[k]=d==='number'?Math.round(Number(v)*10)/10:d==='switch'?({ON:true,OFF:false})[String(v).toUpperCase()]:d==='time'&&v.length===5?v+':00':v
 }
 return validate94({format:'zeref-comfort-air/settings-v1',model:'C6 r1',settings})
}
function save94(name,obj){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}))
 a.download='zeref-'+name+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function serviceUI(left,card){
 const box=make(left,'ha-card','','maintenance'),s=serviceBox={buttons:[],box}
 make(box,'h3',t('Обслуживание','Serwis','Maintenance'))
 s.info=[t('Датчики','Czujniki','Sensors'),t('При запуске','Po starcie','Startup'),t('Резервный образ','Obraz zapasowy','Fallback image'),t('Аварийные перезапуски','Restarty awaryjne','Unexpected resets'),t('Опрос','Odczyt','Polling')].map(name=>{
  const row=make(box,'div','','sysItem');make(row,'span',name);return make(row,'strong','—')
 })
 let actions=make(box,'div','','svcActions')
 const fail=()=>s.status.textContent=t('Проверь файл, связь и доступность настроек. При прерывании проверь применённые значения.','Sprawdź plik, połączenie i ustawienia. Po przerwaniu sprawdź zapisane wartości.','Check file, connection and settings. After interruption verify applied values.')
 const button=(label,fn,write=true)=>{
  if(write&&!perm94())return
  const b=make(actions,'button',label);s.buttons.push(b)
  b.onclick=async()=>{s.status.textContent='';try{await fn()}catch{fail()}}
 }
 button(t('Опросить датчики','Odczytaj czujniki','Poll sensors'),()=>post('button/Zeref Service probe','press'))
 button(t('Скачать отчёт','Pobierz raport','Download report'),()=>save94('report',{date:new Date().toISOString(),version:firmware.current_version||version,system:Object.fromEntries(['hardware','esphome','uptime','size','pm backup'].map(k=>[k,metaOTA[k]])),service:Object.fromEntries(svcKeys.map(k=>[k,svc94(k)])),ota:otaMessage}),false)
 make(box,'p',t('Настройки без паролей, истории и порогов калибровки.','Ustawienia bez haseł, historii i progów kalibracji.','Settings exclude passwords, history and calibration thresholds.'))
 button(t('Экспорт настроек','Eksport ustawień','Export settings'),()=>save94('settings',snapshot94()))
 const file=make(box,'input');file.type='file';file.accept='.json';file.hidden=true
 button(t('Импорт настроек','Import ustawień','Import settings'),()=>file.click())
 file.onchange=async()=>{
  const f=file.files[0];file.value=''
  if(!f||!perm94()||s.busy)return
  try{
   if(f.size>16384)throw Error()
   const v=validate94(JSON.parse(await f.text())).settings,old=snapshot94().settings
   const changes=fields94.filter(k=>old[k]!==v[k])
   if(!changes.length){s.status.textContent=t('Без изменений','Bez zmian','No changes');return}
   if(!confirm(t('Изменить настройки','Zmienić ustawienia','Change settings')+' ('+changes.length+')?\n'+changes.map(k=>(typeof k==='string'?'OTA '+k:rows[k][2+lang])+' → '+v[k]).join('\n')))return
   s.busy=true;paintService()
   for(const k of changes){
    if(!live||!s.box.isConnected||!perm94()||firmware.state==='INSTALLING')throw Error()
    await write94(k,v[k])
    await new Promise(resolve=>setTimeout(resolve,[45,46,47].includes(k)?1200:120))
   }
   s.status.textContent=t('Команды отправлены. Проверь значения.','Wysłano polecenia. Sprawdź wartości.','Commands sent. Verify values.')
  }catch{fail()}finally{s.busy=false;paintService()}
 }
 actions=make(box,'div','','svcReset')
 button(t('Сбросить Wi-Fi','Resetuj Wi-Fi','Reset Wi-Fi'),async()=>{
  if(prompt(t('Сеть будет забыта. Введи WIFI и подключись к точке доступа устройства.','Sieć zostanie usunięta. Wpisz WIFI i połącz się z punktem dostępu urządzenia.','Network will be forgotten. Type WIFI and reconnect to the device hotspot.'))==='WIFI')await post('button/Zeref Service reset WiFi','press')
 })
 s.status=make(box,'p');s.status.setAttribute('role','status')
 const eventsCard=make(card.parentNode,'ha-card','','svcEvents')
 make(eventsCard,'h3',t('Последние события','Ostatnie zdarzenia','Recent events'))
 s.log=make(eventsCard,'div')
}
function paintService(){
 const s=serviceBox;if(!s)return
 const h=svc94('health'),label=k=>svcNames[k]||k||'—'
 const text=!h?t('Нужна прошивка 0.9.4','Wymagane oprogramowanie 0.9.4','Firmware 0.9.4 required'):h==='warmup'?label(h):Number(h)===0?label('healthy'):['sen66','ld2410s','ltr390','PM','CO₂ / VOC / NOx','°C / %','uv'].filter((_,j)=>Number(h)&(1<<j)).map(label).join(', ')
 const action=svc94('action')
 const vals=[live?text:t('Нет связи','Brak połączenia','Offline'),label(svc94('boot')),label(svc94('rollback')),svc94('resets')||'—',label(action)]
 s.info.forEach((v,i)=>{v.textContent=vals[i];v.parentElement.hidden=i===4&&(!action||action==='idle')})
 const log=svc94('events')||''
 if(s.prevLog!==log){
  s.prevLog=log;s.log.replaceChildren()
  if(!log||log==='-')make(s.log,'div',log?t('Событий пока нет','Brak zdarzeń','No events yet'):t('Нет данных','Brak danych','No data'),'svcEmpty')
  else for(const entry of log.split('|')){
   const [ts,k]=entry.split(' '),row=make(s.log,'div','','sysItem')
   make(row,'span',label(k));make(row,'strong',Number(ts)?new Date(ts*1000).toLocaleString(['ru-RU','pl-PL','en-GB'][lang],{timeZone:zone}):'—')
  }
 }
 for(const b of s.buttons)b.disabled=!live||!h||s.busy||firmware.state==='INSTALLING'
}

function systemUI(){
 sysContainer=make(area,'section','','sys93')
 const left=make(sysContainer,'div')
 firmwareUI(left)
 const card=make(make(sysContainer,'div'),'ha-card')
 make(card,'h3',t('Устройство','Urządzenie','Device'))
 sysFields={}
 for(const [key,...names] of [
 ['hardware','Ревизия платы','Wersja sprzętu','Hardware'],
 ['esphome','ESPHome','ESPHome','ESPHome'],
 ['size','Размер приложения','Rozmiar aplikacji','Application size'],
 ['uptime','Время работы','Czas pracy','Uptime'],
 ['reset','Причина перезапуска','Powód restartu','Reset reason'],
 ['ip','IP','IP','IP'],['mac','MAC','MAC','MAC'],
 ['wifi','Сигнал Wi-Fi','Sygnał Wi-Fi','Wi-Fi signal'],
 ['ram','Свободная память','Wolna pamięć','Free memory'],
 ['pm backup','Хранение PM за сутки','Zapis PM z 24 h','24h PM storage']]){
  const item=make(card,'div','','sysItem');make(item,'span',names[lang]);sysFields[key]=make(item,'strong','—')
 }
 const journal=make(left,'ha-card')
 make(journal,'h3',t('Последние пять версий','Ostatnie pięć wersji','Last five versions'))
 sysLog=make(journal,'div')
 serviceUI(left,card)
 paintFirmware()

}
function scheduleUI(box){
 const controls=make(box,'div','','sysTimes')
 sysTime={}
 for(const key of ['begin','end']){
  const l=make(controls,'label')
  make(l,'span',key==='begin'?t('С','Od','From'):t('До','Do','Until'))
  const el=sysTime[key]=make(l,'input');el.type='time';el.required=true
  el.onchange=async()=>{
   if(!el.reportValidity())return
   try{await post('time/Zeref OTA '+key,'set?value='+encodeURIComponent(el.value.slice(0,5)+':00'))}
   catch{otaMessage='command';paintFirmware()}
  }
 }
 make(box,'div',zone+' · '+t('Одинаковое время разрешает установку круглосуточно.','Te same godziny pozwalają na instalację przez całą dobę.','Identical times allow installation all day.'),'hint')
 sysCountdown=make(box,'div','','countdown')
 sysCancel=make(box,'button',t('Отменить автоустановку','Anuluj automatyczną instalację','Cancel automatic installation'))
 sysCancel.onclick=async()=>{try{await post('button/Zeref OTA cancel','press')}catch{otaMessage='command';paintFirmware()}}
}
function systemPaint(){
 if(!sysLog||page!==9)return
 paintService()
 const m=metaOTA
 for(const key of ['begin','end']){
  const el=sysTime[key];if(!el)continue
  el.disabled=!live||!admin()||!m[key]||firmware.state==="INSTALLING"
  if(m[key]&&root.activeElement!==el)el.value=m[key].slice(0,5)
 }
 const dur=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':')
 const n=Number(m.countdown),pending=live&&!!m.countdown&&n>=0&&m.auto==='ON'&&firmware.state==='UPDATE AVAILABLE'&&otaMessage!=='cancelled'
 sysCancel.hidden=sysCountdown.hidden=!pending;sysCancel.disabled=!live||!admin()||!can('button/Zeref OTA cancel')
 sysCountdown.textContent=n>0?t('До автоустановки','Do instalacji','Auto-install in')+' · '+dur(n):''
 const view={...m,reset:display(58),wifi:display(55),ram:display(56),
  uptime:+m.uptime>=0?dur(+m.uptime):'—',size:+m.size?Number(m.size).toLocaleString(['ru-RU','pl-PL','en-GB'][lang])+' B':'—',
  'pm backup':({clock:t('Ждём время','Oczekiwanie na czas','Waiting for time'),active:t('Каждый час','Co godzinę','Hourly'),error:t('Ошибка памяти','Błąd pamięci','Storage error')})[m['pm backup']]}
 for(const [key,node] of Object.entries(sysFields))node.textContent=view[key]||'—'
 if(sysLog.dataset.raw!==m.history){
  sysLog.dataset.raw=m.history;sysLog.replaceChildren()
  if(!m.history)make(sysLog,'div','—','sysItem')
  for(const entry of (m.history||'').split('|').filter(Boolean)){
   const [v,d]=entry.split(' '),row=make(sysLog,'div','','sysItem')
   make(row,'strong',v);make(row,'span',otaDate(d))
  }
 }
}

function firmwareUI(parent){
 const box=otaBox=make(parent,'details','','ota')
 box.open=true;otaOpen=true
 box.ontoggle=()=>{
  if(box!==otaBox)return
  const opening=box.open&&!otaOpen
  otaOpen=box.open
  if(opening&&live&&admin()&&errorsOTA.includes(otaMessage))otaSend(false)
 }
 otaLabel=make(box,'summary')
 otaVersion=make(box,'div')
 otaState=make(box,'div','','hint')
 otaState.setAttribute('role','status')
 otaDates=make(box,'div','','dates')
 otaBar=make(box,'progress');otaBar.max=100
 otaNotes=make(box,'div','','notes')
 otaLink=make(box,'a',t('История изменений','Historia zmian','Release history'))
 otaLink.target='_blank';otaLink.rel='noopener noreferrer'
 const label=make(box,'label')
 otaToggle=make(label,'input');otaToggle.type='checkbox';otaToggle.role='switch'
 make(label,'span',t('Устанавливать обновления автоматически','Instaluj aktualizacje automatycznie','Install updates automatically'))
 otaToggle.onchange=async()=>{
  const desired=otaToggle.checked
  if(desired&&!confirm(t('Устанавливать обновления в выбранное время с перезагрузкой?','Instalować aktualizacje w wybranym czasie i uruchamiać urządzenie ponownie?','Install updates and restart during the selected hours?'))){paintFirmware();return}
  otaPending=true;otaToggle.disabled=true
  try{await post('switch/Zeref Auto install',desired?'turn_on':'turn_off')}
  catch{otaMessage='command'}
  finally{otaPending=false;paintFirmware()}
 }
 scheduleUI(box)
 const warning=make(box,'div','','hint')
 warning.textContent=!admin()?t('Изменения доступны администратору','Zmiany dostępne dla administratora','Admin access required to make changes'):!m['time/Zeref OTA begin']?t('Расписание доступно с 0.9.4. Проверь сущности времени.','Harmonogram od 0.9.4. Sprawdź encje czasu.','Schedules require 0.9.4 and enabled time entities.'):''
 warning.hidden=!warning.textContent
 const bar=make(box,'div')
 otaCheck=make(bar,'button',t('Проверить обновления','Sprawdź aktualizacje','Check for updates'))
 otaInstall=make(bar,'button',t('Установить','Zainstaluj','Install'),'active')
 otaCheck.onclick=()=>otaSend(false)
 otaInstall.onclick=()=>otaSend(true)
 paintFirmware()
}
async function otaSend(install){
 if(!live||!admin()||otaSending)return
 if(install&&!confirm(t('Установить подписанную версию '+firmware.value+'? Датчик перезагрузится. Не отключай питание.','Zainstalować podpisaną wersję '+firmware.value+'? Urządzenie uruchomi się ponownie. Nie odłączaj zasilania.','Install signed version '+firmware.value+'? The monitor will restart. Keep power connected.')))return
 otaSending=true;otaMessage=install?'installing':'checking';paintFirmware()
 try{await post(install?'update/Zeref Firmware':'button/Zeref Check firmware',install?'install':'press')}
 catch{otaMessage='error'}
 finally{otaSending=false;syncSystem()}
}
function paintFirmware(){
 if(page!==9||!otaBox)return
 systemPaint()
 const available=firmware.state==='UPDATE AVAILABLE',busy=firmware.state==='INSTALLING'
 const messages={
  cancelled:t('Автоустановка этой версии отменена. Доступна ручная установка.','Anulowano automatyczną instalację tej wersji. Możesz ją zainstalować ręcznie.','Auto-install cancelled for this version. Manual installation is available.'),
  memory:t('Недостаточно свободной памяти для OTA','Za mało wolnej pamięci do OTA','Insufficient free memory for OTA'),
  window:t('Запланировано на выбранное время','Zaplanowano w wybranym przedziale','Scheduled for the selected window'),
  command:t('Команда не подтверждена. Проверь связь и повтори.','Brak potwierdzenia. Sprawdź połączenie.','Command not confirmed. Check your connection.'),
  armed:t('Автоустановка запланирована','Zaplanowano instalację','Automatic installation scheduled'),
  lamp:t('Автоустановка отложена до выключения светильника','Oczekiwanie na wyłączenie lampki','Waiting for the presence lamp to turn off'),
  manifest:t('Не удалось получить или прочитать манифест GitHub. Проверь сеть и релиз.','Nie można pobrać lub odczytać manifestu GitHub. Sprawdź sieć i wydanie.','Cannot fetch or read the GitHub manifest. Check network and release.'),
  offline:t('Нет подключения к Wi-Fi','Brak połączenia Wi-Fi','Wi-Fi disconnected'),
  timeout:t('Ответ не получен за 2 минуты','Brak odpowiedzi przez 2 minuty','No response within 2 minutes'),
  clock:t('Время не синхронизировано. Проверь NTP или подключение HA.','Brak synchronizacji czasu. Sprawdź NTP lub HA.','Time unavailable. Check NTP or HA.'),
  download:t('Установка не удалась. Проверь сеть, файл и подпись. Повтори проверку вручную.','Instalacja nie powiodła się. Sprawdź sieć, plik i podpis.','Installation failed. Verify the network, file and signature. Check again manually.'),
  checking:t('Проверяю GitHub…','Sprawdzam GitHub…','Checking GitHub…'),
  available:t('Обновление доступно','Dostępna aktualizacja','Update available'),
  current:t('Установлена последняя версия','Masz najnowszą wersję','Up to date'),
  installing:t('Установка. Не отключай питание. После перезагрузки обнови страницу.','Instalacja. Nie odłączaj zasilania. Odśwież stronę po restarcie.','Installing. Keep power connected. Refresh after restart.'),
  error:t('Ошибка проверки или загрузки. Проверь интернет, время и доступность релиза.','Błąd pobierania. Sprawdź internet, czas i dostępność wydania.','Check failed or download interrupted. Check internet, time and release availability.'),
  storage:t('Ошибка записи настроек. Установка остановлена.','Błąd zapisu ustawień. Instalacja zatrzymana.','Settings write failed. Installation stopped.'),
  profile:t('Нет сохранённого профиля. Нужна локальная прошивка.','Brak profilu. Wgraj wersję lokalną.','No saved profile. Install the private build.'),
  radar:t('Дождись завершения операций радара. Проверь копию порогов в разделе калибровки.','Poczekaj na radar i sprawdź kopię progów w sekcji kalibracji.','Wait for the radar and check its threshold backup in Calibration.'),
  rejected:t('Релиз старее или несовместим','Wydanie starsze lub niezgodne','Older or incompatible release'),
  testing:t('Проверка загрузки','Sprawdzanie startu','Verifying boot'),waiting:t('Ожидание первой проверки','Oczekiwanie na sprawdzenie','Waiting for first check')
 }
 otaLabel.textContent=t('Прошивка','Oprogramowanie','Firmware')+' · '+(firmware.current_version||version)+(available?' → '+firmware.value:'')
 const auto=metaOTA.auto==='ON',failed=errorsOTA.includes(otaMessage)
 otaVersion.textContent=failed?t('Повторная проверка через 15 минут после ошибки.','Ponowne sprawdzenie 15 minut po błędzie.','Retry 15 minutes after failure.'):auto?t('Проверка каждые 6 часов. Автоустановка включена.','Co 6 godzin. Instalacja automatyczna.','Every 6 hours. Auto-install enabled.'):t('Проверка каждые 6 часов. Установка по подтверждению.','Co 6 godzin. Instalacja po potwierdzeniu.','Every 6 hours. Installation requires confirmation.')
 if(!m['sensor/Zeref OTA status'])otaVersion.textContent=t('Полная поддержка с прошивки 0.9.4','Pełna obsługa od wersji 0.9.4','Full support from firmware 0.9.4')
 otaDates.replaceChildren()
 make(otaDates,'span',t('Последняя успешная','Ostatnie udane sprawdzenie','Last success')+' · '+otaDate(metaOTA['last check']))
 make(otaDates,'span',t('Следующая проверка','Następne sprawdzenie','Next check')+' · '+otaDate(metaOTA['next check']))
 if(!otaPending)otaToggle.checked=auto
 otaToggle.disabled=!admin()||!live||busy||otaPending||!['ON','OFF'].includes(metaOTA.auto)
 otaNotes.hidden=!available||!metaOTA['release notes']||metaOTA['release notes']==='-'
 otaNotes.textContent=metaOTA['release notes']||''
 otaLink.href='https://github.com/zeref-inc/zeref-comfort-air-ota/releases'+(available&&/^[0-9]+[.][0-9]+[.][0-9]+$/.test(firmware.value)?'/tag/v'+firmware.value:'')
 otaBar.hidden=!busy&&otaMessage!=='installing'
 if(otaPercent===null)otaBar.removeAttribute('value');else otaBar.value=otaPercent
 otaState.classList.toggle('isCurrent',live&&otaMessage==='current'&&!available)
 otaState.textContent=live?messages[busy?'installing':otaMessage]||messages.waiting:t('Нет связи. Если идёт обновление, не отключай питание.','Brak połączenia. Nie odłączaj zasilania podczas aktualizacji.','Disconnected. Keep power on during an update.')
 if(!otaBar.hidden&&otaPercent!==null)otaState.textContent+=' · '+otaPercent+'%'
 otaCheck.disabled=!admin()||!can('button/Zeref Check firmware')||!live||busy||otaSending||otaMessage==='checking'||otaMessage==='installing'
 otaInstall.hidden=!available
 otaInstall.disabled=!admin()||!firmware.value||!live||busy||otaSending||failed||['error','profile','checking','installing'].includes(otaMessage)
}


 const syncSystem=()=>{
  const update=entity('update/Zeref Firmware'),a=update?.attributes||{}
  live=!!read('update/Zeref Firmware')&&this.h.states[m['Zeref UI language']]?.state!=='unavailable'
  const flag=read('sensor/Zeref OTA status')
  const busy=!!a.in_progress||flag==='installing'
  firmware.state=busy?'INSTALLING':update?.state==='on'?'UPDATE AVAILABLE':'NO UPDATE'
  firmware.current_version=a.installed_version;firmware.value=a.latest_version
  otaPercent=a.update_percentage??(typeof a.in_progress==='number'?a.in_progress:null)
  if(!otaSending)otaMessage=flag||(update?.state==='on'?'available':'waiting')
  metaOTA.auto=read('switch/Zeref Auto install').toUpperCase()
  for(const k of ['begin','end'])metaOTA[k]=read('time/Zeref OTA '+k)
  for(const k of ['last check','next check','release notes','countdown','history','hardware','esphome','uptime','ip','mac','size','pm backup'])metaOTA[k]=read('sensor/Zeref OTA '+k)
  metaOTA['release notes']||=a.release_summary||''
  paintFirmware()
 }
 systemUI()
 this.updates.push(syncSystem)
 syncSystem()
 if(live&&admin()&&can('button/Zeref Check firmware')&&errorsOTA.includes(otaMessage)&&Date.now()-(this.retried||0)>60000){
  this.retried=Date.now();otaSend(false)
 }
   }
   const cards=[]
   const titles=[[['Микроклимат','Mikroklimat','Indoor climate'],['Состав воздуха','Skład powietrza','Air composition']],[],[],[],[],[],[],[],[]]
   if([0,4,7,8].includes(this.tab))area.className='columns'
   const getCard=(n)=>{
    const section=this.tab===0?(n>=3&&n<=9?1:0):this.tab===4?+(n>=40):this.tab===7?+(n>=60):this.tab===8?+(n>=74):0
    if(!cards[section]){
     const card=cards[section]=add(area,'ha-card')
     const extraTitle=this.tab===0?titles[0][section][i]:this.tab===4&&section?t('Звук','Dźwięk','Sound'):this.tab===7&&section?t('Сервис','Serwis','Service'):this.tab===8?(section?'G8 – G15':'G0 – G7'):groups[this.tab][i]
     add(card,'h3',extraTitle)
    }
    return cards[section]
   }
   let missing=0;
   for(const [g,d,ru,pl,k] of rows){
    if(k===keySummary)continue
    const extra=[[],[],['LED ring enabled','Illuminance','LED ring status','Quiet night status'],['Illuminance'],[],[],[],[],['Radar minimal output']];
    if(g!==this.tab&&!extra[this.tab]?.includes(k))continue;
    const idx=rows.findIndex(r=>r[4]===k)
    if((!expert&&expertRows.includes(idx))||(native&&((idx>=45&&idx<=53)||(idx>=59&&idx<=65))))continue
    const id=m[k],title=labels[k][i],row=add(getCard(idx),'div','','row');icon(row,icons[idx]||groupIcons[g]);add(row,'span',title);
    if(!id){add(row,'small',t('Нет в HA','Brak w HA','Missing in HA'));missing++;continue}
    const s=h.states[id];let el,update=()=>{};
    if(d==='switch'){
     el=add(row,'button','','switch');el.onclick=()=>svc(id,'toggle');update=a=>{let on=a.state==='on';el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))}
    }else if(d==='button'){
     el=add(row,'button',t('Запустить','Uruchom','Run'));if(k.startsWith('Factory'))el.className='bad';
     el.onclick=()=>{if(confirm(title+'?')&&(!k.startsWith('Factory')||prompt('RESET')==='RESET'))svc(id,'press')}
    }else if(d==='select'){
     el=select(row,fx,fxNames[i],option=>svc(id,'select_option',{option}));update=a=>el.value=a.state
    }else if(d==='time'||d==='number'){
     const box=add(row,'label');el=add(box,'input');el.type=d;const a=s.attributes;
     if(d==='number'){for(const prop of ['step','min','max'])if(a[prop]!=null)el[prop]=a[prop];add(box,'small',a.unit_of_measurement||'')}
     el.onchange=()=>{if(!el.value||!el.reportValidity())return;svc(id,'set_value',d==='time'?{time:el.value.length===5?el.value+':00':el.value}:{value:Number(el.value)})};
     update=a=>{if(root.activeElement!==el)el.value=d==='time'?a.state.slice(0,5):isFinite(+a.state)?a.state:''}
    }else{
     el=add(row,'button','','value');el.onclick=()=>info(id);update=a=>{const loc=this.h.states[m['UI '+k]];el.textContent=val(loc&&!['unknown','unavailable'].includes(loc.state)?loc:a,k)}
    }
    el.ariaLabel=title;this.updates.push(()=>{const a=this.h.states[id];el.disabled=(['button','switch','select','time','number'].includes(d)&&!this.h.user?.is_admin&&[51,52,53,63,64,65].includes(rows.findIndex(r=>r[4]===k)))||!a||a.state==='unavailable'||this.h.states[lang]?.state==='unavailable';if(a)update(a)})
   }
   add(main,'footer','Zeref HA 0.8.0  ·  '+(missing?t('Недоступно','Niedostępne','Missing')+' '+missing:native?'Zeref API v1':'ESPHome'),'hint')
  }
  this.updates.forEach(fn=>fn())
 }
}
class Panel extends HTMLElement {
 constructor(){
  super()
  const root=this.attachShadow({mode:'open'})
  root.innerHTML=`<style>:host{display:block;height:100%;overflow:auto;background:var(--primary-background-color);color:var(--primary-text-color)}
  .device{align-items:center}.device button,dialog button{font:inherit;margin:0;color:var(--primary-color,#038dbb);padding:6px;min-height:36px}
  .device .rename{margin-right:auto}.device .rename[hidden]{display:none}
  dialog{width:min(360px,calc(100vw - 64px));border:1px solid var(--divider-color);border-radius:18px;background:var(--card-background-color,white);color:inherit;padding:20px}
  dialog::backdrop{background:#0006}dialog label{font-size:18px;font-weight:500}dialog form{display:grid;gap:12px}
  dialog input{padding:12px;border-radius:10px;border:1px solid var(--divider-color);min-width:0;color:inherit;background:var(--secondary-background-color);font:inherit}
  dialog form>div{display:flex;gap:6px;flex-wrap:wrap}dialog button:first-child{margin-right:auto}dialog button[type=submit]{background:var(--primary-color,#038dbb);color:var(--text-primary-color,white);border-radius:12px;padding:0 12px}
  dialog output{color:var(--error-color,#b00020);overflow-wrap:anywhere}dialog small{color:var(--secondary-text-color)}
  header{display:flex;align-items:center;gap:12px;padding:8px 14px;background:var(--card-background-color);border-bottom:1px solid var(--divider-color);position:sticky;top:0;z-index:3}
  select{min-width:0;max-width:70%;text-overflow:ellipsis;padding:10px;border:1px solid var(--divider-color);border-radius:12px;color:inherit;background:var(--card-background-color);font:inherit}
  a{color:var(--primary-color,#03a9f4);text-decoration:none}.device{max-width:1120px;margin:auto;padding:12px 20px 0;font-size:13px;color:var(--secondary-text-color);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;overflow-wrap:anywhere}.device[hidden]{display:none}.device span{margin-right:12px}p{margin:28px;line-height:1.55}button{margin-left:auto;background:none;border:0;color:inherit;font-size:22px;cursor:pointer}</style>
  <header><ha-menu-button></ha-menu-button><select aria-label="Zeref"></select><button aria-label="Refresh"><ha-icon icon="mdi:refresh"></ha-icon></button></header><dialog aria-labelledby="name-title"><form><label for="alias" id="name-title"></label><input id="alias" maxlength="128" required><small></small><output role="alert"></output><div><button type="button"></button><button type="button"></button><button type="submit"></button></div></form></dialog><div class="device" hidden><span></span><button class="rename"></button> <a target="_blank" rel="noopener noreferrer"></a></div><p></p><div></div>`
  this.menu=root.querySelector('ha-menu-button')
  this.choice=root.querySelector('select')
  this.msg=root.querySelector('p')
  this.body=root.lastElementChild
  this.device=root.querySelector('.device')
  this.rename=root.querySelector('.rename')
  this.rename.onclick=()=>this.editName()
  this.link=this.device.querySelector('a')
  this.choice.onchange=()=>{this.selectedEntity=this.choice.value;this.render(true)}
  root.querySelector('button').onclick=()=>this.refresh()
  this.reg=[]
 }
 editName(){
  const id=this.reg.find(x=>x.entity_id===this.selectedEntity)?.device_id,dev=this.h.devices?.[id]
  if(!id||!dev||!this.h.user?.is_admin)return
  const idx=languages.indexOf(this.h.states[this.selectedEntity]?.state)
  const t=(...a)=>a[idx<0?2:idx]
  const dialog=this.shadowRoot.querySelector('dialog'),form=dialog.querySelector('form')
  const field=form.querySelector('input'),error=form.querySelector('output')
  const buttons=[...form.querySelectorAll('button')]
  form.querySelector('label').textContent=t('Имя устройства в HA','Nazwa urządzenia w HA','Device name in HA')
  form.querySelector('small').textContent=t('Комната добавляется автоматически.','Pomieszczenie jest dodawane automatycznie.','The room is added automatically.')
  field.value=dev.name_by_user||dev.name||''
  buttons[0].textContent=t('По умолчанию','Domyślna','Use default')
  buttons[1].textContent=t('Отмена','Anuluj','Cancel')
  buttons[2].textContent=t('Сохранить','Zapisz','Save')
  error.textContent=''
  let pending=false
  const save=async name=>{
   if(pending||!this.h.user?.is_admin)return
   if(name===''){field.focus();error.textContent=t('Введи имя','Wpisz nazwę','Enter a name');return}
   pending=true;buttons.forEach(b=>b.disabled=true);field.disabled=true
   try{
    await this.h.callWS({type:'config/device_registry/update',device_id:id,name_by_user:name})
    dialog.close()
   }catch(e){error.textContent=t('Ошибка сохранения. ','Błąd zapisu. ','Save failed. ')+String(e.message||e)}
   finally{pending=false;buttons.forEach(b=>b.disabled=false);field.disabled=false}
  }
  dialog.oncancel=e=>{if(pending)e.preventDefault()}
  buttons[0].onclick=()=>save(null)
  buttons[1].onclick=()=>dialog.close()
  form.onsubmit=e=>{e.preventDefault();save(field.value.trim())}
  dialog.showModal();field.select()
 }
 set narrow(v){this.menu.narrow=v}
 connectedCallback(){if(this.h)this.refresh()}
 disconnectedCallback(){this.seq=(this.seq||0)+1;this.sub?.();this.sub=null;this.started=false}
 set hass(h){
  this.h=h;this.menu.hass=h
  if(!this.started&&this.isConnected)this.refresh()
  if(this.states!==h.states||this.devices!==h.devices||this.areas!==h.areas||this.admin!==h.user?.is_admin||this.tz!==h.config?.time_zone){this.tz=h.config?.time_zone;this.admin=h.user?.is_admin;this.areas=h.areas;this.devices=h.devices;this.states=h.states;this.render()}
 }
 async refresh(registryEvent=false){
  this.started=true
  const seq=this.seq=(this.seq||0)+1
  try{
   const reg=await this.h.callWS({type:'config/entity_registry/list'})
   if(seq!==this.seq)return
   this.reg=reg
   const keepTest=registryEvent&&this.card?.tab===14
   if(keepTest){
    this.card.registry=reg
    this.card.count=-1 // recheck the selected station even for a one-for-one rename
   }
   this.render(!keepTest)
   if(!this.sub&&this.h.connection?.subscribeEvents){
    const unsub=await this.h.connection.subscribeEvents(()=>this.refresh(true),'entity_registry_updated')
    if(seq!==this.seq)unsub();else this.sub=unsub
   }
  }catch{if(seq===this.seq&&!(registryEvent&&this.card?.tab===14))this.render(true)}
 }
 render(force=false){
  const h=this.h,idx=['ru','pl','en'].indexOf(h.language),i=idx<0?2:idx
  const devices=new Map()
  const areaFor=dev=>dev?.area_id?h.areas?.[dev.area_id]?.name?.trim()||'':''
  const withArea=(name,area)=>area&&!name.endsWith('('+area+')')?name+' ('+area+')':name
  for(const r of this.reg){
   const id=r.entity_id,s=h.states[id]
   if(!r.device_id||!['esphome','zeref_comfort_air'].includes(r.platform)||!id.startsWith('select.')||!s)continue
   if(!labels['Zeref UI language'].some(n=>r.original_name===n||s.attributes.friendly_name?.endsWith(n)))continue
   const dev=h.devices?.[r.device_id]
   const name=dev?.name_by_user||dev?.name||s.attributes.friendly_name||id
   devices.set(id,withArea(name,areaFor(dev)))
  }
  const sig=JSON.stringify([...devices])
  if(force||sig!==this.sig){
   this.sig=sig
   this.choice.replaceChildren()
   for(const [id,name] of devices){
    const duplicate=[...devices.values()].filter(x=>x===name).length>1
    this.choice.add(new Option(duplicate?name+' · '+id:name,id))
   }
   if(!devices.has(this.selectedEntity))this.selectedEntity=this.choice.value
   this.choice.value=this.selectedEntity
   this.choice.hidden=!devices.size
   this.msg.hidden=!!devices.size
   if(!force&&this.card&&this.card.cfg.language_entity===this.selectedEntity){
    this.card.hass=h
   }else{
   this.body.replaceChildren();this.card=null
   if(this.selectedEntity){
    const c=this.card=document.createElement('zeref-air-view')
    c.fetched=true;c.registry=this.reg;c.setConfig({language_entity:this.selectedEntity})
    this.body.append(c)
   }
   }
  }
  this.msg.textContent=['В настройках интеграции Zeref Comfort Air добавьте станцию Zeref API или подключите её через ESPHome. Включите «Язык панели» и нажмите ↻.','W ustawieniach Zeref Comfort Air dodaj stację Zeref API lub połącz ją przez ESPHome. Włącz „Język panelu” i naciśnij ↻.','Add a Zeref API station in Zeref Comfort Air settings or pair via ESPHome. Enable Zeref UI language and press ↻.'][i]
  this.device.hidden=!this.card
  if(this.card){
   const rec=this.reg.find(x=>x.entity_id===this.selectedEntity)
   const dev=h.devices?.[rec?.device_id]
   const lang=languages.indexOf(h.states[this.selectedEntity]?.state)
   const loc=lang<0?i:lang
   const brand=dev?.manufacturer?.toLowerCase()==='zeref'?'Zeref':dev?.manufacturer
   const model=dev?.model==='comfort_air'?'Comfort Air':dev?.model
   this.rename.hidden=!h.user?.is_admin||!dev
   this.rename.textContent=['Переименовать','Zmień nazwę','Rename'][loc]
   const area=areaFor(dev)
   this.choice.title=devices.get(this.selectedEntity)||''
   this.device.firstElementChild.textContent=[withArea([brand,model].filter(Boolean).join(' · ')||dev?.name_by_user||dev?.name||'Zeref',area),dev?.sw_version?.split(' ')[0]].filter(Boolean).join(' · ')
   this.link.hidden=true;this.link.removeAttribute('href')
   const url=stationURL(dev)
   if(url){
    this.link.href=url.href
    this.link.textContent=['Открыть веб-панель','Otwórz panel WWW','Open web panel'][loc]
    this.link.hidden=false
   }
   this.card.rooms=devices
   this.card.chooseRoom=id=>{this.selectedEntity=id;this.render(true)}
   this.card.hass=h
  }
 }
}
if(!customElements.get('zeref-air-view'))customElements.define('zeref-air-view',Zeref)
if(!customElements.get('zeref-air-panel'))customElements.define('zeref-air-panel',Panel)
})();
