"""Fixed wire slots. Recognize historical RU, PL and EN original names only."""
from dataclasses import dataclass

DOMAIN = "zeref_comfort_air"


@dataclass(frozen=True)
class Field:
    domain: str
    name: str
    aliases: tuple[str, ...] = ()


FIELDS = {
    0: Field("sensor", "Zeref Air Quality (prototype)", ('Индекс качества воздуха', 'Wskaźnik jakości powietrza')),
    1: Field("sensor", "Zeref air quality category", ('Качество воздуха', 'Jakość powietrza')),
    2: Field("sensor", "Zeref air quality main reason", ('Основной фактор', 'Główny czynnik')),
    3: Field("sensor", "CO2", ('CO₂',)),
    4: Field("sensor", "PM2.5"),
    5: Field("sensor", "PM10"),
    6: Field("sensor", "PM1.0"),
    7: Field("sensor", "PM4.0"),
    8: Field("sensor", "VOC index", ('Индекс VOC', 'Indeks VOC')),
    9: Field("sensor", "NOx index", ('Индекс NOx', 'Indeks NOx')),
    10: Field("sensor", "Air temperature", ('Температура воздуха', 'Temperatura powietrza')),
    11: Field("sensor", "Relative humidity", ('Относительная влажность', 'Wilgotność względna')),
    12: Field("sensor", "Zeref room comfort", ('Микроклимат', 'Komfort w pomieszczeniu')),
    13: Field("sensor", "Illuminance", ('Освещённость', 'Natężenie oświetlenia')),
    14: Field("sensor", "UV index", ('УФ-индекс', 'Indeks UV')),
    15: Field("sensor", "Zeref air quality summary", ('Сводка по воздуху', 'Podsumowanie jakości powietrza')),
    16: Field("sensor", "PM2.5 rolling mean (up to 24h)", ('Среднее PM2.5 за период до 24 ч', 'Średnia PM2.5 do 24 h')),
    17: Field("sensor", "PM10 rolling mean (up to 24h)", ('Среднее PM10 за период до 24 ч', 'Średnia PM10 do 24 h')),
    18: Field("sensor", "PM 24h data coverage", ('Время наблюдения за сутки', 'Czas pomiarów w ciągu doby')),
    19: Field("sensor", "PM2.5 24h to WHO guideline", ('PM2.5 к ориентиру ВОЗ', 'PM2.5 względem zaleceń WHO')),
    20: Field("sensor", "PM10 24h to WHO guideline", ('PM10 к ориентиру ВОЗ', 'PM10 względem zaleceń WHO')),
    21: Field("sensor", "WHO 24h PM guideline status", ('Сравнение с рекомендациями ВОЗ', 'Porównanie z zaleceniami WHO')),
    22: Field("switch", "Presence lamp", ('Светильник при входе', 'Lampka po wejściu')),
    23: Field("switch", "Lamp only during quiet hours", ('Только в ночные часы', 'Tylko w godzinach nocnych')),
    24: Field("number", "Lamp brightness", ('Яркость светильника', 'Jasność lampki')),
    25: Field("number", "Lamp duration", ('Время свечения', 'Czas świecenia')),
    26: Field("number", "Lamp rearm delay", ('Время отсутствия для нового запуска', 'Czas nieobecności do ponownego włączenia')),
    27: Field("number", "Lamp darkness threshold", ('Порог темноты', 'Próg ciemności')),
    28: Field("switch", "LED ring enabled", ('Питание кольца и светильника', 'Włącznik pierścienia i lampki')),
    29: Field("sensor", "LED ring status", ('Состояние кольца', 'Stan pierścienia')),
    30: Field("select", "Ring effect", ('Эффект кольца', 'Efekt pierścienia')),
    31: Field("switch", "LED ring only on presence", ('Индикация только при присутствии', 'Sygnalizacja tylko przy obecności')),
    32: Field("switch", "LED ring auto brightness", ('Автояркость индикации', 'Automatyczna jasność sygnalizacji')),
    33: Field("number", "LED ring brightness", ('Ручная яркость индикации', 'Ręczna jasność sygnalizacji')),
    34: Field("button", "LED ring wire test", ('Проверить цвета кольца', 'Test kolorów pierścienia')),
    35: Field("switch", "Quiet night mode", ('Ночной режим', 'Tryb nocny')),
    36: Field("sensor", "Quiet night status", ('Состояние ночного режима', 'Stan trybu nocnego')),
    37: Field("time", "Quiet hours start", ('Начало ночи', 'Początek nocy')),
    38: Field("time", "Quiet hours end", ('Конец ночи', 'Koniec nocy')),
    39: Field("number", "Quiet hours LED maximum brightness", ('Предел яркости индикации ночью', 'Limit jasności sygnalizacji w nocy')),
    40: Field("switch", "Buzzer enabled", ('Звуковые предупреждения', 'Alarmy dźwiękowe')),
    41: Field("button", "Buzzer test", ('Проверить звук', 'Test dźwięku')),
    42: Field("binary_sensor", "Presence", ('Присутствие человека', 'Obecność osoby')),
    43: Field("sensor", "Presence distance", ('Расстояние до человека', 'Odległość od osoby')),
    44: Field("binary_sensor", "Radar raw presence", ('Необработанный сигнал радара', 'Surowy sygnał radaru')),
    54: Field("binary_sensor", "Ambient light sensor available", ('Датчик света доступен', 'Czujnik światła dostępny')),
    55: Field("sensor", "Wi-Fi RSSI", ('Уровень Wi-Fi', 'Siła sygnału Wi-Fi')),
    56: Field("sensor", "ESP free heap", ('Свободная память ESP', 'Wolna pamięć ESP')),
    57: Field("sensor", "ESP main loop time", ('Время цикла ESP', 'Czas pętli ESP')),
    58: Field("sensor", "ESP reset reason", ('Причина перезапуска ESP', 'Przyczyna restartu ESP')),
    66: Field("sensor", "Radar G0 energy", ('Энергия зоны G0', 'Energia strefy G0')),
    67: Field("sensor", "Radar G1 energy", ('Энергия зоны G1', 'Energia strefy G1')),
    68: Field("sensor", "Radar G2 energy", ('Энергия зоны G2', 'Energia strefy G2')),
    69: Field("sensor", "Radar G3 energy", ('Энергия зоны G3', 'Energia strefy G3')),
    70: Field("sensor", "Radar G4 energy", ('Энергия зоны G4', 'Energia strefy G4')),
    71: Field("sensor", "Radar G5 energy", ('Энергия зоны G5', 'Energia strefy G5')),
    72: Field("sensor", "Radar G6 energy", ('Энергия зоны G6', 'Energia strefy G6')),
    73: Field("sensor", "Radar G7 energy", ('Энергия зоны G7', 'Energia strefy G7')),
    74: Field("sensor", "Radar G8 energy", ('Энергия зоны G8', 'Energia strefy G8')),
    75: Field("sensor", "Radar G9 energy", ('Энергия зоны G9', 'Energia strefy G9')),
    76: Field("sensor", "Radar G10 energy", ('Энергия зоны G10', 'Energia strefy G10')),
    77: Field("sensor", "Radar G11 energy", ('Энергия зоны G11', 'Energia strefy G11')),
    78: Field("sensor", "Radar G12 energy", ('Энергия зоны G12', 'Energia strefy G12')),
    79: Field("sensor", "Radar G13 energy", ('Энергия зоны G13', 'Energia strefy G13')),
    80: Field("sensor", "Radar G14 energy", ('Энергия зоны G14', 'Energia strefy G14')),
    81: Field("sensor", "Radar G15 energy", ('Энергия зоны G15', 'Energia strefy G15')),
    82: Field("select", "Zeref UI language", ('Язык панели', 'Język panelu')),
    83: Field("select", "Zeref Interface mode"),
    84: Field("text", "Zeref Manual zone"),
    85: Field("text", "Zeref Room name"),
    86: Field("select", "Zeref Radar profile"),
    87: Field("number", "Zeref Radar manual range"),
    88: Field("select", "Zeref Night scene"),
    89: Field("number", "Zeref Ring power limit"),
    90: Field("number", "Zeref Ring glare"),
    91: Field("sensor", "Zeref Clock zone"),
    92: Field("text", "Zeref Airing log"),
    93: Field("sensor", "Zeref Ring power"),
    94: Field("sensor", "Zeref Ambient estimate"),
    95: Field("sensor", "Zeref Thermal status"),
    96: Field("sensor", "Zeref Thermal series"),
    97: Field("sensor", "Zeref Service health"),
    98: Field("sensor", "Zeref Service boot"),
    99: Field("sensor", "Zeref OTA uptime"),
    100: Field("sensor", "Zeref OTA ip"),
    101: Field("sensor", "Zeref OTA mac"),
    102: Field("sensor", "Zeref OTA hardware"),
    103: Field("sensor", "Zeref OTA esphome"),
    104: Field("sensor", "Zeref OTA pm backup"),
    105: Field("sensor", "Zeref Occupancy ratio"),
    106: Field("sensor", "Zeref WiFi switch"),
    107: Field("time", "Zeref OTA begin"),
    108: Field("time", "Zeref OTA end"),
    109: Field("button", "Zeref Service probe"),
}

BY_NAME = {
    (field.domain, name): slot
    for slot, field in FIELDS.items()
    for name in (field.name, *field.aliases)
}
PLATFORMS = sorted({f.domain for f in FIELDS.values()})
UNITS = {
    0: "pt", 3: "ppm", 4: "µg/m³", 5: "µg/m³", 6: "µg/m³", 7: "µg/m³",
    10: "°C", 11: "%", 13: "lx", 14: "UVI", 16: "µg/m³", 17: "µg/m³",
    18: "min", 19: "×", 20: "×", 24: "%", 25: "min", 26: "s", 27: "lx",
    33: "%", 39: "%", 43: "cm", 55: "dBm", 56: "B", 57: "ms",
    **{i: "dB" for i in range(66, 82)}, 87: "cm", 89: "mW", 90: "lx",
    93: "mW", 94: "lx", 105: "%",
}
NUMERIC = set(UNITS) | {8, 9}
RANGES = {
    24: (1, 100, 1), 25: (1, 60, 1), 26: (1, 600, 1), 27: (1, 500, 1),
    33: (0.1, 100, 0.1), 39: (0, 15, 0.1), 87: (0, 800, 25),
    89: (0, 4800, 5), 90: (0, 10000, 1),
}
OPTIONS = {
    30: ["Air Quality", "Air Quality Pulse", "Rainbow", "Moving dot", "Breathing", "Off", "RGB test"],
    82: ["Русский", "Polski", "English"], 83: ["Setup", "Standard", "Expert"],
    86: ["Manual", "Bedroom", "Living room", "Hallway", "Office"],
    88: ["Disabled", "Guide", "Dawn", "Guide + dawn"],
}
