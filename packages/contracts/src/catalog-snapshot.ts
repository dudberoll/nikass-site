export type CatalogApiProduct = {
  slug: string;
  name: string;
  category: string;
  discounted?: boolean;
  images: string[];
  imageSrcSet?: string;
  shortDescription: string;
  description: string;
  characteristics: Record<string, string>;
  packageContents: string[];
  warranty?: string;
  variants: Array<{
    sku: string;
    label: string;
    price: number;
    oldPrice?: number;
    availability: "in-stock" | "preorder" | "unavailable";
    salesMode?: "manager";
    image?: string;
    imageSrcSet?: string;
  }>;
};

// shortcut: this product snapshot stays fixed until refreshed and the site is rebuilt.
export const catalogSnapshot: CatalogApiProduct[] = [
  {
    slug: "test", name: "test", category: "solnechnye-paneli", images: [],
    shortDescription: "", description: "", characteristics: { Артикул: "test" }, packageContents: [],
    variants: [{ sku: "test", label: "Основной вариант", price: 30, availability: "in-stock" }],
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-500w-160000mah",
    "name": "Источник бесперебойного питания 500 Вт 160000 mAh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-69_Z1fziuq.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w",
    "shortDescription": "Источник бесперебойного питания 500 Вт 160000 mAh",
    "description": "Источник бесперебойного питания 500 Вт 160000 mAh",
    "characteristics": {
      "Модель": "NS69-500",
      "Номинальная выходная мощность": "500 Вт",
      "Ёмкость": "537,6 Вт·ч (расчёт по 12,8 В × 42 А·ч)",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 42 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "168 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500+ циклов до остаточной ёмкости 80 % и более",
      "Рабочая температура": "0…+40 °C",
      "AC-выход": "220 В, 2 розетки",
      "DC-выход": "12 В, 4 разъёма",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Общее количество выходов": "10",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Через DC / XT-60",
      "Максимальная мощность солнечного входа": "До 200 Вт",
      "Сквозная зарядка": "Поддерживается",
      "Дисплей": "Напряжение батареи, уровень заряда, индикация зарядки и состояния выходов",
      "Размеры станции": "23,7 × 16,5 × 22,1 см",
      "Вес": "5,2 кг",
      "Размеры упаковки": "33,5 × 22 × 26 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции - подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-69-500",
        "label": "L4 — 500 Вт",
        "price": 23150,
        "availability": "in-stock",
        "image": "/catalog-images/sl-69_Z1fziuq.webp",
        "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-elektrostantsiya-168000-mah-600w",
    "name": "Источник бесперебойного питания 168000 mAh 600W",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-63_Z1qRJUq.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-63_Z1O1nMb.webp 96w, /catalog-images/sl-63_Z1Dfcp0.webp 160w, /catalog-images/sl-63_Z1qRJUq.webp 320w, /catalog-images/sl-63_ZAprEp.webp 640w, /catalog-images/sl-63_Z1aK5Gi.webp 960w, /catalog-images/sl-63_x5VLF.webp 1200w",
    "shortDescription": "Портативная зарядная станция NS-63 для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "description": "Портативная зарядная станция NS-63 для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "characteristics": {
      "Модель": "NS63-600",
      "Номинальная выходная мощность": "600 Вт",
      "Ёмкость": "537,6 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 42 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "168 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "AC-выход": "220 В, чистая синусоида",
      "DC-выход": "12 В",
      "USB-A": "18 Вт, 5 портов",
      "USB-C": "18 Вт, 1 порт",
      "Беспроводная зарядка": "Нет",
      "Форма выходного сигнала": "Чистая синусоида",
      "Общее количество выходов": "11",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Дисплей": "Напряжение батареи, уровень заряда, выходная мощность и индикация активных выходов",
      "Размеры станции": "29,5 × 20,5 × 25,2 см",
      "Вес": "6,15 кг",
      "Размеры упаковки": "35,5 × 26,5 × 37 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции - подарок от продавца: LED-фонарики — 3 Вт"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-63-600",
        "label": "600 Вт · 168 000 мАч · 537,6 Вт·ч",
        "price": 30080,
        "availability": "in-stock",
        "image": "/catalog-images/sl-63_Z1qRJUq.webp",
        "imageSrcSet": "/catalog-images/sl-63_Z1O1nMb.webp 96w, /catalog-images/sl-63_Z1Dfcp0.webp 160w, /catalog-images/sl-63_Z1qRJUq.webp 320w, /catalog-images/sl-63_ZAprEp.webp 640w, /catalog-images/sl-63_Z1aK5Gi.webp 960w, /catalog-images/sl-63_x5VLF.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-300vt-64000-mah-205wh",
    "name": "Резервный источник питания 300 Вт 64000 mAh 205Wh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-93_lgkaN.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w",
    "shortDescription": "Резервный источник питания 300 Вт 64000 mAh 205Wh",
    "description": "Резервный источник питания 300 Вт 64000 mAh 205Wh",
    "characteristics": {
      "Модель": "NS93-300",
      "Номинальная выходная мощность": "300 Вт",
      "Ёмкость": "205 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 16 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "64 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500 циклов",
      "Температура зарядки": "0…+40 °C",
      "Рабочая температура": "−10…+40 °C",
      "AC-выход": "220 В, 300 Вт",
      "DC-выход": "12 В / 5 А",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Беспроводная зарядка": "Нет",
      "Общее количество выходов": "8",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Напряжение солнечного входа": "18 В",
      "Дисплей": "Напряжение аккумулятора, уровень заряда и индикация активных выходов",
      "Размеры станции": "21,5 × 12,3 × 13 см",
      "Вес": "2,77 кг",
      "Размеры упаковки": "30 × 18 × 20 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-93-300",
        "label": "300 Вт · 64 000 мАч · 205 Вт·ч",
        "price": 11630,
        "availability": "in-stock",
        "image": "/catalog-images/sl-93_lgkaN.webp",
        "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah",
    "name": "Источник бесперебойного питания 150 Вт 48000 mAh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-69_Z1fziuq.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w",
    "shortDescription": "Портативная зарядная станция для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "description": "Портативная зарядная станция NS-69 для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "characteristics": {
      "Модель": "NS69-150",
      "Номинальная выходная мощность": "150 Вт",
      "Ёмкость": "153,6 Вт·ч (расчёт по 12,8 В × 12 А·ч)",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 12 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "48 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500+ циклов до остаточной ёмкости 80 % и более",
      "Рабочая температура": "0…+40 °C",
      "AC-выход": "220 В, 2 розетки",
      "DC-выход": "12 В, 4 разъёма",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Общее количество выходов": "10",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Через DC / XT-60",
      "Максимальная мощность солнечного входа": "До 200 Вт",
      "Сквозная зарядка": "Поддерживается",
      "Дисплей": "Напряжение батареи, уровень заряда, индикация зарядки и состояния выходов",
      "Размеры станции": "23,7 × 16,5 × 22,1 см",
      "Вес": "2,38 кг",
      "Размеры упаковки": "33,5 × 22 × 26 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции - подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-69-150",
        "label": "L1 — 150 Вт",
        "price": 9680,
        "availability": "in-stock",
        "image": "/catalog-images/sl-69_Z1fziuq.webp",
        "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-elektrostantsiya-320000-mah-1000w-1024wh",
    "name": "Источник бесперебойного питания 320000 mAh 1000W",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-66_1GImIh.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-66_Z1fLLWo.webp 96w, /catalog-images/sl-66_1NReYi.webp 160w, /catalog-images/sl-66_1GImIh.webp 320w, /catalog-images/sl-66_P7h09.webp 640w, /catalog-images/sl-66_Z1tNHY.webp 960w, /catalog-images/sl-66_AwtiQ.webp 1200w",
    "shortDescription": "Портативная электростанция NS-66 1.000 Вт: независимое энергоснабжение для путешествий, дома и приключений!",
    "description": "Портативная электростанция NS-66 1.000 Вт: независимое энергоснабжение для путешествий, дома и приключений!",
    "characteristics": {
      "Модель": "NS66-1000",
      "Номинальная выходная мощность": "1 000 Вт",
      "Ёмкость": "1 024 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "25,6 В / 40 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "320 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "AC-выход": "220 В, 2 розетки",
      "DC-выход": "24 В, 1 выход",
      "USB-A": "18 Вт, 5 портов",
      "USB-C": "18 Вт, 1 порт",
      "Беспроводная зарядка": "Нет",
      "Форма выходного сигнала": "Чистая синусоида",
      "Общее количество выходов": "11",
      "Напряжение зарядки": "29,2 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Солнечный вход": "18 В × 2, до 100 Вт + 100 Вт",
      "Дисплей": "Напряжение батареи, уровень заряда, входная и выходная мощность",
      "Размеры станции": "37 × 23 × 21 см",
      "Вес": "9,65 кг",
      "Размеры упаковки": "42 × 30 × 37 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: 2 LED-фонарика и Powerbank 50 000 mAh"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-66-1000",
        "label": "Основной вариант",
        "price": 52750,
        "availability": "in-stock",
        "image": "/catalog-images/sl-66_1GImIh.webp",
        "imageSrcSet": "/catalog-images/sl-66_Z1fLLWo.webp 96w, /catalog-images/sl-66_1NReYi.webp 160w, /catalog-images/sl-66_1GImIh.webp 320w, /catalog-images/sl-66_P7h09.webp 640w, /catalog-images/sl-66_Z1tNHY.webp 960w, /catalog-images/sl-66_AwtiQ.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-2",
    "name": "Резервный источник питания 150 Вт 48000 mAh 153.6Wh Черный",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp"
    ],
    "imageSrcSet": "/catalog-images/sl31-stantsiya-150w-_-300w_2jP1jP.webp 96w, /catalog-images/sl31-stantsiya-150w-_-300w_SWmo8.webp 160w, /catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp 320w, /catalog-images/sl31-stantsiya-150w-_-300w_1EqM4O.webp 640w, /catalog-images/sl31-stantsiya-150w-_-300w_Zqo0uf.webp 960w, /catalog-images/sl31-stantsiya-150w-_-300w_Z1lnUGy.webp 1200w",
    "shortDescription": "Портативная зарядная станция NS-31 для дома, дачи и поездок. Может заряжаться от сети и солнечной панели, а внешний аккумулятор позволяет увеличить запас энергии.",
    "description": "Портативная зарядная станция NS-31 для дома, дачи и поездок. Может заряжаться от сети и солнечной панели, а внешний аккумулятор позволяет увеличить запас энергии.",
    "characteristics": {
      "Модель": "NS31-L1",
      "Номинальная выходная мощность": "150 Вт",
      "Ёмкость": "153,6 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 12 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "48 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500 циклов",
      "Температура зарядки": "0…+40 °C",
      "Рабочая температура": "−10…+40 °C",
      "AC-выход": "220 В, 150 Вт",
      "DC-выход": "12 В / 5 А",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Беспроводная зарядка": "Нет",
      "Форма выходного сигнала": "Синусоида",
      "Общее количество выходов": "10",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Максимальная мощность солнечного входа": "До 100 Вт",
      "Подключение внешнего аккумулятора": "Поддерживается, внешний аккумулятор 12–14,6 В",
      "Дисплей": "Напряжение аккумулятора, уровень заряда и выходная мощность",
      "Размеры станции": "23 × 13 × 22 см",
      "Вес": "2,17 кг",
      "Размеры упаковки": "32,5 × 17,5 × 26 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-31-150",
        "label": "150 Вт · 48 000 мАч · 153,6 Вт·ч",
        "price": 9500,
        "availability": "preorder",
        "image": "/catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp",
        "imageSrcSet": "/catalog-images/sl31-stantsiya-150w-_-300w_2jP1jP.webp 96w, /catalog-images/sl31-stantsiya-150w-_-300w_SWmo8.webp 160w, /catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp 320w, /catalog-images/sl31-stantsiya-150w-_-300w_1EqM4O.webp 640w, /catalog-images/sl31-stantsiya-150w-_-300w_Zqo0uf.webp 960w, /catalog-images/sl31-stantsiya-150w-_-300w_Z1lnUGy.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-153-6wh",
    "name": "Резервный источник питания 150 Вт 48000 mAh 153.6Wh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-93_lgkaN.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w",
    "shortDescription": "Портативная зарядная станция NS-93 для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "description": "Портативная зарядная станция NS-93 для дома и поездок. Помогает оставаться с электричеством там, где нет стабильного доступа к сети.",
    "characteristics": {
      "Модель": "NS93-150",
      "Номинальная выходная мощность": "150 Вт",
      "Ёмкость": "153,6 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 12 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "48 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500 циклов",
      "Температура зарядки": "0…+40 °C",
      "Рабочая температура": "−10…+40 °C",
      "AC-выход": "220 В, 150 Вт",
      "DC-выход": "12 В / 5 А",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Беспроводная зарядка": "Нет",
      "Общее количество выходов": "8",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Напряжение солнечного входа": "18 В",
      "Дисплей": "Напряжение аккумулятора, уровень заряда и индикация активных выходов",
      "Размеры станции": "21,5 × 12,3 × 13 см",
      "Вес": "2,155 кг",
      "Размеры упаковки": "30 × 18 × 20 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-93-150",
        "label": "150 Вт · 48 000 мАч · 153,6 Вт·ч",
        "price": 8430,
        "availability": "in-stock",
        "image": "/catalog-images/sl-93_lgkaN.webp",
        "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-300-vt-96000-mah",
    "name": "Резервный источник питания 300Вт 96000mAh 307,2Wh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp"
    ],
    "imageSrcSet": "/catalog-images/sl31-stantsiya-150w-_-300w_2jP1jP.webp 96w, /catalog-images/sl31-stantsiya-150w-_-300w_SWmo8.webp 160w, /catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp 320w, /catalog-images/sl31-stantsiya-150w-_-300w_1EqM4O.webp 640w, /catalog-images/sl31-stantsiya-150w-_-300w_Zqo0uf.webp 960w, /catalog-images/sl31-stantsiya-150w-_-300w_Z1lnUGy.webp 1200w",
    "shortDescription": "Резервный источник питания 300Вт 96000mAh 307,2Wh",
    "description": "Резервный источник питания 300Вт 96000mAh 307,2Wh",
    "characteristics": {
      "Модель": "NS31-L2",
      "Номинальная выходная мощность": "300 Вт",
      "Ёмкость": "307,2 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 24 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "96 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500 циклов",
      "Температура зарядки": "0…+40 °C",
      "Рабочая температура": "−10…+40 °C",
      "AC-выход": "220 В, 300 Вт",
      "DC-выход": "12 В / 5 А",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Беспроводная зарядка": "Нет",
      "Форма выходного сигнала": "Синусоида",
      "Общее количество выходов": "10",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Максимальная мощность солнечного входа": "До 100 Вт",
      "Подключение внешнего аккумулятора": "Поддерживается, внешний аккумулятор 12–14,6 В",
      "Дисплей": "Напряжение аккумулятора, уровень заряда и выходная мощность",
      "Размеры станции": "23 × 13 × 22 см",
      "Вес": "3,46 кг",
      "Размеры упаковки": "32,5 × 17,5 × 26 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-31-300",
        "label": "300 Вт · 96 000 мАч · 307,2 Вт·ч",
        "price": 15950,
        "availability": "in-stock",
        "image": "/catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp",
        "imageSrcSet": "/catalog-images/sl31-stantsiya-150w-_-300w_2jP1jP.webp 96w, /catalog-images/sl31-stantsiya-150w-_-300w_SWmo8.webp 160w, /catalog-images/sl31-stantsiya-150w-_-300w_2gE8kV.webp 320w, /catalog-images/sl31-stantsiya-150w-_-300w_1EqM4O.webp 640w, /catalog-images/sl31-stantsiya-150w-_-300w_Zqo0uf.webp 960w, /catalog-images/sl31-stantsiya-150w-_-300w_Z1lnUGy.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-300-w-72000-mah",
    "name": "Источник бесперебойного питания 300W 72000mAh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-69_Z1fziuq.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w",
    "shortDescription": "Источник бесперебойного питания 300W 72000mAh",
    "description": "Источник бесперебойного питания 300W 72000mAh",
    "characteristics": {
      "Модель": "NS69-300",
      "Номинальная выходная мощность": "300 Вт",
      "Ёмкость": "230,4 Вт·ч (расчёт по 12,8 В × 18 А·ч)",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 18 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "72 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500+ циклов до остаточной ёмкости 80 % и более",
      "Рабочая температура": "0…+40 °C",
      "AC-выход": "220 В, 2 розетки",
      "DC-выход": "12 В, 4 разъёма",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Общее количество выходов": "10",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Через DC / XT-60",
      "Максимальная мощность солнечного входа": "До 200 Вт",
      "Сквозная зарядка": "Поддерживается",
      "Дисплей": "Напряжение батареи, уровень заряда, индикация зарядки и состояния выходов",
      "Размеры станции": "23,7 × 16,5 × 22,1 см",
      "Вес": "3 кг",
      "Размеры упаковки": "33,5 × 22 × 26 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции - подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-69-300",
        "label": "L2 — 300 Вт",
        "price": 13880,
        "availability": "in-stock",
        "image": "/catalog-images/sl-69_Z1fziuq.webp",
        "imageSrcSet": "/catalog-images/sl-69_2fGNe4.webp 96w, /catalog-images/sl-69_Z1M76n5.webp 160w, /catalog-images/sl-69_Z1fziuq.webp 320w, /catalog-images/sl-69_fdGxK.webp 640w, /catalog-images/sl-69_1K1GAV.webp 960w, /catalog-images/sl-69_Z2quBjM.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-500-vt-112500-mah-360wh",
    "name": "Портативная зарядная станция 500 Вт 112500 mAh 360Wh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-93_lgkaN.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w",
    "shortDescription": "Портативная зарядная станция 500 Вт 112500 mAh 360Wh",
    "description": "Портативная зарядная станция 500 Вт 112500 mAh 360Wh",
    "characteristics": {
      "Модель": "NS93-500",
      "Номинальная выходная мощность": "500 Вт",
      "Ёмкость": "360 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 28 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "112 500 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "Ресурс аккумулятора": "3500 циклов",
      "Температура зарядки": "0…+40 °C",
      "Рабочая температура": "−10…+40 °C",
      "AC-выход": "220 В, 500 Вт",
      "DC-выход": "12 В / 5 А",
      "USB-A": "5 В / 3 А",
      "USB-C": "5 В / 3 А",
      "Беспроводная зарядка": "Нет",
      "Общее количество выходов": "8",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Напряжение солнечного входа": "18 В",
      "Дисплей": "Напряжение аккумулятора, уровень заряда и индикация активных выходов",
      "Размеры станции": "21,5 × 12,3 × 13 см",
      "Вес": "4,375 кг",
      "Размеры упаковки": "30 × 18 × 20 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики с кабелями 5 м"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-93-500",
        "label": "500 Вт · 112 500 мАч · 360 Вт·ч",
        "price": 19200,
        "availability": "in-stock",
        "image": "/catalog-images/sl-93_lgkaN.webp",
        "imageSrcSet": "/catalog-images/sl-93_Ztdfni.webp 96w, /catalog-images/sl-93_ZlR1rK.webp 160w, /catalog-images/sl-93_lgkaN.webp 320w, /catalog-images/sl-93_ZWAiun.webp 640w, /catalog-images/sl-93_Z1t6e44.webp 960w, /catalog-images/sl-93_Z18jPjP.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-elektrostantsiya-560000-mah-2000w-1792wh",
    "name": "Портативная электростанция 560000 mAh 2000W 1792Wh",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl85_28de1o.webp"
    ],
    "imageSrcSet": "/catalog-images/sl85_Z4zLPv.webp 96w, /catalog-images/sl85_Z1m23Mb.webp 160w, /catalog-images/sl85_28de1o.webp 320w, /catalog-images/sl85_1ajRB8.webp 640w, /catalog-images/sl85_Z1QGyqh.webp 960w, /catalog-images/sl85_Za97qU.webp 1200w",
    "shortDescription": "Мощная портативная зарядная станция NS-85 2000 Вт для дома, дачи и автономного питания. Подходит для бытовой техники и электроники, поддерживает зарядку от солнечных панелей.",
    "description": "Мощная портативная зарядная станция NS-85 2000 Вт для дома, дачи и автономного питания. Подходит для бытовой техники и электроники, поддерживает зарядку от солнечных панелей.",
    "characteristics": {
      "Модель": "NS85",
      "Номинальная выходная мощность": "2 000 Вт",
      "Ёмкость": "1 792 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "22,4 В / 80 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "560 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "AC-выход": "220 В, 4 розетки",
      "Авторозетка": "13 В, до 100 Вт",
      "DC-выход": "DC5521, 2 порта",
      "USB-A": "1 × QC 3.0, 18 Вт, 2 × 5 В / 2,4 А",
      "USB-C": "2 × 5 В / 2,4 А, 1 × PD 65 Вт",
      "Форма выходного сигнала": "Синусоида",
      "Общее количество выходов": "10",
      "Зарядка от сети": "Поддерживается",
      "Мощность AC-входа": "До 1 200 Вт",
      "Зарядка от солнечной панели": "Поддерживается",
      "Диапазон солнечного входа": "12–60 В",
      "Максимальная мощность солнечного входа": "До 500 Вт",
      "Дисплей": "Уровень заряда, входная и выходная мощность, частота AC, индикация AC / USB / DC и предупреждений",
      "Размеры станции": "36,5 × 24,5 × 27,5 см",
      "Вес": "16,46 кг",
      "Размеры упаковки": "48 × 35 × 37,5 см"
    },
    "packageContents": [
      "Портативная зарядная станция, AC-адаптер (блок питания), руководство пользователя",
      "Дополнительные опции — подарок от продавца: Powerbank 60 000 mAh"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-85-2000",
        "label": "Основной вариант",
        "price": 73500,
        "availability": "in-stock",
        "image": "/catalog-images/sl85_28de1o.webp",
        "imageSrcSet": "/catalog-images/sl85_Z4zLPv.webp 96w, /catalog-images/sl85_Z1m23Mb.webp 160w, /catalog-images/sl85_28de1o.webp 320w, /catalog-images/sl85_1ajRB8.webp 640w, /catalog-images/sl85_Z1QGyqh.webp 960w, /catalog-images/sl85_Za97qU.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-elektrostantsiya-240000-mah-800w",
    "name": "Источник бесперебойного питания 240000 mAh 800W",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-63_Z1qRJUq.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-63_Z1O1nMb.webp 96w, /catalog-images/sl-63_Z1Dfcp0.webp 160w, /catalog-images/sl-63_Z1qRJUq.webp 320w, /catalog-images/sl-63_ZAprEp.webp 640w, /catalog-images/sl-63_Z1aK5Gi.webp 960w, /catalog-images/sl-63_x5VLF.webp 1200w",
    "shortDescription": "Источник бесперебойного питания 240000 mAh 800W",
    "description": "Источник бесперебойного питания 240000 mAh 800W",
    "characteristics": {
      "Модель": "NS63-800",
      "Номинальная выходная мощность": "800 Вт",
      "Ёмкость": "768 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 60 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "240 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "AC-выход": "220 В, чистая синусоида",
      "DC-выход": "12 В",
      "USB-A": "18 Вт, 5 портов",
      "USB-C": "18 Вт, 1 порт",
      "Беспроводная зарядка": "Нет",
      "Форма выходного сигнала": "Чистая синусоида",
      "Общее количество выходов": "11",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через AC-адаптер",
      "Зарядка от солнечной панели": "Поддерживается",
      "Дисплей": "Напряжение батареи, уровень заряда, выходная мощность и индикация активных выходов",
      "Размеры станции": "29,5 × 20,5 × 25,5 см",
      "Вес": "7,5 кг",
      "Размеры упаковки": "35,5 × 26,5 × 37 см"
    },
    "packageContents": [
      "Зарядная станция, AC-адаптер, руководство пользователя",
      "Дополнительные опции — подарок от продавца: LED-фонарики — 3 Вт"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-63-800",
        "label": "800 Вт · 240 000 мАч · 768 Вт·ч",
        "price": 39350,
        "availability": "in-stock",
        "image": "/catalog-images/sl-63_Z1qRJUq.webp",
        "imageSrcSet": "/catalog-images/sl-63_Z1O1nMb.webp 96w, /catalog-images/sl-63_Z1Dfcp0.webp 160w, /catalog-images/sl-63_Z1qRJUq.webp 320w, /catalog-images/sl-63_ZAprEp.webp 640w, /catalog-images/sl-63_Z1aK5Gi.webp 960w, /catalog-images/sl-63_x5VLF.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-zaryadnaya-stantsiya-sl-54-s-radio-i-bluetooth-150-vt-153-6-vt-ch",
    "name": "Портативная зарядная станция NS-54 с радио и Bluetooth 150 Вт 153.6 Вт·ч",
    "category": "Портативные зарядные станции",
    "images": [
      "/catalog-images/sl-54-speredi-1_Z1Imqbx.webp"
    ],
    "imageSrcSet": "/catalog-images/sl-54-speredi-1_Z8bfUf.webp 96w, /catalog-images/sl-54-speredi-1_1o663c.webp 160w, /catalog-images/sl-54-speredi-1_Z1Imqbx.webp 320w, /catalog-images/sl-54-speredi-1_Z23srAB.webp 640w, /catalog-images/sl-54-speredi-1_1Vb7HC.webp 960w, /catalog-images/sl-54-speredi-1_Z1vChlN.webp 1200w",
    "shortDescription": "Компактная зарядная станция NS-54 для дома, дачи и поездок. Поддерживает зарядку от солнечной панели и дополнена Bluetooth, FM-радио, динамиком и LED-освещением.",
    "description": "Компактная зарядная станция NS-54 для дома, дачи и поездок. Поддерживает зарядку от солнечной панели и дополнена Bluetooth, FM-радио, динамиком и LED-освещением.",
    "characteristics": {
      "Модель": "NS-54",
      "Номинальная выходная мощность": "150 Вт",
      "Ёмкость": "153,6 Вт·ч",
      "Напряжение / ёмкость аккумулятора": "12,8 В / 12 000 мА·ч",
      "Эквивалентная ёмкость при 3,2 В": "48 000 мА·ч",
      "Тип аккумулятора": "LiFePO4",
      "AC-выход": "220 В, 1 розетка",
      "DC-выход": "12 В / 5 А, 4 разъёма DC5521",
      "USB-A": "5 В / 3 А, 4 порта",
      "USB-C": "5 В / 3 А, 2 порта",
      "Форма выходного сигнала": "Синусоида",
      "Общее количество выходов": "11",
      "Напряжение зарядки": "14,6 В",
      "Зарядка от сети": "Через вход DC-IN, 14,6 В",
      "Зарядка от солнечной панели": "Поддерживается",
      "Напряжение солнечного входа": "18 В",
      "LED-освещение": "2 Вт",
      "Bluetooth": "Есть",
      "FM-радио": "Есть",
      "Встроенный динамик": "Есть",
      "Дисплей": "Уровень заряда аккумулятора",
      "Размеры станции": "18 × 11,5 × 19,5 см",
      "Вес": "1,815 кг"
    },
    "packageContents": [
      "Зарядная станция, 2 LED-светильника по 5 Вт, солнечная панель 20 Вт",
      "Дополнительные опции — подарок от продавца: 2 LED-светильника по 5 Вт"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS-54",
        "label": "Основной вариант",
        "price": 10880,
        "availability": "in-stock",
        "image": "/catalog-images/sl-54-speredi-1_Z1Imqbx.webp",
        "imageSrcSet": "/catalog-images/sl-54-speredi-1_Z8bfUf.webp 96w, /catalog-images/sl-54-speredi-1_1o663c.webp 160w, /catalog-images/sl-54-speredi-1_Z1Imqbx.webp 320w, /catalog-images/sl-54-speredi-1_Z23srAB.webp 640w, /catalog-images/sl-54-speredi-1_1Vb7HC.webp 960w, /catalog-images/sl-54-speredi-1_Z1vChlN.webp 1200w"
      }
    ]
  },
  {
    "slug": "svintsovo-kislotnyy-germetichnyy-akkumulyator-200ah-12v",
    "name": "Глубокоразрядный AGM/GEL аккумулятор 12v 200Ah NIKASS",
    "category": "AGM аккумуляторы",
    "images": [
      "/catalog-images/agm200-12_v43Yo.webp"
    ],
    "imageSrcSet": "/catalog-images/agm200-12_14YqfP.webp 96w, /catalog-images/agm200-12_ZzfqJ5.webp 160w, /catalog-images/agm200-12_v43Yo.webp 320w, /catalog-images/agm200-12_Z1vLOr9.webp 640w, /catalog-images/agm200-12_bfoPk.webp 960w, /catalog-images/agm200-12_Z2vH8Px.webp 1200w",
    "shortDescription": "Глубокоразрядный AGM/GEL аккумулятор 12v 200Ah NIKASS",
    "description": "Глубокоразрядный AGM/GEL аккумулятор 12v 200Ah NIKASS",
    "characteristics": {
      "Модель": "AGM20012",
      "Тип устройства": "Глубокоразрядный аккумулятор",
      "Технология аккумулятора": "AGM",
      "Химический тип": "Свинцово-кислотный",
      "Номинальное напряжение": "12 В",
      "Номинальная ёмкость": "200 А·ч",
      "Номинальная энергия": "2 400 Вт·ч",
      "Ресурс аккумулятора": "Более 700 циклов",
      "Заявленный срок службы": "До 10 лет в буферном режиме",
      "Рабочая температура": "−20…+60 °C",
      "Обслуживание": "Не требует обслуживания",
      "Конструкция": "Герметичный корпус",
      "Подключение": "Положительная (+) и отрицательная (−) клеммы",
      "Вес": "57,5 кг",
      "Назначение": "ИБП, солнечные энергосистемы, автономное и резервное питание, электротранспорт, лодки и катера"
    },
    "packageContents": [
      "Аккумулятор, инструкция, гарантийный талон"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "AGM20012",
        "label": "200 А·ч",
        "price": 43500,
        "availability": "in-stock",
        "image": "/catalog-images/agm200-12_v43Yo.webp",
        "imageSrcSet": "/catalog-images/agm200-12_14YqfP.webp 96w, /catalog-images/agm200-12_ZzfqJ5.webp 160w, /catalog-images/agm200-12_v43Yo.webp 320w, /catalog-images/agm200-12_Z1vLOr9.webp 640w, /catalog-images/agm200-12_bfoPk.webp 960w, /catalog-images/agm200-12_Z2vH8Px.webp 1200w"
      }
    ]
  },
  {
    "slug": "svintsovo-kislotnyy-germetichnyy-akkumulyator-65ah-12v",
    "name": "Глубокоразрядный AGM/GEL аккумулятор 12v 65Ah NIKASS",
    "category": "AGM аккумуляторы",
    "images": [
      "/catalog-images/agm65-12_16byfr.webp"
    ],
    "imageSrcSet": "/catalog-images/agm65-12_2e75n0.webp 96w, /catalog-images/agm65-12_Z1WaVt6.webp 160w, /catalog-images/agm65-12_16byfr.webp 320w, /catalog-images/agm65-12_1HJy3o.webp 640w, /catalog-images/agm65-12_z7PUY.webp 960w, /catalog-images/agm65-12_Z1TnpFd.webp 1200w",
    "shortDescription": "Глубокоразрядный герметичный AGM-аккумулятор для резервного и автономного электроснабжения. Подходит для ИБП, солнечных энергосистем, электротранспорта, лодок и катеров, не требует обслуживания и рассчитан на длительную эксплуатацию.",
    "description": "Глубокоразрядный герметичный AGM-аккумулятор для резервного и автономного электроснабжения. Подходит для ИБП, солнечных энергосистем, электротранспорта, лодок и катеров, не требует обслуживания и рассчитан на длительную эксплуатацию.",
    "characteristics": {
      "Модель": "AGM65012",
      "Тип устройства": "Глубокоразрядный аккумулятор",
      "Технология аккумулятора": "AGM",
      "Химический тип": "Свинцово-кислотный",
      "Номинальное напряжение": "12 В",
      "Номинальная ёмкость": "65 А·ч",
      "Номинальная энергия": "780 Вт·ч",
      "Ресурс аккумулятора": "Более 700 циклов",
      "Заявленный срок службы": "До 10 лет в буферном режиме",
      "Рабочая температура": "−20…+60 °C",
      "Обслуживание": "Не требует обслуживания",
      "Конструкция": "Герметичный корпус",
      "Подключение": "Положительная (+) и отрицательная (−) клеммы",
      "Размеры": "343 × 162 × 174 мм",
      "Вес": "20 кг",
      "Назначение": "ИБП, солнечные энергосистемы, автономное и резервное питание, электротранспорт, лодки и катера"
    },
    "packageContents": [
      "Аккумулятор, инструкция, гарантийный талон"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "AGM65012",
        "label": "65 А·ч",
        "price": 15500,
        "availability": "in-stock",
        "image": "/catalog-images/agm65-12_16byfr.webp",
        "imageSrcSet": "/catalog-images/agm65-12_2e75n0.webp 96w, /catalog-images/agm65-12_Z1WaVt6.webp 160w, /catalog-images/agm65-12_16byfr.webp 320w, /catalog-images/agm65-12_1HJy3o.webp 640w, /catalog-images/agm65-12_z7PUY.webp 960w, /catalog-images/agm65-12_Z1TnpFd.webp 1200w"
      }
    ]
  },
  {
    "slug": "svintsovo-kislotnyy-germetichnyy-akkumulyator-70ah-12v",
    "name": "Глубокоразрядный AGM/GEL аккумулятор 12v 70Ah NIKASS",
    "category": "AGM аккумуляторы",
    "images": [
      "/catalog-images/agm70-12_Z1i0v5m.webp"
    ],
    "imageSrcSet": "/catalog-images/agm70-12_1kweLw.webp 96w, /catalog-images/agm70-12_Z1MLHo7.webp 160w, /catalog-images/agm70-12_Z1i0v5m.webp 320w, /catalog-images/agm70-12_19OGdq.webp 640w, /catalog-images/agm70-12_1KodYJ.webp 960w, /catalog-images/agm70-12_JFOtj.webp 1200w",
    "shortDescription": "Глубокоразрядный AGM/GEL аккумулятор 12v 70Ah NIKASS",
    "description": "Глубокоразрядный AGM/GEL аккумулятор 12v 70Ah NIKASS",
    "characteristics": {
      "Модель": "AGM7012",
      "Тип устройства": "Глубокоразрядный аккумулятор",
      "Технология аккумулятора": "AGM",
      "Химический тип": "Свинцово-кислотный",
      "Номинальное напряжение": "12 В",
      "Номинальная ёмкость": "70 А·ч",
      "Номинальная энергия": "840 Вт·ч",
      "Ресурс аккумулятора": "Более 700 циклов",
      "Заявленный срок службы": "До 10 лет в буферном режиме",
      "Рабочая температура": "−20…+60 °C",
      "Обслуживание": "Не требует обслуживания",
      "Конструкция": "Герметичный корпус",
      "Подключение": "Положительная (+) и отрицательная (−) клеммы",
      "Вес": "21,8 кг",
      "Назначение": "ИБП, солнечные энергосистемы, автономное и резервное питание, электротранспорт, лодки и катера"
    },
    "packageContents": [
      "Аккумулятор, инструкция, гарантийный талон"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "AGM7012",
        "label": "70 А·ч",
        "price": 17250,
        "availability": "in-stock",
        "image": "/catalog-images/agm70-12_Z1i0v5m.webp",
        "imageSrcSet": "/catalog-images/agm70-12_1kweLw.webp 96w, /catalog-images/agm70-12_Z1MLHo7.webp 160w, /catalog-images/agm70-12_Z1i0v5m.webp 320w, /catalog-images/agm70-12_19OGdq.webp 640w, /catalog-images/agm70-12_1KodYJ.webp 960w, /catalog-images/agm70-12_JFOtj.webp 1200w"
      }
    ]
  },
  {
    "slug": "svintsovo-kislotnyy-germetichnyy-akkumulyator-90ah-12v-2",
    "name": "Глубокоразрядный AGM/GEL аккумулятор 12v 90Ah NIKASS",
    "category": "AGM аккумуляторы",
    "images": [
      "/catalog-images/agm90-12_5iSaH.webp"
    ],
    "imageSrcSet": "/catalog-images/agm90-12_1KT6A0.webp 96w, /catalog-images/agm90-12_2kOLoy.webp 160w, /catalog-images/agm90-12_5iSaH.webp 320w, /catalog-images/agm90-12_1ceBaQ.webp 640w, /catalog-images/agm90-12_2jakb0.webp 960w, /catalog-images/agm90-12_2ouwnK.webp 1200w",
    "shortDescription": "Глубокоразрядный AGM/GEL аккумулятор 12v 90Ah NIKASS",
    "description": "Глубокоразрядный AGM/GEL аккумулятор 12v 90Ah NIKASS",
    "characteristics": {
      "Модель": "AGM9012",
      "Тип устройства": "Глубокоразрядный аккумулятор",
      "Технология аккумулятора": "AGM",
      "Химический тип": "Свинцово-кислотный",
      "Номинальное напряжение": "12 В",
      "Номинальная ёмкость": "90 А·ч",
      "Номинальная энергия": "1 080 Вт·ч",
      "Ресурс аккумулятора": "Более 700 циклов",
      "Заявленный срок службы": "До 10 лет в буферном режиме",
      "Рабочая температура": "−20…+60 °C",
      "Обслуживание": "Не требует обслуживания",
      "Конструкция": "Герметичный корпус",
      "Подключение": "Положительная (+) и отрицательная (−) клеммы",
      "Вес": "26 кг",
      "Назначение": "ИБП, солнечные энергосистемы, автономное и резервное питание, электротранспорт, лодки и катера"
    },
    "packageContents": [
      "Аккумулятор, инструкция, гарантийный талон"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "AGM9012",
        "label": "90 А·ч",
        "price": 20500,
        "availability": "in-stock",
        "image": "/catalog-images/agm90-12_5iSaH.webp",
        "imageSrcSet": "/catalog-images/agm90-12_1KT6A0.webp 96w, /catalog-images/agm90-12_2kOLoy.webp 160w, /catalog-images/agm90-12_5iSaH.webp 320w, /catalog-images/agm90-12_1ceBaQ.webp 640w, /catalog-images/agm90-12_2jakb0.webp 960w, /catalog-images/agm90-12_2ouwnK.webp 1200w"
      }
    ]
  },
  {
    "slug": "svintsovo-kislotnyy-germetichnyy-akkumulyator-100ah-12v-2",
    "name": "Глубокоразрядный AGM/GEL аккумулятор 12v 100Ah NIKASS",
    "category": "AGM аккумуляторы",
    "images": [
      "/catalog-images/agm100-12_1Je4C5.webp"
    ],
    "imageSrcSet": "/catalog-images/agm100-12_2bNbR1.webp 96w, /catalog-images/agm100-12_Z21ovO5.webp 160w, /catalog-images/agm100-12_1Je4C5.webp 320w, /catalog-images/agm100-12_Z1PPB2H.webp 640w, /catalog-images/agm100-12_1Tpcsm.webp 960w, /catalog-images/agm100-12_22ggfv.webp 1200w",
    "shortDescription": "Глубокоразрядный AGM/GEL аккумулятор 12v 100Ah NIKASS",
    "description": "Глубокоразрядный AGM/GEL аккумулятор 12v 100Ah NIKASS",
    "characteristics": {
      "Модель": "AGM10012",
      "Тип устройства": "Глубокоразрядный аккумулятор",
      "Технология аккумулятора": "AGM",
      "Химический тип": "Свинцово-кислотный",
      "Номинальное напряжение": "12 В",
      "Номинальная ёмкость": "100 А·ч",
      "Номинальная энергия": "1 200 Вт·ч",
      "Ресурс аккумулятора": "Более 700 циклов",
      "Заявленный срок службы": "До 10 лет в буферном режиме",
      "Рабочая температура": "−20…+60 °C",
      "Обслуживание": "Не требует обслуживания",
      "Конструкция": "Герметичный корпус",
      "Подключение": "Положительная (+) и отрицательная (−) клеммы",
      "Вес": "28,5 кг",
      "Назначение": "ИБП, солнечные энергосистемы, автономное и резервное питание, электротранспорт, лодки и катера"
    },
    "packageContents": [
      "Аккумулятор, инструкция, гарантийный талон"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "AGM10012",
        "label": "100 А·ч",
        "price": 21750,
        "availability": "preorder",
        "image": "/catalog-images/agm100-12_1Je4C5.webp",
        "imageSrcSet": "/catalog-images/agm100-12_2bNbR1.webp 96w, /catalog-images/agm100-12_Z21ovO5.webp 160w, /catalog-images/agm100-12_1Je4C5.webp 320w, /catalog-images/agm100-12_Z1PPB2H.webp 640w, /catalog-images/agm100-12_1Tpcsm.webp 960w, /catalog-images/agm100-12_22ggfv.webp 1200w"
      }
    ]
  },
  {
    "slug": "litiy-zhelezo-fosfatnyy-akkumulyator-nsw-51-2-v-100-a-ch",
    "name": "Литий-железо-фосфатный аккумулятор NSW 51.2 В 100 А·ч",
    "category": "LiFePO₄ аккумуляторы",
    "images": [
      "/catalog-images/nsw51-100_Z1C3JaX.webp"
    ],
    "imageSrcSet": "/catalog-images/nsw51-100_ZjlGKa.webp 96w, /catalog-images/nsw51-100_Z1WDXFJ.webp 160w, /catalog-images/nsw51-100_Z1C3JaX.webp 320w, /catalog-images/nsw51-100_Z2s2ozv.webp 640w, /catalog-images/nsw51-100_2202oD.webp 960w, /catalog-images/nsw51-100_1DMl8M.webp 1200w",
    "shortDescription": "LiFePO₄-аккумулятор для систем хранения энергии, автономного и резервного электроснабжения. Поддерживает работу с совместимыми инверторами и BMS, а также настенный и напольный монтаж.",
    "description": "LiFePO₄-аккумулятор для систем хранения энергии, автономного и резервного электроснабжения. Поддерживает работу с совместимыми инверторами и BMS, а также настенный и напольный монтаж.",
    "characteristics": {
      "Модель": "NSW51-100",
      "Тип устройства": "Стоечный LiFePO₄-аккумулятор для ESS",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение": "51,2 В",
      "Номинальная ёмкость": "100 А·ч",
      "Номинальная энергия": "5,12 кВт·ч / 5 120 Вт·ч",
      "Конфигурация ячеек": "16S, 16 ячеек последовательно",
      "Заводское / отгрузочное напряжение": "51,5–53,2 В",
      "Максимальный продолжительный ток заряда": "100 А",
      "Максимальный продолжительный ток разряда": "120 А",
      "Напряжение поддерживающего заряда": "53,6–55,2 В",
      "Напряжение полного заряда": "55,2–57,6 В",
      "Напряжение отсечки заряда": "56,8 В",
      "Напряжение отсечки разряда": "44,8 В",
      "Саморазряд": "2 % в месяц",
      "Интерфейсы связи и мониторинга": "RS232, RS485, CAN, Wi-Fi, Bluetooth",
      "Размеры": "610 × 490 × 160 мм",
      "Вес": "≤ 58,5 кг",
      "Способ установки": "Настенный или напольный монтаж",
      "Температура зарядки": "0…+45 °C",
      "Температура разряда": "−10…+55 °C",
      "Функции защиты": "Защита от перезаряда, переразряда, перегрузки, короткого замыкания и перегрева"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NSW51-100",
        "label": "Основной вариант",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nsw51-100_Z1C3JaX.webp",
        "imageSrcSet": "/catalog-images/nsw51-100_ZjlGKa.webp 96w, /catalog-images/nsw51-100_Z1WDXFJ.webp 160w, /catalog-images/nsw51-100_Z1C3JaX.webp 320w, /catalog-images/nsw51-100_Z2s2ozv.webp 640w, /catalog-images/nsw51-100_2202oD.webp 960w, /catalog-images/nsw51-100_1DMl8M.webp 1200w"
      }
    ]
  },
  {
    "slug": "litiy-zhelezo-fosfatnyy-akkumulyator-nsr-51-2-v-100-a-ch",
    "name": "Литий-железо-фосфатный аккумулятор NSR 51.2 В 100 А·ч",
    "category": "LiFePO₄ аккумуляторы",
    "images": [
      "/catalog-images/nsr51-100-200_1xbpYC.webp"
    ],
    "imageSrcSet": "/catalog-images/nsr51-100-200_Bg8qQ.webp 96w, /catalog-images/nsr51-100-200_Z1p0rpP.webp 160w, /catalog-images/nsr51-100-200_1xbpYC.webp 320w, /catalog-images/nsr51-100-200_1ptgor.webp 640w, /catalog-images/nsr51-100-200_OGaEX.webp 960w, /catalog-images/nsr51-100-200_SXggb.webp 1200w",
    "shortDescription": "LiFePO₄-аккумулятор 51,2 В для ESS, автономных и резервных систем питания. Поддерживает связь с совместимыми инверторами и BMS, а также настенный и напольный монтаж.",
    "description": "LiFePO₄-аккумулятор 51,2 В для ESS, автономных и резервных систем питания. Поддерживает связь с совместимыми инверторами и BMS, а также настенный и напольный монтаж.",
    "characteristics": {
      "Модель": "NSR51-100",
      "Тип устройства": "Настенный LiFePO₄-аккумулятор для ESS",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение": "51,2 В",
      "Номинальная ёмкость": "100 А·ч",
      "Номинальная энергия": "5,12 кВт·ч / 5 120 Вт·ч",
      "Конфигурация ячеек": "16S, 16 ячеек последовательно",
      "Заводское / отгрузочное напряжение": "51,5–53,2 В",
      "Максимальный продолжительный ток заряда": "100 А",
      "Максимальный продолжительный ток разряда": "120 А",
      "Напряжение поддерживающего заряда": "53,6–55,2 В",
      "Напряжение полного заряда": "55,2–57,6 В",
      "Напряжение отсечки заряда": "56,8 В",
      "Напряжение отсечки разряда": "44,8 В",
      "Саморазряд": "Не более 2 % в месяц",
      "Интерфейсы связи и мониторинга": "RS232, RS485, CAN, Wi-Fi, Bluetooth",
      "Размеры": "455 × 450 × 260 мм",
      "Вес": "≤ 52 кг",
      "Способ установки": "Настенный или напольный монтаж",
      "Температура зарядки": "0…+45 °C",
      "Температура разряда": "−10…+55 °C",
      "Функции защиты": "Защита от перезаряда, переразряда, сверхтока, короткого замыкания и перегрева"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NSR51-100",
        "label": "100 А·ч",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nsr51-100-200_1xbpYC.webp",
        "imageSrcSet": "/catalog-images/nsr51-100-200_Bg8qQ.webp 96w, /catalog-images/nsr51-100-200_Z1p0rpP.webp 160w, /catalog-images/nsr51-100-200_1xbpYC.webp 320w, /catalog-images/nsr51-100-200_1ptgor.webp 640w, /catalog-images/nsr51-100-200_OGaEX.webp 960w, /catalog-images/nsr51-100-200_SXggb.webp 1200w"
      }
    ]
  },
  {
    "slug": "litiy-zhelezo-fosfatnyy-akkumulyator-nsr-51-2-v-200-a-ch",
    "name": "Литий-железо-фосфатный аккумулятор NSR 51.2 В 200 А·ч",
    "category": "LiFePO₄ аккумуляторы",
    "images": [
      "/catalog-images/nsr51-100-200_1xbpYC.webp"
    ],
    "imageSrcSet": "/catalog-images/nsr51-100-200_Bg8qQ.webp 96w, /catalog-images/nsr51-100-200_Z1p0rpP.webp 160w, /catalog-images/nsr51-100-200_1xbpYC.webp 320w, /catalog-images/nsr51-100-200_1ptgor.webp 640w, /catalog-images/nsr51-100-200_OGaEX.webp 960w, /catalog-images/nsr51-100-200_SXggb.webp 1200w",
    "shortDescription": "Литий-железо-фосфатный аккумулятор NSR 51.2 В 200 А·ч",
    "description": "Литий-железо-фосфатный аккумулятор NSR 51.2 В 200 А·ч",
    "characteristics": {
      "Модель": "NSR51-200",
      "Тип устройства": "Настенный LiFePO₄-аккумулятор для ESS",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение": "51,2 В",
      "Номинальная ёмкость": "200 А·ч",
      "Номинальная энергия": "10,24 кВт·ч / 10 240 Вт·ч",
      "Конфигурация ячеек": "16S, 16 ячеек последовательно",
      "Заводское / отгрузочное напряжение": "51,5–53,2 В",
      "Максимальный продолжительный ток заряда": "100 А",
      "Максимальный продолжительный ток разряда": "150 А",
      "Напряжение поддерживающего заряда": "53,6–55,2 В",
      "Напряжение полного заряда": "55,2–57,6 В",
      "Напряжение отсечки заряда": "56,8 В",
      "Напряжение отсечки разряда": "44,8 В",
      "Саморазряд": "Не более 2 % в месяц",
      "Интерфейсы связи и мониторинга": "RS232, RS485, CAN, Wi-Fi, Bluetooth",
      "Размеры": "455 × 450 × 260 мм",
      "Вес": "≤ 67,89 кг",
      "Способ установки": "Настенный или напольный монтаж",
      "Температура зарядки": "0…+45 °C",
      "Температура разряда": "−10…+55 °C",
      "Функции защиты": "Защита от перезаряда, переразряда, сверхтока, короткого замыкания и перегрева"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NSR51-200",
        "label": "200 А·ч",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nsr51-100-200_1xbpYC.webp",
        "imageSrcSet": "/catalog-images/nsr51-100-200_Bg8qQ.webp 96w, /catalog-images/nsr51-100-200_Z1p0rpP.webp 160w, /catalog-images/nsr51-100-200_1xbpYC.webp 320w, /catalog-images/nsr51-100-200_1ptgor.webp 640w, /catalog-images/nsr51-100-200_OGaEX.webp 960w, /catalog-images/nsr51-100-200_SXggb.webp 1200w"
      }
    ]
  },
  {
    "slug": "litiy-zhelezo-fosfatnyy-akkumulyator-nslfp-12-8-v-100-a-ch",
    "name": "Литий-железо-фосфатный аккумулятор NSLFP 12.8 В 100 А·ч",
    "category": "LiFePO₄ аккумуляторы",
    "images": [
      "/catalog-images/nikass-lifepo4-battery-product-render_1Dy5F6.webp"
    ],
    "imageSrcSet": "/catalog-images/nikass-lifepo4-battery-product-render_2hfVIN.webp 96w, /catalog-images/nikass-lifepo4-battery-product-render_RiRy0.webp 160w, /catalog-images/nikass-lifepo4-battery-product-render_1Dy5F6.webp 320w, /catalog-images/nikass-lifepo4-battery-product-render_Z1IT7XF.webp 640w, /catalog-images/nikass-lifepo4-battery-product-render_ZNRhXO.webp 960w, /catalog-images/nikass-lifepo4-battery-product-render_Z1FskvW.webp 1200w",
    "shortDescription": "LiFePO₄-аккумулятор со встроенной BMS для автономных и резервных систем питания. Подходит для совместной работы с инверторами и солнечными энергосистемами, рассчитан на длительный циклический ресурс.",
    "description": "LiFePO₄-аккумулятор со встроенной BMS для автономных и резервных систем питания. Подходит для совместной работы с инверторами и солнечными энергосистемами, рассчитан на длительный циклический ресурс.",
    "characteristics": {
      "Модель": "NSLFP12-100",
      "Тип устройства": "LiFePO₄-аккумулятор",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение": "12,8 В",
      "Номинальная ёмкость": "100 А·ч",
      "Номинальная энергия": "1,28 кВт·ч / 1 280 Вт·ч",
      "Конфигурация ячеек": "4S1P",
      "Напряжение отсечки разряда": "10 В",
      "Стандартное напряжение заряда": "14,4 В",
      "Стандартный ток заряда": "50 А",
      "Максимальный продолжительный ток заряда": "100 А",
      "Стандартный ток разряда": "50 А",
      "Максимальный продолжительный ток разряда": "100 А",
      "Пиковый ток разряда": "110 А, до 10 с",
      "Ресурс аккумулятора": "Более 3 000 циклов",
      "Допустимая глубина разряда": "До 95 %",
      "BMS": "Встроенная система управления и защиты аккумулятора",
      "Температура зарядки": "0…+45 °C",
      "Температура разряда": "−20…+60 °C",
      "Размеры": "297 × 208 × 173 мм"
    },
    "packageContents": [
      "Аккумулятор, руководство по эксплуатации, комплект крепежа"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NSLFP12-100",
        "label": "100 А·ч",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nikass-lifepo4-battery-product-render_1Dy5F6.webp",
        "imageSrcSet": "/catalog-images/nikass-lifepo4-battery-product-render_2hfVIN.webp 96w, /catalog-images/nikass-lifepo4-battery-product-render_RiRy0.webp 160w, /catalog-images/nikass-lifepo4-battery-product-render_1Dy5F6.webp 320w, /catalog-images/nikass-lifepo4-battery-product-render_Z1IT7XF.webp 640w, /catalog-images/nikass-lifepo4-battery-product-render_ZNRhXO.webp 960w, /catalog-images/nikass-lifepo4-battery-product-render_Z1FskvW.webp 1200w"
      }
    ]
  },
  {
    "slug": "litiy-zhelezo-fosfatnyy-akkumulyator-nslfp-12-8-v-200-a-ch",
    "name": "Литий-железо-фосфатный аккумулятор NSLFP 12.8 В 200 А·ч",
    "category": "LiFePO₄ аккумуляторы",
    "images": [
      "/catalog-images/blue-and-white-200ah-lithium-battery_Z1jXJR0.webp"
    ],
    "imageSrcSet": "/catalog-images/blue-and-white-200ah-lithium-battery_Z1hVbro.webp 96w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1rtXQF.webp 160w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1jXJR0.webp 320w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1AF0SC.webp 640w, /catalog-images/blue-and-white-200ah-lithium-battery_1ndFIv.webp 960w, /catalog-images/blue-and-white-200ah-lithium-battery_Z5zs8K.webp 1200w",
    "shortDescription": "Литий-железо-фосфатный аккумулятор NSLFP 12.8 В 200 А·ч",
    "description": "Литий-железо-фосфатный аккумулятор NSLFP 12.8 В 200 А·ч",
    "characteristics": {
      "Модель": "NSLFP12-200",
      "Тип устройства": "LiFePO₄-аккумулятор",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение": "12,8 В",
      "Номинальная ёмкость": "200 А·ч",
      "Номинальная энергия": "2,56 кВт·ч / 2 560 Вт·ч",
      "Конфигурация ячеек": "4S2P",
      "Напряжение отсечки разряда": "10 В",
      "Стандартное напряжение заряда": "14,4 В",
      "Стандартный ток заряда": "100 А",
      "Максимальный продолжительный ток заряда": "150 А",
      "Стандартный ток разряда": "100 А",
      "Максимальный продолжительный ток разряда": "150 А",
      "Пиковый ток разряда": "165 А, до 10 с",
      "Ресурс аккумулятора": "Более 3 000 циклов",
      "Допустимая глубина разряда": "До 95 %",
      "BMS": "Встроенная система управления и защиты аккумулятора",
      "Температура зарядки": "0…+45 °C",
      "Температура разряда": "−20…+60 °C",
      "Размеры": "300 × 227 × 256 мм"
    },
    "packageContents": [
      "Аккумулятор, руководство по эксплуатации, комплект крепежа"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NSLFP12-200",
        "label": "200 А·ч",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/blue-and-white-200ah-lithium-battery_Z1jXJR0.webp",
        "imageSrcSet": "/catalog-images/blue-and-white-200ah-lithium-battery_Z1hVbro.webp 96w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1rtXQF.webp 160w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1jXJR0.webp 320w, /catalog-images/blue-and-white-200ah-lithium-battery_Z1AF0SC.webp 640w, /catalog-images/blue-and-white-200ah-lithium-battery_1ndFIv.webp 960w, /catalog-images/blue-and-white-200ah-lithium-battery_Z5zs8K.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-3500",
    "name": "Инвертор автомобильный 3500",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-3500gst_1tpovY.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-3500gst_Z1rsn6i.webp 96w, /catalog-images/wjf-3500gst_ZiUcgB.webp 160w, /catalog-images/wjf-3500gst_1tpovY.webp 320w, /catalog-images/wjf-3500gst_ZLL5q7.webp 640w, /catalog-images/wjf-3500gst_2h3w0t.webp 960w, /catalog-images/wjf-3500gst_1uvB9G.webp 1200w",
    "shortDescription": "Инвертор автомобильный 3500",
    "description": "Инвертор автомобильный 3500",
    "characteristics": {
      "Модель": "WJF-3500GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "3 500 Вт",
      "Пиковая мощность": "9 000 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "4 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-3500GST",
        "label": "3 500 Вт",
        "price": 24980,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-3500gst_1tpovY.webp",
        "imageSrcSet": "/catalog-images/wjf-3500gst_Z1rsn6i.webp 96w, /catalog-images/wjf-3500gst_ZiUcgB.webp 160w, /catalog-images/wjf-3500gst_1tpovY.webp 320w, /catalog-images/wjf-3500gst_ZLL5q7.webp 640w, /catalog-images/wjf-3500gst_2h3w0t.webp 960w, /catalog-images/wjf-3500gst_1uvB9G.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-600",
    "name": "Инвертор автомобильный 600",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-600mx_Z214Rds.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-600mx_17l0Wc.webp 96w, /catalog-images/wjf-600mx_ZYmnFG.webp 160w, /catalog-images/wjf-600mx_Z214Rds.webp 320w, /catalog-images/wjf-600mx_NJHkA.webp 640w, /catalog-images/wjf-600mx_2aOvwx.webp 960w, /catalog-images/wjf-600mx_ZPPNPT.webp 1200w",
    "shortDescription": "Инвертор напряжения с модифицированной синусоидой. Подходит для освещения, компьютеров и бытовой электроники. Для техники с высоким пусковым током важно учитывать запас мощности.",
    "description": "Инвертор напряжения с модифицированной синусоидой. Подходит для освещения, компьютеров и бытовой электроники. Для техники с высоким пусковым током важно учитывать запас мощности.",
    "characteristics": {
      "Модель": "WJF-600MX",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "600 Вт",
      "Пиковая мощность": "1 200 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Модифицированная синусоида",
      "Принцип преобразования": "Высокоэффективный ШИМ (SPWM)",
      "Микропроцессорное управление": "Есть",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "1 розетка 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Возможно при наличии соответствующего кабеля",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-600MX",
        "label": "600 Вт",
        "price": 3550,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-600mx_Z214Rds.webp",
        "imageSrcSet": "/catalog-images/wjf-600mx_17l0Wc.webp 96w, /catalog-images/wjf-600mx_ZYmnFG.webp 160w, /catalog-images/wjf-600mx_Z214Rds.webp 320w, /catalog-images/wjf-600mx_NJHkA.webp 640w, /catalog-images/wjf-600mx_2aOvwx.webp 960w, /catalog-images/wjf-600mx_ZPPNPT.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-3000",
    "name": "Инвертор автомобильный 3000",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-3000gst_ZrcP4R.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-3000gst_yUTgY.webp 96w, /catalog-images/wjf-3000gst_1KjoL9.webp 160w, /catalog-images/wjf-3000gst_ZrcP4R.webp 320w, /catalog-images/wjf-3000gst_29gPHS.webp 640w, /catalog-images/wjf-3000gst_ZzfyR3.webp 960w, /catalog-images/wjf-3000gst_Z1qF5pp.webp 1200w",
    "shortDescription": "Инвертор автомобильный 3000",
    "description": "Инвертор автомобильный 3000",
    "characteristics": {
      "Модель": "WJF-3000GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "3 000 Вт",
      "Пиковая мощность": "7 000 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90%",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "4 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-3000GST",
        "label": "3 000 Вт",
        "price": 19450,
        "availability": "preorder",
        "image": "/catalog-images/wjf-3000gst_ZrcP4R.webp",
        "imageSrcSet": "/catalog-images/wjf-3000gst_yUTgY.webp 96w, /catalog-images/wjf-3000gst_1KjoL9.webp 160w, /catalog-images/wjf-3000gst_ZrcP4R.webp 320w, /catalog-images/wjf-3000gst_29gPHS.webp 640w, /catalog-images/wjf-3000gst_ZzfyR3.webp 960w, /catalog-images/wjf-3000gst_Z1qF5pp.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-2500",
    "name": "Инвертор автомобильный 2500",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-2500gst_Z1qV06z.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-2500gst_Z1K747A.webp 96w, /catalog-images/wjf-2500gst_KAeJr.webp 160w, /catalog-images/wjf-2500gst_Z1qV06z.webp 320w, /catalog-images/wjf-2500gst_19xFGb.webp 640w, /catalog-images/wjf-2500gst_Z1yXISK.webp 960w, /catalog-images/wjf-2500gst_Z1LUjmE.webp 1200w",
    "shortDescription": "Инвертор автомобильный 2500",
    "description": "Инвертор автомобильный 2500",
    "characteristics": {
      "Модель": "WJF-2500GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "2 500 Вт",
      "Пиковая мощность": "6 000 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "4 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-2500GST",
        "label": "2 500 Вт",
        "price": 16330,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-2500gst_Z1qV06z.webp",
        "imageSrcSet": "/catalog-images/wjf-2500gst_Z1K747A.webp 96w, /catalog-images/wjf-2500gst_KAeJr.webp 160w, /catalog-images/wjf-2500gst_Z1qV06z.webp 320w, /catalog-images/wjf-2500gst_19xFGb.webp 640w, /catalog-images/wjf-2500gst_Z1yXISK.webp 960w, /catalog-images/wjf-2500gst_Z1LUjmE.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-1800",
    "name": "Инвертор автомобильный 1800",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-1800gst_Z1aeJON.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-1800gst_15pM32.webp 96w, /catalog-images/wjf-1800gst_27BMbx.webp 160w, /catalog-images/wjf-1800gst_Z1aeJON.webp 320w, /catalog-images/wjf-1800gst_1DKT22.webp 640w, /catalog-images/wjf-1800gst_ZmAClj.webp 960w, /catalog-images/wjf-1800gst_Hiabf.webp 1200w",
    "shortDescription": "Инвертор автомобильный 1800",
    "description": "Инвертор автомобильный 1800",
    "characteristics": {
      "Модель": "WJF-1800GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "1 800 Вт",
      "Пиковая мощность": "4 000 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "4 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-1800GST",
        "label": "1 800 Вт",
        "price": 11950,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-1800gst_Z1aeJON.webp",
        "imageSrcSet": "/catalog-images/wjf-1800gst_15pM32.webp 96w, /catalog-images/wjf-1800gst_27BMbx.webp 160w, /catalog-images/wjf-1800gst_Z1aeJON.webp 320w, /catalog-images/wjf-1800gst_1DKT22.webp 640w, /catalog-images/wjf-1800gst_ZmAClj.webp 960w, /catalog-images/wjf-1800gst_Hiabf.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-2300",
    "name": "Инвертор автомобильный 2300",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-2300mx_Z2gusX5.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-2300mx_Z1mGQFA.webp 96w, /catalog-images/wjf-2300mx_281ytV.webp 160w, /catalog-images/wjf-2300mx_Z2gusX5.webp 320w, /catalog-images/wjf-2300mx_ZRm5dP.webp 640w, /catalog-images/wjf-2300mx_FiwDL.webp 960w, /catalog-images/wjf-2300mx_Z27sSMj.webp 1200w",
    "shortDescription": "Инвертор автомобильный 2300",
    "description": "Инвертор автомобильный 2300",
    "characteristics": {
      "Модель": "WJF-2300MX",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "2 300 Вт",
      "Пиковая мощность": "5 000 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Модифицированная синусоида",
      "Принцип преобразования": "Высокоэффективный ШИМ (SPWM)",
      "Микропроцессорное управление": "Есть",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "2 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Возможно при наличии соответствующего кабеля",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-2300MX",
        "label": "2 300 Вт",
        "price": 10100,
        "availability": "preorder",
        "image": "/catalog-images/wjf-2300mx_Z2gusX5.webp",
        "imageSrcSet": "/catalog-images/wjf-2300mx_Z1mGQFA.webp 96w, /catalog-images/wjf-2300mx_281ytV.webp 160w, /catalog-images/wjf-2300mx_Z2gusX5.webp 320w, /catalog-images/wjf-2300mx_ZRm5dP.webp 640w, /catalog-images/wjf-2300mx_FiwDL.webp 960w, /catalog-images/wjf-2300mx_Z27sSMj.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-800",
    "name": "Инвертор автомобильный 800",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-800gst_mAFfG.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-800gst_Z1om5q.webp 96w, /catalog-images/wjf-800gst_1K1pbY.webp 160w, /catalog-images/wjf-800gst_mAFfG.webp 320w, /catalog-images/wjf-800gst_5fieb.webp 640w, /catalog-images/wjf-800gst_Z1bDf6W.webp 960w, /catalog-images/wjf-800gst_11bQ0Y.webp 1200w",
    "shortDescription": "Инвертор напряжения с чистой синусоидой для питания бытовой и чувствительной электроники от аккумулятора 12 В.",
    "description": "Инвертор напряжения с чистой синусоидой для питания бытовой и чувствительной электроники от аккумулятора 12 В.",
    "characteristics": {
      "Модель": "WJF-800GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "800 Вт",
      "Пиковая мощность": "1 600 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "1 розетка 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-800GST",
        "label": "800 Вт",
        "price": 6980,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-800gst_mAFfG.webp",
        "imageSrcSet": "/catalog-images/wjf-800gst_Z1om5q.webp 96w, /catalog-images/wjf-800gst_1K1pbY.webp 160w, /catalog-images/wjf-800gst_mAFfG.webp 320w, /catalog-images/wjf-800gst_5fieb.webp 640w, /catalog-images/wjf-800gst_Z1bDf6W.webp 960w, /catalog-images/wjf-800gst_11bQ0Y.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-1600",
    "name": "Инвертор автомобильный 1600",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-1600mx_20cy13.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-1600mx_Z1r6Lld.webp 96w, /catalog-images/wjf-1600mx_QDN2b.webp 160w, /catalog-images/wjf-1600mx_20cy13.webp 320w, /catalog-images/wjf-1600mx_ZQnCf8.webp 640w, /catalog-images/wjf-1600mx_1cG6ag.webp 960w, /catalog-images/wjf-1600mx_Z2cyKfn.webp 1200w",
    "shortDescription": "Инвертор автомобильный 1600",
    "description": "Инвертор автомобильный 1600",
    "characteristics": {
      "Модель": "WJF-1600MX",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "1 600 Вт",
      "Пиковая мощность": "3 500 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Модифицированная синусоида",
      "Принцип преобразования": "Высокоэффективный ШИМ (SPWM)",
      "Микропроцессорное управление": "Есть",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "2 розетки 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Возможно при наличии соответствующего кабеля",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-1600MX",
        "label": "1 600 Вт",
        "price": 8600,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-1600mx_20cy13.webp",
        "imageSrcSet": "/catalog-images/wjf-1600mx_Z1r6Lld.webp 96w, /catalog-images/wjf-1600mx_QDN2b.webp 160w, /catalog-images/wjf-1600mx_20cy13.webp 320w, /catalog-images/wjf-1600mx_ZQnCf8.webp 640w, /catalog-images/wjf-1600mx_1cG6ag.webp 960w, /catalog-images/wjf-1600mx_Z2cyKfn.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-1200",
    "name": "Инвертор автомобильный 1200",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-1200mx_Z1Ros99.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-1200mx_ZTHMd8.webp 96w, /catalog-images/wjf-1200mx_24eUFU.webp 160w, /catalog-images/wjf-1200mx_Z1Ros99.webp 320w, /catalog-images/wjf-1200mx_lcuoB.webp 640w, /catalog-images/wjf-1200mx_2phdO0.webp 960w, /catalog-images/wjf-1200mx_ZoARM3.webp 1200w",
    "shortDescription": "Инвертор автомобильный 1200",
    "description": "Инвертор автомобильный 1200",
    "characteristics": {
      "Модель": "WJF-1200MX",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "1 200 Вт",
      "Пиковая мощность": "2 500 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Модифицированная синусоида",
      "Принцип преобразования": "Высокоэффективный ШИМ (SPWM)",
      "Микропроцессорное управление": "Есть",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "Розетка 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Возможно при наличии соответствующего кабеля",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-1200MX",
        "label": "1 200 Вт",
        "price": 4880,
        "availability": "in-stock",
        "image": "/catalog-images/wjf-1200mx_Z1Ros99.webp",
        "imageSrcSet": "/catalog-images/wjf-1200mx_ZTHMd8.webp 96w, /catalog-images/wjf-1200mx_24eUFU.webp 160w, /catalog-images/wjf-1200mx_Z1Ros99.webp 320w, /catalog-images/wjf-1200mx_lcuoB.webp 640w, /catalog-images/wjf-1200mx_2phdO0.webp 960w, /catalog-images/wjf-1200mx_ZoARM3.webp 1200w"
      }
    ]
  },
  {
    "slug": "invertor-avtomobilnyy-1300",
    "name": "Инвертор автомобильный 1300",
    "category": "Инверторы напряжения",
    "images": [
      "/catalog-images/wjf-1300gst_ZNBkv3.webp"
    ],
    "imageSrcSet": "/catalog-images/wjf-1300gst_mbwNW.webp 96w, /catalog-images/wjf-1300gst_fhzna.webp 160w, /catalog-images/wjf-1300gst_ZNBkv3.webp 320w, /catalog-images/wjf-1300gst_1n7pN7.webp 640w, /catalog-images/wjf-1300gst_sKI0u.webp 960w, /catalog-images/wjf-1300gst_xfYoQ.webp 1200w",
    "shortDescription": "Инвертор автомобильный 1300",
    "description": "Инвертор автомобильный 1300",
    "characteristics": {
      "Модель": "WJF-1300GST",
      "Тип устройства": "Инвертор напряжения 12 В DC → 220 В AC",
      "Номинальная выходная мощность": "1 300 Вт",
      "Пиковая мощность": "2 600 Вт",
      "Номинальное входное напряжение": "12 В DC",
      "Диапазон входного напряжения": "10,5–15 В DC",
      "Номинальное выходное напряжение": "220 В AC",
      "Диапазон выходного напряжения": "200–240 В для версии 220 В",
      "Выходная частота": "50 Гц",
      "Форма выходного сигнала": "Чистая синусоида",
      "КПД преобразования": "> 90 %",
      "Ток холостого хода": "< 0,3 А",
      "Выходные порты / AC-розетки": "1 розетка 220 В AC",
      "Входные разъёмы": "Силовые клеммы DC «+» и «−»",
      "Подключение через прикуриватель": "Допускается только для небольшой нагрузки",
      "Рекомендуемая мощность при подключении через прикуриватель": "Не более 100 Вт",
      "Источник питания": "Внешняя аккумуляторная батарея 12 В",
      "Защитные функции": "Защита от перегрузки, короткого замыкания, повышенного и пониженного входного напряжения, перегрева",
      "Система охлаждения": "Вентилятор с автоматическим включением в зависимости от нагрузки и температуры",
      "Рабочая температура": "−10…+40 °C",
      "Материал корпуса": "Алюминиевый сплав",
      "Минимальный зазор для вентиляции": "Не менее 5 см"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "WJF-1300GST",
        "label": "1 300 Вт",
        "price": 9650,
        "availability": "preorder",
        "image": "/catalog-images/wjf-1300gst_ZNBkv3.webp",
        "imageSrcSet": "/catalog-images/wjf-1300gst_mbwNW.webp 96w, /catalog-images/wjf-1300gst_fhzna.webp 160w, /catalog-images/wjf-1300gst_ZNBkv3.webp 320w, /catalog-images/wjf-1300gst_1n7pN7.webp 640w, /catalog-images/wjf-1300gst_sKI0u.webp 960w, /catalog-images/wjf-1300gst_xfYoQ.webp 1200w"
      }
    ]
  },
  {
    "slug": "avtonomnyy-gibridnyy-invertor-ibp-1-2-kvt",
    "name": "Автономный гибридный инвертор ИБП 1.2 кВт",
    "category": "Гибридные инверторы",
    "images": [
      "/catalog-images/nikass-product-placeholder_1amL7z.webp"
    ],
    "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w",
    "shortDescription": "Автономный гибридный инвертор ИБП с MPPT-контроллером для работы от солнечных панелей, электросети и аккумуляторов. Обеспечивает чистую синусоиду и автоматическое переключение между источниками питания.",
    "description": "Автономный гибридный инвертор ИБП с MPPT-контроллером для работы от солнечных панелей, электросети и аккумуляторов. Обеспечивает чистую синусоиду и автоматическое переключение между источниками питания.",
    "characteristics": {
      "Модель": "NS/APS1200-12",
      "Тип устройства": "Автономный гибридный инвертор ИБП",
      "Номинальная выходная мощность": "1,2 кВт / 1,2 кВА",
      "Пиковая мощность": "2,4 кВА",
      "Номинальное выходное напряжение": "230 В ±5 %",
      "Номинальный выходной ток": "5,2 А",
      "Выходная частота": "50 / 60 Гц ±0,1 %",
      "Форма выходного сигнала": "Чистая синусоида",
      "Время переключения": "10 мс",
      "Максимальный КПД": "90 % в режиме работы от аккумулятора",
      "Перегрузочная способность": "60 с при нагрузке 102–110 %; 10 с при нагрузке 120–200 %",
      "Диапазон входного напряжения AC": "90–280 В в режиме APP; 170–280 В в режиме UPS",
      "Частота AC-входа": "50 / 60 Гц, автоадаптация",
      "Максимальный ток байпаса AC": "10 А",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "800 Вт",
      "Рабочий диапазон MPPT": "17–115 В DC",
      "Пусковое напряжение PV": "20 В DC",
      "Максимальное напряжение холостого хода PV": "115 В DC",
      "Максимальный входной ток PV": "18 А",
      "Максимальный ток зарядки от PV": "50 А",
      "Максимальный ток зарядки от сети AC": "50 А",
      "Максимальный суммарный ток зарядки PV + AC": "100 А",
      "Номинальное напряжение АКБ": "12 В DC",
      "Рабочий диапазон напряжения АКБ": "10–15 В DC",
      "Совместимые аккумуляторы": "Литиевые и свинцово-кислотные",
      "Рекомендуемая ёмкость АКБ": "Не менее 200 А·ч",
      "Степень защиты": "IP43",
      "Класс защиты": "I",
      "Рабочая температура": "−10…+60 °C",
      "Интерфейс пользователя": "LCD-дисплей",
      "Интерфейсы связи": "RS485 / RS232",
      "Связь с BMS": "Поддерживается для совместимых литиевых аккумуляторов"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS/APS1200-12",
        "label": "1,2 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nikass-product-placeholder_1amL7z.webp",
        "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w"
      }
    ]
  },
  {
    "slug": "avtonomnyy-gibridnyy-invertor-ibp-3-6-kvt",
    "name": "Автономный гибридный инвертор ИБП 3.6 кВт",
    "category": "Гибридные инверторы",
    "images": [
      "/catalog-images/nikass-product-placeholder_1amL7z.webp"
    ],
    "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w",
    "shortDescription": "Автономный гибридный инвертор ИБП 3.6 кВт",
    "description": "Автономный гибридный инвертор ИБП 3.6 кВт",
    "characteristics": {
      "Модель": "NS/APS3600-24",
      "Тип устройства": "Автономный гибридный инвертор ИБП",
      "Номинальная выходная мощность": "3,6 кВт / 3,6 кВА",
      "Пиковая мощность": "7,2 кВА",
      "Номинальное выходное напряжение": "230 В ±5 %",
      "Номинальный выходной ток": "15,7 А",
      "Выходная частота": "50 / 60 Гц ±0,1 %",
      "Форма выходного сигнала": "Чистая синусоида",
      "Время переключения": "10 мс в режимах APP / UPS; 20 мс в режиме GEN",
      "Максимальный КПД": "92 % в режиме работы от аккумулятора",
      "Перегрузочная способность": "60 с при нагрузке 102–110 %; 10 с при 110–130 %; 3 с при 130–150 %; 0,2 с при нагрузке более 150 %",
      "Диапазон входного напряжения AC": "90–280 В в режиме APP; 170–280 В в режиме UPS",
      "Частота AC-входа": "50 / 60 Гц, автоадаптация",
      "Максимальный ток байпаса AC": "20 А",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "5 000 Вт",
      "Рабочий диапазон MPPT": "40–450 В DC",
      "Пусковое напряжение PV": "60 В DC",
      "Максимальное напряжение холостого хода PV": "500 В DC",
      "Максимальный входной ток PV": "18 А",
      "Максимальный ток зарядки от PV": "100 А",
      "Максимальный ток зарядки от сети AC": "100 А",
      "Максимальный суммарный ток зарядки PV + AC": "100 А",
      "Номинальное напряжение АКБ": "24 В DC",
      "Рабочий диапазон напряжения АКБ": "20–30 В DC",
      "Совместимые аккумуляторы": "Литиевые и свинцово-кислотные",
      "Рекомендуемая ёмкость АКБ": "Не менее 200 А·ч",
      "Степень защиты": "IP43",
      "Класс защиты": "I",
      "Рабочая температура": "−10…+60 °C",
      "Интерфейс пользователя": "LCD-дисплей",
      "Интерфейсы связи": "RS485 / CAN / RS232",
      "Связь с BMS": "Поддерживается для совместимых литиевых аккумуляторов"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS/APS3600-24",
        "label": "3,6 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nikass-product-placeholder_1amL7z.webp",
        "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w"
      }
    ]
  },
  {
    "slug": "avtonomnyy-gibridnyy-invertor-ibp-6-5-kvt",
    "name": "Автономный гибридный инвертор ИБП 6.5 кВт",
    "category": "Гибридные инверторы",
    "images": [
      "/catalog-images/nikass-product-placeholder_1amL7z.webp"
    ],
    "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w",
    "shortDescription": "Автономный гибридный инвертор ИБП 6.5 кВт",
    "description": "Автономный гибридный инвертор ИБП 6.5 кВт",
    "characteristics": {
      "Модель": "NS/APS6500-48",
      "Тип устройства": "Автономный гибридный инвертор ИБП",
      "Номинальная выходная мощность": "6,5 кВт / 6,5 кВА",
      "Пиковая мощность": "12 кВА",
      "Номинальное выходное напряжение": "230 В",
      "Номинальный выходной ток": "28,3 А",
      "Выходная частота": "50 / 60 Гц ±0,1 %",
      "Форма выходного сигнала": "Чистая синусоида",
      "Время переключения": "10 мс в режимах APP / UPS; 20 мс в режиме GEN",
      "Максимальный КПД": "94 % в режиме работы от аккумулятора",
      "Перегрузочная способность": "60 с при нагрузке 102–110 %; 10 с при нагрузке более 110 %",
      "Диапазон входного напряжения AC": "90–280 В в режиме APP; 170–280 В в режиме UPS",
      "Частота AC-входа": "50 / 60 Гц, автоадаптация",
      "Максимальный ток байпаса AC": "40 А",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "9 000 Вт",
      "Рабочий диапазон MPPT": "60–450 В DC",
      "Пусковое напряжение PV": "80 В DC",
      "Максимальное напряжение холостого хода PV": "520 В DC",
      "Максимальный входной ток PV": "28 А",
      "Максимальный ток зарядки от PV": "120 А",
      "Максимальный ток зарядки от сети AC": "120 А",
      "Максимальный суммарный ток зарядки PV + AC": "120 А",
      "Номинальное напряжение АКБ": "48 В DC",
      "Рабочий диапазон напряжения АКБ": "40–60 В DC",
      "Совместимые аккумуляторы": "Литиевые и свинцово-кислотные",
      "Рекомендуемая ёмкость АКБ": "Не менее 200 А·ч",
      "Степень защиты": "IP43",
      "Класс защиты": "I",
      "Рабочая температура": "−10…+50 °C",
      "Интерфейс пользователя": "LCD-дисплей",
      "Интерфейсы связи": "RS485 / CAN / RS232",
      "Связь с BMS": "Поддерживается для совместимых литиевых аккумуляторов"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS/APS6500-48",
        "label": "6,5 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nikass-product-placeholder_1amL7z.webp",
        "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w"
      }
    ]
  },
  {
    "slug": "avtonomnyy-gibridnyy-invertor-ibp-12-kvt",
    "name": "Автономный гибридный инвертор ИБП 12 кВт",
    "category": "Гибридные инверторы",
    "images": [
      "/catalog-images/nikass-product-placeholder_1amL7z.webp"
    ],
    "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w",
    "shortDescription": "Автономный гибридный инвертор ИБП 12 кВт",
    "description": "Автономный гибридный инвертор ИБП 12 кВт",
    "characteristics": {
      "Модель": "NS/APS12000-48EMI",
      "Тип устройства": "Автономный гибридный инвертор ИБП",
      "Номинальная выходная мощность": "12 кВт / 12 кВА",
      "Пиковая мощность": "24 кВА",
      "Номинальное выходное напряжение": "230 В",
      "Номинальный выходной ток": "52,2 А",
      "Выходная частота": "50 / 60 Гц ±0,1 %",
      "Форма выходного сигнала": "Чистая синусоида",
      "Время переключения": "10 мс в режимах APP / UPS; 20 мс в режиме GEN",
      "Максимальный КПД": "94 % в режиме работы от аккумулятора",
      "Перегрузочная способность": "60 с при нагрузке 102–125 %; 10 с при нагрузке более 125 %",
      "Диапазон входного напряжения AC": "90–280 В в режиме APP; 170–280 В в режиме UPS",
      "Частота AC-входа": "50 / 60 Гц, автоадаптация",
      "Максимальный ток байпаса AC": "70 А",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "15 000 Вт (7 500 Вт + 7 500 Вт)",
      "Рабочий диапазон MPPT": "60–450 В DC",
      "Пусковое напряжение PV": "80 В DC",
      "Максимальное напряжение холостого хода PV": "500 В DC",
      "Максимальный входной ток PV": "22,5 А + 22,5 А",
      "Максимальный ток зарядки от PV": "160 А",
      "Максимальный ток зарядки от сети AC": "160 А",
      "Максимальный суммарный ток зарядки PV + AC": "160 А",
      "Номинальное напряжение АКБ": "48 В DC",
      "Рабочий диапазон напряжения АКБ": "40–60 В DC",
      "Совместимые аккумуляторы": "Литиевые и свинцово-кислотные",
      "Рекомендуемая ёмкость АКБ": "Не менее 200 А·ч",
      "Степень защиты": "IP43",
      "Класс защиты": "I",
      "EMI / EMC-фильтр": "Есть",
      "Рабочая температура": "−10…+60 °C",
      "Интерфейс пользователя": "LCD-дисплей",
      "Интерфейсы связи": "RS485 / CAN / RS232",
      "Связь с BMS": "Поддерживается для совместимых литиевых аккумуляторов"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "NS/APS12000-48EMI",
        "label": "12 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/nikass-product-placeholder_1amL7z.webp",
        "imageSrcSet": "/catalog-images/nikass-product-placeholder_1MDriv.webp 96w, /catalog-images/nikass-product-placeholder_ZcjYOe.webp 160w, /catalog-images/nikass-product-placeholder_1amL7z.webp 320w, /catalog-images/nikass-product-placeholder_y9pQs.webp 640w, /catalog-images/nikass-product-placeholder_Z1wFmHB.webp 960w, /catalog-images/nikass-product-placeholder_3aMeN.webp 1200w"
      }
    ]
  },
  {
    "slug": "sistema-hraneniya-energii-ess-2-560-vt-ch-3-5-kvt",
    "name": "Система хранения энергии ESS 2.560 Вт·ч 3.5 кВт",
    "category": "Системы хранения энергии",
    "images": [
      "/catalog-images/yg2.5-3.5kw-front-full_X1nIv.webp"
    ],
    "imageSrcSet": "/catalog-images/yg2.5-3.5kw-front-full_ZdXxpU.webp 96w, /catalog-images/yg2.5-3.5kw-front-full_Z1uEw6W.webp 160w, /catalog-images/yg2.5-3.5kw-front-full_X1nIv.webp 320w, /catalog-images/yg2.5-3.5kw-front-full_1KrQHu.webp 640w, /catalog-images/yg2.5-3.5kw-front-full_Z1ox09f.webp 960w, /catalog-images/yg2.5-3.5kw-front-full_ZvmYxV.webp 1200w",
    "shortDescription": "Система хранения энергии ESS 2.560 Вт·ч 3.5 кВт",
    "description": "Система хранения энергии ESS 2.560 Вт·ч 3.5 кВт",
    "characteristics": {
      "Модель": "YG2.5-3.5KW",
      "Тип устройства": "Система хранения энергии (ESS)",
      "Номинальная выходная мощность": "3,5 кВт",
      "Форма выходного сигнала": "Чистая синусоида",
      "Выходное напряжение AC": "220 / 230 / 240 В AC, настраиваемое",
      "Максимальный выходной ток AC": "15 А",
      "Выходная частота": "50 / 60 Гц",
      "Пиковый КПД инвертора": "93 %",
      "Кратковременная перегрузочная способность": "До 2 × номинальной мощности, до 5 с",
      "Время переключения": "Около 10 мс в режиме UPS; около 20 мс в режиме электроприборов",
      "Номинальное входное напряжение AC": "230 В AC",
      "Диапазон входного напряжения AC": "90–280 В в режиме электроприборов; 170–280 В в режиме UPS",
      "Максимальное входное напряжение AC": "300 В AC",
      "Частота AC-входа": "50 / 60 Гц, автоопределение",
      "Работа от генератора": "Поддерживается",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение аккумулятора": "25,6 В",
      "Номинальная ёмкость аккумулятора": "100 А·ч",
      "Номинальная энергия": "2,56 кВт·ч / 2 560 Вт·ч",
      "Номинальное напряжение DC-системы": "24 В DC",
      "Напряжение холодного запуска": "23 В DC",
      "Подключение внешнего аккумулятора": "Поддерживается",
      "Связь с BMS": "Поддерживается",
      "Интерфейсы связи аккумулятора": "RS485 / CAN",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "4 000 Вт",
      "Рабочий диапазон MPPT": "60–450 В DC",
      "Максимальное напряжение холостого хода PV": "500 В DC",
      "Максимальный входной ток PV": "15 А",
      "Максимальный суммарный ток зарядки PV + AC": "120 А",
      "Дисплей": "LCD-дисплей",
      "Функции защиты": "Защита от перенапряжения, пониженного напряжения, перегрузки, перегрева и короткого замыкания",
      "Температура зарядки": "0…+55 °C",
      "Температура разряда": "−10…+50 °C",
      "Относительная влажность": "< 90 %, без конденсации",
      "Размеры": "580 × 410 × 150 мм",
      "Вес": "≈ 36,5 кг"
    },
    "packageContents": [
      "Источник бесперебойного питания, руководство по эксплуатации, кабель питания, переходник MC4–XT90"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "YG2.5-3.5",
        "label": "2.560 Вт·ч · 3.5 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/yg2.5-3.5kw-front-full_X1nIv.webp",
        "imageSrcSet": "/catalog-images/yg2.5-3.5kw-front-full_ZdXxpU.webp 96w, /catalog-images/yg2.5-3.5kw-front-full_Z1uEw6W.webp 160w, /catalog-images/yg2.5-3.5kw-front-full_X1nIv.webp 320w, /catalog-images/yg2.5-3.5kw-front-full_1KrQHu.webp 640w, /catalog-images/yg2.5-3.5kw-front-full_Z1ox09f.webp 960w, /catalog-images/yg2.5-3.5kw-front-full_ZvmYxV.webp 1200w"
      }
    ]
  },
  {
    "slug": "sistema-hraneniya-energii-ess-5-120-vt-ch-6-2-kvt",
    "name": "Система хранения энергии ESS 5.120 Вт·ч 6.2 кВт",
    "category": "Системы хранения энергии",
    "images": [
      "/catalog-images/yg5-6.2kw-front-full_c5Ml0.webp"
    ],
    "imageSrcSet": "/catalog-images/yg5-6.2kw-front-full_Z1wbvFm.webp 96w, /catalog-images/yg5-6.2kw-front-full_2oamgD.webp 160w, /catalog-images/yg5-6.2kw-front-full_c5Ml0.webp 320w, /catalog-images/yg5-6.2kw-front-full_Z1GqOFN.webp 640w, /catalog-images/yg5-6.2kw-front-full_Z1tK8kS.webp 960w, /catalog-images/yg5-6.2kw-front-full_Z26uDRl.webp 1200w",
    "shortDescription": "Система хранения энергии ESS 5.120 Вт·ч 6.2 кВт",
    "description": "Система хранения энергии ESS 5.120 Вт·ч 6.2 кВт",
    "characteristics": {
      "Модель": "YG5-6.2KW",
      "Тип устройства": "Система хранения энергии (ESS)",
      "Номинальная выходная мощность": "6,2 кВт",
      "Форма выходного сигнала": "Чистая синусоида",
      "Выходное напряжение AC": "220 / 230 / 240 В AC, настраиваемое",
      "Максимальный выходной ток AC": "27 А",
      "Выходная частота": "50 / 60 Гц",
      "Пиковый КПД инвертора": "93 %",
      "Кратковременная перегрузочная способность": "До 2 × номинальной мощности, до 5 с",
      "Время переключения": "Около 10 мс в режиме UPS; около 20 мс в режиме электроприборов",
      "Номинальное входное напряжение AC": "230 В AC",
      "Диапазон входного напряжения AC": "90–280 В в режиме электроприборов; 170–280 В в режиме UPS",
      "Максимальное входное напряжение AC": "300 В AC",
      "Частота AC-входа": "50 / 60 Гц, автоопределение",
      "Работа от генератора": "Поддерживается",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение аккумулятора": "51,2 В",
      "Номинальная ёмкость аккумулятора": "100 А·ч",
      "Номинальная энергия": "5,12 кВт·ч / 5 120 Вт·ч",
      "Номинальное напряжение DC-системы": "48 В DC",
      "Напряжение холодного запуска": "46 В DC",
      "Подключение внешнего аккумулятора": "Поддерживается",
      "Связь с BMS": "Поддерживается",
      "Интерфейсы связи аккумулятора": "RS485 / CAN",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "6 500 Вт",
      "Рабочий диапазон MPPT": "60–450 В DC",
      "Максимальное напряжение холостого хода PV": "500 В DC",
      "Максимальный входной ток PV": "27 А",
      "Максимальный суммарный ток зарядки PV + AC": "100 А",
      "Дисплей": "LCD-дисплей",
      "Функции защиты": "Защита от перенапряжения, пониженного напряжения, перегрузки, перегрева и короткого замыкания",
      "Температура зарядки": "0…+55 °C",
      "Температура разряда": "−10…+50 °C",
      "Относительная влажность": "< 90 %, без конденсации",
      "Размеры": "670 × 530 × 153 мм",
      "Вес": "≈ 57,8 кг"
    },
    "packageContents": [
      "Источник бесперебойного питания, руководство по эксплуатации, кабель питания, переходник MC4–XT90"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "YG5-6.2",
        "label": "5.120 Вт·ч · 6.2 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/yg5-6.2kw-front-full_c5Ml0.webp",
        "imageSrcSet": "/catalog-images/yg5-6.2kw-front-full_Z1wbvFm.webp 96w, /catalog-images/yg5-6.2kw-front-full_2oamgD.webp 160w, /catalog-images/yg5-6.2kw-front-full_c5Ml0.webp 320w, /catalog-images/yg5-6.2kw-front-full_Z1GqOFN.webp 640w, /catalog-images/yg5-6.2kw-front-full_Z1tK8kS.webp 960w, /catalog-images/yg5-6.2kw-front-full_Z26uDRl.webp 1200w"
      }
    ]
  },
  {
    "slug": "sistema-hraneniya-energii-ess-10-240-vt-ch-6-2-kvt",
    "name": "Система хранения энергии ESS 10.240 Вт·ч 6.2 кВт",
    "category": "Системы хранения энергии",
    "images": [
      "/catalog-images/yg10-6.2kw-front-full_7YoAd.webp"
    ],
    "imageSrcSet": "/catalog-images/yg10-6.2kw-front-full_29JIK6.webp 96w, /catalog-images/yg10-6.2kw-front-full_791CG.webp 160w, /catalog-images/yg10-6.2kw-front-full_7YoAd.webp 320w, /catalog-images/yg10-6.2kw-front-full_2rBzQ8.webp 640w, /catalog-images/yg10-6.2kw-front-full_Z1fLoMF.webp 960w, /catalog-images/yg10-6.2kw-front-full_Z14w6H1.webp 1200w",
    "shortDescription": "Система хранения энергии ESS 10.240 Вт·ч 6.2 кВт",
    "description": "Предзаказ. Материалы ожидаются.",
    "characteristics": {
      "Модель": "YG10-6.2KW",
      "Тип устройства": "Система хранения энергии (ESS)",
      "Номинальная выходная мощность": "6,2 кВт",
      "Форма выходного сигнала": "Чистая синусоида",
      "Выходное напряжение AC": "220 / 230 / 240 В AC, настраиваемое",
      "Максимальный выходной ток AC": "27 А",
      "Выходная частота": "50 / 60 Гц",
      "Пиковый КПД инвертора": "95 %",
      "Кратковременная перегрузочная способность": "До 2 × номинальной мощности, до 5 с",
      "Время переключения": "Около 10 мс в режиме UPS; около 20 мс в режиме электроприборов",
      "Номинальное входное напряжение AC": "230 В AC",
      "Диапазон входного напряжения AC": "90–280 В в режиме электроприборов; 170–280 В в режиме UPS",
      "Максимальное входное напряжение AC": "300 В AC",
      "Частота AC-входа": "50 / 60 Гц, автоопределение",
      "Работа от генератора": "Поддерживается",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение аккумулятора": "51,2 В",
      "Номинальная ёмкость аккумулятора": "200 А·ч",
      "Номинальная энергия": "10,24 кВт·ч / 10 240 Вт·ч",
      "Номинальное напряжение DC-системы": "48 В DC",
      "Напряжение холодного запуска": "46 В DC",
      "Подключение внешнего аккумулятора": "Поддерживается",
      "Связь с BMS": "Поддерживается",
      "Интерфейсы связи аккумулятора": "RS485 / CAN",
      "Тип солнечного контроллера": "MPPT",
      "Максимальная мощность PV": "6 500 Вт",
      "Рабочий диапазон MPPT": "60–450 В DC",
      "Максимальное напряжение холостого хода PV": "500 В DC",
      "Максимальный входной ток PV": "27 А",
      "Максимальный суммарный ток зарядки PV + AC": "100 А",
      "Дисплей": "LCD-дисплей",
      "Функции защиты": "Защита от перенапряжения, пониженного напряжения, перегрузки, перегрева и короткого замыкания",
      "Температура зарядки": "0…+55 °C",
      "Температура разряда": "−10…+50 °C",
      "Относительная влажность": "< 90 %, без конденсации",
      "Размеры": "750 × 635 × 150 мм",
      "Вес": "≈ 80 кг"
    },
    "packageContents": [
      "Источник бесперебойного питания, руководство по эксплуатации, кабель питания, переходник MC4–XT90"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "YG10-6.2",
        "label": "10.240 Вт·ч · 6.2 кВт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/yg10-6.2kw-front-full_7YoAd.webp",
        "imageSrcSet": "/catalog-images/yg10-6.2kw-front-full_29JIK6.webp 96w, /catalog-images/yg10-6.2kw-front-full_791CG.webp 160w, /catalog-images/yg10-6.2kw-front-full_7YoAd.webp 320w, /catalog-images/yg10-6.2kw-front-full_2rBzQ8.webp 640w, /catalog-images/yg10-6.2kw-front-full_Z1fLoMF.webp 960w, /catalog-images/yg10-6.2kw-front-full_Z14w6H1.webp 1200w"
      }
    ]
  },
  {
    "slug": "sistema-hraneniya-energii-ess-2-560-vt-ch-1-200-vt",
    "name": "Источник бесперебойного питания UPS 2.560 Вт·ч 1.200 Вт",
    "category": "Системы хранения энергии",
    "images": [
      "/catalog-images/yg2.5-1200w-front-full_28aEeW.webp"
    ],
    "imageSrcSet": "/catalog-images/yg2.5-1200w-front-full_CfK3G.webp 96w, /catalog-images/yg2.5-1200w-front-full_FgmRK.webp 160w, /catalog-images/yg2.5-1200w-front-full_28aEeW.webp 320w, /catalog-images/yg2.5-1200w-front-full_Z7Eonf.webp 640w, /catalog-images/yg2.5-1200w-front-full_Z2svUuc.webp 960w, /catalog-images/yg2.5-1200w-front-full_Ii2fI.webp 1200w",
    "shortDescription": "Источник бесперебойного питания UPS 2.560 Вт·ч 1.200 Вт",
    "description": "Источник бесперебойного питания UPS 2.560 Вт·ч 1.200 Вт",
    "characteristics": {
      "Модель": "YG2.5-1200W",
      "Тип устройства": "Источник бесперебойного питания (UPS)",
      "Номинальная выходная мощность": "1 200 Вт",
      "Форма выходного сигнала": "Чистая синусоида",
      "Выходное напряжение AC": "230 В AC",
      "Номинальные параметры входа AC": "220–230 В AC, 50/60 Гц",
      "Диапазон входного напряжения AC": "90–280 В в режиме электроприборов; 170–280 В в режиме ИБП",
      "Допустимая частота AC-входа": "45–65 Гц",
      "Максимальное входное напряжение AC": "300 В AC",
      "Максимальная мощность зарядки от сети AC": "600 Вт",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение аккумулятора": "6,4 В DC",
      "Номинальная ёмкость аккумулятора": "400 А·ч",
      "Номинальная энергия": "2,56 кВт·ч / 2 560 Вт·ч",
      "Рабочий диапазон напряжения аккумулятора": "5,8–7,2 В DC",
      "Максимальный ток заряда аккумулятора": "220 А",
      "Максимальный ток разряда аккумулятора": "220 А",
      "Солнечный вход": "Поддерживается",
      "Максимальная мощность солнечной панели": "550 Вт",
      "Диапазон напряжения MPPT": "15–55 В DC",
      "Напряжение запуска PV-контроллера": "15 В DC",
      "Максимальное входное напряжение PV": "70 В DC",
      "DC-выход": "12 В DC / 6 А, 6 разъёмов DC 5,5 × 2,1 мм",
      "USB-A": "5 В / 1 А, 1 порт",
      "USB Type-C": "5 В / 1 А, 1 порт",
      "Дисплей": "ЖК-дисплей с отображением параметров сети, солнечной панели, аккумулятора, нагрузки и режимов работы",
      "Режимы работы": "Режим электроприборов / режим ИБП",
      "Степень защиты": "IP21",
      "Место эксплуатации": "В помещении",
      "Рабочая температура": "−10…+50 °C",
      "Относительная влажность": "5–95 %, без конденсации",
      "Максимальная высота эксплуатации": "До 2 000 м над уровнем моря",
      "Размеры": "430 × 296 × 157 мм",
      "Вес нетто": "20 кг",
      "Размеры упаковки": "505 × 371 × 242 мм",
      "Вес брутто": "21,6 кг",
      "Способ установки": "Вертикальная установка или настенный монтаж"
    },
    "packageContents": [
      "Источник бесперебойного питания, руководство по эксплуатации, кабель питания, переходник MC4–XT90"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "YG2.5-1200",
        "label": "2.560 Вт·ч · 1.200 Вт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/yg2.5-1200w-front-full_28aEeW.webp",
        "imageSrcSet": "/catalog-images/yg2.5-1200w-front-full_CfK3G.webp 96w, /catalog-images/yg2.5-1200w-front-full_FgmRK.webp 160w, /catalog-images/yg2.5-1200w-front-full_28aEeW.webp 320w, /catalog-images/yg2.5-1200w-front-full_Z7Eonf.webp 640w, /catalog-images/yg2.5-1200w-front-full_Z2svUuc.webp 960w, /catalog-images/yg2.5-1200w-front-full_Ii2fI.webp 1200w"
      }
    ]
  },
  {
    "slug": "sistema-hraneniya-energii-ess-1-280-vt-ch-600-vt",
    "name": "Источник бесперебойного питания UPS 1.280 Вт·ч 600 Вт",
    "category": "Системы хранения энергии",
    "images": [
      "/catalog-images/yg1.2-600w-front-full_Z1ITAaN.webp"
    ],
    "imageSrcSet": "/catalog-images/yg1.2-600w-front-full_1h2DoI.webp 96w, /catalog-images/yg1.2-600w-front-full_Z1JJX8k.webp 160w, /catalog-images/yg1.2-600w-front-full_Z1ITAaN.webp 320w, /catalog-images/yg1.2-600w-front-full_zHA57.webp 640w, /catalog-images/yg1.2-600w-front-full_1WvJff.webp 960w, /catalog-images/yg1.2-600w-front-full_23TJdG.webp 1200w",
    "shortDescription": "Источник бесперебойного питания UPS 1.280 Вт·ч 600 Вт",
    "description": "Предзаказ. Материалы ожидаются.",
    "characteristics": {
      "Модель": "YG1.2-600W",
      "Тип устройства": "Источник бесперебойного питания (UPS)",
      "Номинальная выходная мощность": "600 Вт",
      "Форма выходного сигнала": "Чистая синусоида",
      "Выходное напряжение AC": "230 В AC",
      "Номинальные параметры входа AC": "220–230 В AC, 50/60 Гц",
      "Диапазон входного напряжения AC": "90–280 В в режиме электроприборов; 170–280 В в режиме ИБП",
      "Допустимая частота AC-входа": "45–65 Гц",
      "Максимальное входное напряжение AC": "300 В AC",
      "Максимальная мощность зарядки от сети AC": "600 Вт",
      "Тип аккумулятора": "LiFePO₄",
      "Номинальное напряжение аккумулятора": "3,2 В DC",
      "Номинальная ёмкость аккумулятора": "400 А·ч",
      "Номинальная энергия": "1,28 кВт·ч / 1 280 Вт·ч",
      "Рабочий диапазон напряжения аккумулятора": "2,9–3,6 В DC",
      "Максимальный ток заряда аккумулятора": "220 А",
      "Максимальный ток разряда аккумулятора": "220 А",
      "Солнечный вход": "Поддерживается",
      "Максимальная мощность солнечной панели": "400 Вт",
      "Диапазон напряжения MPPT": "15–55 В DC",
      "Напряжение запуска PV-контроллера": "10 В DC",
      "Максимальное входное напряжение PV": "55 В DC",
      "DC-выход": "12 В DC / 6 А, 6 разъёмов DC 5,5 × 2,1 мм",
      "USB-A": "5 В / 1 А, 1 порт",
      "USB Type-C": "5 В / 1 А, 1 порт",
      "Дисплей": "ЖК-дисплей с отображением параметров сети, солнечной панели, аккумулятора, нагрузки и режимов работы",
      "Режимы работы": "Режим электроприборов / режим ИБП",
      "Степень защиты": "IP21",
      "Место эксплуатации": "В помещении",
      "Рабочая температура": "−10…+50 °C",
      "Относительная влажность": "5–95 %, без конденсации",
      "Максимальная высота эксплуатации": "До 2 000 м над уровнем моря",
      "Размеры": "322 × 230 × 150 мм",
      "Вес нетто": "10,5 кг",
      "Размеры упаковки": "385 × 300 × 230 мм",
      "Вес брутто": "11,5 кг",
      "Способ установки": "Вертикальная установка или настенный монтаж"
    },
    "packageContents": [
      "Источник бесперебойного питания, руководство по эксплуатации, кабель питания, переходник MC4–XT90"
    ],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "YG1.2-600",
        "label": "1.280 Вт·ч · 600 Вт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/yg1.2-600w-front-full_Z1ITAaN.webp",
        "imageSrcSet": "/catalog-images/yg1.2-600w-front-full_1h2DoI.webp 96w, /catalog-images/yg1.2-600w-front-full_Z1JJX8k.webp 160w, /catalog-images/yg1.2-600w-front-full_Z1ITAaN.webp 320w, /catalog-images/yg1.2-600w-front-full_zHA57.webp 640w, /catalog-images/yg1.2-600w-front-full_1WvJff.webp 960w, /catalog-images/yg1.2-600w-front-full_23TJdG.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-solnechnaya-panel-30w-18-v",
    "name": "Портативная солнечная панель 30W 18 V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/sp-30-50w_f7oG0.webp"
    ],
    "imageSrcSet": "/catalog-images/sp-30-50w_ZOW4Xl.webp 96w, /catalog-images/sp-30-50w_1cyuoX.webp 160w, /catalog-images/sp-30-50w_f7oG0.webp 320w, /catalog-images/sp-30-50w_1TgdDU.webp 640w, /catalog-images/sp-30-50w_Z1qumKH.webp 960w, /catalog-images/sp-30-50w_2drfYz.webp 1200w",
    "shortDescription": "Солнечная панель для автономного и резервного электроснабжения. Подходит для работы в составе солнечной энергосистемы.",
    "description": "Солнечная панель для автономного и резервного электроснабжения. Подходит для работы в составе солнечной энергосистемы.",
    "characteristics": {
      "Модель": "SP-30",
      "Номинальная мощность": "30 Вт",
      "Рабочее напряжение (Vmp)": "18 В",
      "Рабочий ток (Imp)": "1,63 А",
      "Напряжение холостого хода (Voc)": "21,68 В",
      "Ток короткого замыкания (Isc)": "1,72 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "530 × 350 × 16 мм",
      "Вес панели": "≈ 2,1 кг",
      "Количество ячеек": "33 шт.",
      "Размер ячейки": "105 × 42 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Материал рамы": "Алюминиевый сплав с анодированным покрытием",
      "Материалы панели": "Сверхтонкое стекло, PET, EVA, солнечная токопроводящая лента",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "SP-30",
        "label": "30 Вт",
        "price": 2650,
        "availability": "in-stock",
        "salesMode": "manager",
        "image": "/catalog-images/sp-30-50w_f7oG0.webp",
        "imageSrcSet": "/catalog-images/sp-30-50w_ZOW4Xl.webp 96w, /catalog-images/sp-30-50w_1cyuoX.webp 160w, /catalog-images/sp-30-50w_f7oG0.webp 320w, /catalog-images/sp-30-50w_1TgdDU.webp 640w, /catalog-images/sp-30-50w_Z1qumKH.webp 960w, /catalog-images/sp-30-50w_2drfYz.webp 1200w"
      }
    ]
  },
  {
    "slug": "gibkaya-solnechnaya-panel-210w-33-9v",
    "name": "Гибкая солнечная панель 210W 33.9V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/fsp-210w_Z9eC6n.webp"
    ],
    "imageSrcSet": "/catalog-images/fsp-210w_OuGJv.webp 96w, /catalog-images/fsp-210w_Z1RcvpR.webp 160w, /catalog-images/fsp-210w_Z9eC6n.webp 320w, /catalog-images/fsp-210w_Zrj9ca.webp 640w, /catalog-images/fsp-210w_Z2mEFMp.webp 960w, /catalog-images/fsp-210w_Z1RYK4H.webp 1200w",
    "shortDescription": "Гибкая солнечная панель 210W 33.9V",
    "description": "Гибкая солнечная панель 210W 33.9V",
    "characteristics": {
      "Модель": "FSP-210",
      "Номинальная мощность": "210 Вт",
      "Рабочее напряжение (Vmp)": "33,9 В",
      "Рабочий ток (Imp)": "6,5 А",
      "Напряжение холостого хода (Voc)": "39,1 В",
      "Ток короткого замыкания (Isc)": "6,9 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "1 154 × 990 × 22 мм",
      "Вес панели": "≈ 2,5 кг",
      "Количество ячеек": "60 шт.",
      "Размер ячейки": "182 × 91 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "0,5 м, MC4",
      "Максимальное системное напряжение": "1 000 В",
      "Конструкция": "Без рамы",
      "Материалы панели": "Прозрачный и белый PET, EVA, сотовая структура CELL",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "FSP-210",
        "label": "210 Вт",
        "price": 12230,
        "availability": "preorder",
        "image": "/catalog-images/fsp-210w_Z9eC6n.webp",
        "imageSrcSet": "/catalog-images/fsp-210w_OuGJv.webp 96w, /catalog-images/fsp-210w_Z1RcvpR.webp 160w, /catalog-images/fsp-210w_Z9eC6n.webp 320w, /catalog-images/fsp-210w_Zrj9ca.webp 640w, /catalog-images/fsp-210w_Z2mEFMp.webp 960w, /catalog-images/fsp-210w_Z1RYK4H.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-solnechnaya-panel-100w-20v",
    "name": "Портативная солнечная панель 100W 20V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/sp-100w_3FKLL.webp"
    ],
    "imageSrcSet": "/catalog-images/sp-100w_27eNzh.webp 96w, /catalog-images/sp-100w_1nmu58.webp 160w, /catalog-images/sp-100w_3FKLL.webp 320w, /catalog-images/sp-100w_Z250ujj.webp 640w, /catalog-images/sp-100w_ZYLh7V.webp 960w, /catalog-images/sp-100w_2eJdf4.webp 1200w",
    "shortDescription": "Портативная солнечная панель 100W 20V",
    "description": "Портативная солнечная панель 100W 20V",
    "characteristics": {
      "Модель": "SP-100",
      "Номинальная мощность": "100 Вт",
      "Рабочее напряжение (Vmp)": "20 В",
      "Рабочий ток (Imp)": "4,99 А",
      "Напряжение холостого хода (Voc)": "23,65 В",
      "Ток короткого замыкания (Isc)": "5,18 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "880 × 540 × 30 мм",
      "Вес панели": "≈ 5,3 кг",
      "Количество ячеек": "36 шт.",
      "Размер ячейки": "210 × 52,5 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Материал рамы": "Алюминиевый сплав с анодированным покрытием",
      "Материалы панели": "Сверхтонкое стекло, PET, EVA, солнечная токопроводящая лента",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "SP-100",
        "label": "100 Вт",
        "price": 5250,
        "availability": "in-stock",
        "salesMode": "manager",
        "image": "/catalog-images/sp-100w_3FKLL.webp",
        "imageSrcSet": "/catalog-images/sp-100w_27eNzh.webp 96w, /catalog-images/sp-100w_1nmu58.webp 160w, /catalog-images/sp-100w_3FKLL.webp 320w, /catalog-images/sp-100w_Z250ujj.webp 640w, /catalog-images/sp-100w_ZYLh7V.webp 960w, /catalog-images/sp-100w_2eJdf4.webp 1200w"
      }
    ]
  },
  {
    "slug": "solnechnaya-panel-450-vt-41-v",
    "name": "Солнечная панель 450 Вт 41 В",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/sp-100w_3FKLL.webp"
    ],
    "imageSrcSet": "/catalog-images/sp-100w_27eNzh.webp 96w, /catalog-images/sp-100w_1nmu58.webp 160w, /catalog-images/sp-100w_3FKLL.webp 320w, /catalog-images/sp-100w_Z250ujj.webp 640w, /catalog-images/sp-100w_ZYLh7V.webp 960w, /catalog-images/sp-100w_2eJdf4.webp 1200w",
    "shortDescription": "Солнечная панель 450 Вт 41 В",
    "description": "Солнечная панель 450 Вт 41 В",
    "characteristics": {
      "Модель": "SP-450",
      "Номинальная мощность": "450 Вт",
      "Допустимое отклонение мощности": "0…+5 Вт",
      "Рабочее напряжение (Vmp)": "41 В",
      "Рабочий ток (Imp)": "10,98 А",
      "Напряжение холостого хода (Voc)": "49,2 В",
      "Ток короткого замыкания (Isc)": "12,3 А",
      "КПД панели": "22,55 %",
      "КПД фотоэлементов": "23 %",
      "Номинальная рабочая температура фотоэлемента (NOCT)": "45 ± 2 °C",
      "Максимальный ток предохранителя": "15 А",
      "Тип солнечных элементов": "N-тип TOPCon, монокристаллический кремний",
      "Рабочая температура": "−40…+85 °C",
      "Размеры панели": "1 760 × 1 134 мм",
      "Вес панели": "≈ 22 кг",
      "Размер ячейки": "182 × 182 мм",
      "Максимальное системное напряжение": "1 000 В DC (IEC) / 600 В DC (UL)",
      "Материалы панели": "Полностью закалённое текстурированное стекло для солнечных панелей, толщина 3 мм",
      "Снеговая нагрузка": "До 5 400 Па",
      "Ветровая нагрузка": "До 2 400 Па",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "SP-450",
        "label": "450 Вт",
        "price": 83,
        "availability": "preorder",
        "image": "/catalog-images/sp-100w_3FKLL.webp",
        "imageSrcSet": "/catalog-images/sp-100w_27eNzh.webp 96w, /catalog-images/sp-100w_1nmu58.webp 160w, /catalog-images/sp-100w_3FKLL.webp 320w, /catalog-images/sp-100w_Z250ujj.webp 640w, /catalog-images/sp-100w_ZYLh7V.webp 960w, /catalog-images/sp-100w_2eJdf4.webp 1200w"
      }
    ]
  },
  {
    "slug": "gibkaya-solnechnaya-panel-30w-18v",
    "name": "Гибкая солнечная панель 30W 18V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/fsp-30-50w_ZXFfNQ.webp"
    ],
    "imageSrcSet": "/catalog-images/fsp-30-50w_mFHSY.webp 96w, /catalog-images/fsp-30-50w_Z19D4rV.webp 160w, /catalog-images/fsp-30-50w_ZXFfNQ.webp 320w, /catalog-images/fsp-30-50w_ZvHVNj.webp 640w, /catalog-images/fsp-30-50w_28B1sU.webp 960w, /catalog-images/fsp-30-50w_ZQSJLH.webp 1200w",
    "shortDescription": "Гибкая солнечная панель для автономного и резервного электроснабжения. Лёгкая конструкция подходит для установки там, где важны небольшой вес и гибкость панели.",
    "description": "Гибкая солнечная панель для автономного и резервного электроснабжения. Лёгкая конструкция подходит для установки там, где важны небольшой вес и гибкость панели.",
    "characteristics": {
      "Модель": "FSP-30",
      "Номинальная мощность": "30 Вт",
      "Рабочее напряжение (Vmp)": "18 В",
      "Рабочий ток (Imp)": "1,6 А",
      "Напряжение холостого хода (Voc)": "21,7 В",
      "Ток короткого замыкания (Isc)": "1,8 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "425 × 400 × 17 мм",
      "Вес панели": "≈ 0,7 кг",
      "Количество ячеек": "32 шт.",
      "Размер ячейки": "91 × 45 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Конструкция": "Без рамы",
      "Материалы панели": "Прозрачный и белый PET, EVA, сотовая структура CELL",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "FSP-30",
        "label": "30 Вт",
        "price": 2950,
        "availability": "in-stock",
        "image": "/catalog-images/fsp-30-50w_ZXFfNQ.webp",
        "imageSrcSet": "/catalog-images/fsp-30-50w_mFHSY.webp 96w, /catalog-images/fsp-30-50w_Z19D4rV.webp 160w, /catalog-images/fsp-30-50w_ZXFfNQ.webp 320w, /catalog-images/fsp-30-50w_ZvHVNj.webp 640w, /catalog-images/fsp-30-50w_28B1sU.webp 960w, /catalog-images/fsp-30-50w_ZQSJLH.webp 1200w"
      }
    ]
  },
  {
    "slug": "gibkaya-solnechnaya-panel-100w-17v",
    "name": "Гибкая солнечная панель 100W 17V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/fsp-100w_Z1jUOr1.webp"
    ],
    "imageSrcSet": "/catalog-images/fsp-100w_Z1OTCVF.webp 96w, /catalog-images/fsp-100w_22iq3q.webp 160w, /catalog-images/fsp-100w_Z1jUOr1.webp 320w, /catalog-images/fsp-100w_Z1C0lwN.webp 640w, /catalog-images/fsp-100w_1wPfFS.webp 960w, /catalog-images/fsp-100w_2m97XW.webp 1200w",
    "shortDescription": "Гибкая солнечная панель 100W 17V",
    "description": "Гибкая солнечная панель 100W 17V",
    "characteristics": {
      "Модель": "FSP-100",
      "Номинальная мощность": "100 Вт",
      "Рабочее напряжение (Vmp)": "17 В",
      "Рабочий ток (Imp)": "5,8 А",
      "Напряжение холостого хода (Voc)": "20,5 В",
      "Ток короткого замыкания (Isc)": "6,3 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "1 010 × 570 × 17 мм",
      "Вес панели": "≈ 2,05 кг",
      "Количество ячеек": "30 шт.",
      "Размер ячейки": "182 × 91 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Конструкция": "Без рамы",
      "Материалы панели": "Прозрачный и белый PET, EVA, сотовая структура CELL",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "FSP-100",
        "label": "100 Вт",
        "price": 6750,
        "availability": "preorder",
        "image": "/catalog-images/fsp-100w_Z1jUOr1.webp",
        "imageSrcSet": "/catalog-images/fsp-100w_Z1OTCVF.webp 96w, /catalog-images/fsp-100w_22iq3q.webp 160w, /catalog-images/fsp-100w_Z1jUOr1.webp 320w, /catalog-images/fsp-100w_Z1C0lwN.webp 640w, /catalog-images/fsp-100w_1wPfFS.webp 960w, /catalog-images/fsp-100w_2m97XW.webp 1200w"
      }
    ]
  },
  {
    "slug": "gibkaya-solnechnaya-panel-50w-18v",
    "name": "Гибкая солнечная панель 50W 18V",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/fsp-30-50w_ZXFfNQ.webp"
    ],
    "imageSrcSet": "/catalog-images/fsp-30-50w_mFHSY.webp 96w, /catalog-images/fsp-30-50w_Z19D4rV.webp 160w, /catalog-images/fsp-30-50w_ZXFfNQ.webp 320w, /catalog-images/fsp-30-50w_ZvHVNj.webp 640w, /catalog-images/fsp-30-50w_28B1sU.webp 960w, /catalog-images/fsp-30-50w_ZQSJLH.webp 1200w",
    "shortDescription": "Гибкая солнечная панель 50W 18V",
    "description": "Гибкая солнечная панель 50W 18V",
    "characteristics": {
      "Модель": "FSP-50",
      "Номинальная мощность": "50 Вт",
      "Рабочее напряжение (Vmp)": "18 В",
      "Рабочий ток (Imp)": "2,8 А",
      "Напряжение холостого хода (Voc)": "21,7 В",
      "Ток короткого замыкания (Isc)": "3,1 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "630 × 452 × 17 мм",
      "Вес панели": "≈ 1,1 кг",
      "Количество ячеек": "32 шт.",
      "Размер ячейки": "210 × 35 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Конструкция": "Без рамы",
      "Материалы панели": "Прозрачный и белый PET, EVA, сотовая структура CELL",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "FSP-50",
        "label": "50 Вт",
        "price": 4050,
        "availability": "preorder",
        "image": "/catalog-images/fsp-30-50w_ZXFfNQ.webp",
        "imageSrcSet": "/catalog-images/fsp-30-50w_mFHSY.webp 96w, /catalog-images/fsp-30-50w_Z19D4rV.webp 160w, /catalog-images/fsp-30-50w_ZXFfNQ.webp 320w, /catalog-images/fsp-30-50w_ZvHVNj.webp 640w, /catalog-images/fsp-30-50w_28B1sU.webp 960w, /catalog-images/fsp-30-50w_ZQSJLH.webp 1200w"
      }
    ]
  },
  {
    "slug": "portativnaya-solnechnaya-panel-50w-18v",
    "name": "Портативная солнечная панель 50w 18v",
    "category": "Солнечные панели",
    "images": [
      "/catalog-images/sp-30-50w_f7oG0.webp"
    ],
    "imageSrcSet": "/catalog-images/sp-30-50w_ZOW4Xl.webp 96w, /catalog-images/sp-30-50w_1cyuoX.webp 160w, /catalog-images/sp-30-50w_f7oG0.webp 320w, /catalog-images/sp-30-50w_1TgdDU.webp 640w, /catalog-images/sp-30-50w_Z1qumKH.webp 960w, /catalog-images/sp-30-50w_2drfYz.webp 1200w",
    "shortDescription": "Портативная солнечная панель 50w 18v",
    "description": "Портативная солнечная панель 50w 18v",
    "characteristics": {
      "Модель": "SP-50",
      "Номинальная мощность": "50 Вт",
      "Рабочее напряжение (Vmp)": "18 В",
      "Рабочий ток (Imp)": "2,72 А",
      "Напряжение холостого хода (Voc)": "21,68 В",
      "Ток короткого замыкания (Isc)": "2,86 А",
      "Тип солнечных элементов": "Монокристаллический кремний",
      "Рабочая температура": "−20…+60 °C",
      "Размеры панели": "740 × 400 × 30 мм",
      "Вес панели": "≈ 3,3 кг",
      "Количество ячеек": "33 шт.",
      "Размер ячейки": "210 × 30 мм",
      "Степень защиты": "IP65",
      "Кабель и разъём выхода": "3 м, DC 5521",
      "Максимальное системное напряжение": "1 000 В",
      "Материал рамы": "Алюминиевый сплав с анодированным покрытием",
      "Материалы панели": "Сверхтонкое стекло, PET, EVA, солнечная токопроводящая лента",
      "Условия тестирования": "AM1.5 / 1000 Вт/м² / 25 °C"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "SP-50",
        "label": "50 Вт",
        "price": 3400,
        "availability": "in-stock",
        "salesMode": "manager",
        "image": "/catalog-images/sp-30-50w_f7oG0.webp",
        "imageSrcSet": "/catalog-images/sp-30-50w_ZOW4Xl.webp 96w, /catalog-images/sp-30-50w_1cyuoX.webp 160w, /catalog-images/sp-30-50w_f7oG0.webp 320w, /catalog-images/sp-30-50w_1TgdDU.webp 640w, /catalog-images/sp-30-50w_Z1qumKH.webp 960w, /catalog-images/sp-30-50w_2drfYz.webp 1200w"
      }
    ]
  },
  {
    "slug": "vneshniy-akkumulyator-50000-mah-s-bystroy-zaryadkoy",
    "name": "Внешний аккумулятор 50000 mAh с быстрой зарядкой",
    "category": "POWERBANK",
    "images": [
      "/catalog-images/powerbank-50_umdvH.webp"
    ],
    "imageSrcSet": "/catalog-images/powerbank-50_28XtAd.webp 96w, /catalog-images/powerbank-50_HzDcR.webp 160w, /catalog-images/powerbank-50_umdvH.webp 320w, /catalog-images/powerbank-50_ZiU4rg.webp 640w, /catalog-images/powerbank-50_1vN9yg.webp 960w, /catalog-images/powerbank-50_ZDdo2r.webp 1200w",
    "shortDescription": "Внешний аккумулятор 50000 mAh с быстрой зарядкой",
    "description": "Внешний аккумулятор 50000 mAh с быстрой зарядкой",
    "characteristics": {
      "Тип устройства": "Внешний аккумулятор (PowerBank)",
      "Ёмкость": "50 000 мА·ч",
      "Тип аккумулятора": "Литий-полимерный (Li-Pol)",
      "Максимальная мощность зарядки": "22,5 Вт",
      "Быстрая зарядка": "Поддерживается",
      "Встроенные кабели": "4 шт.",
      "Встроенный USB-кабель": "5 В / 2,1 А, макс.",
      "Кабель Lightning": "5 В / 2 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Кабель USB Type-C": "4,5 В / 5 А; 5 В / 4,5 А; 9 В / 2 А; 12 В / 1,5 А",
      "Кабель Micro-USB": "5 В / 2 А, макс.",
      "USB-порт": "4,5 В / 5 А; 5 В / 4,5 А; 9 В / 2 А; 12 В / 1,5 А",
      "USB Type-C": "5 В / 2 А; 9 В / 2 А; 12 В / 1,5 А",
      "Micro-USB": "5 В / 2 А; 9 В / 2 А; 12 В / 1,5 А",
      "Второй разъём USB Type-C": "5 В / 2 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Дисплей": "Цифровой, отображение уровня заряда",
      "Беспроводная зарядка": "Нет",
      "Материал корпуса": "Поликарбонат (PC) + ABS-пластик",
      "Размеры": "18 × 10,5 × 8 см",
      "Вес": "1 050 г",
      "Цвет": "Чёрный"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "PB-50",
        "label": "50 000 мАч",
        "price": 3250,
        "availability": "in-stock",
        "image": "/catalog-images/powerbank-50_umdvH.webp",
        "imageSrcSet": "/catalog-images/powerbank-50_28XtAd.webp 96w, /catalog-images/powerbank-50_HzDcR.webp 160w, /catalog-images/powerbank-50_umdvH.webp 320w, /catalog-images/powerbank-50_ZiU4rg.webp 640w, /catalog-images/powerbank-50_1vN9yg.webp 960w, /catalog-images/powerbank-50_ZDdo2r.webp 1200w"
      }
    ]
  },
  {
    "slug": "vneshniy-akkumulyator-60000-mah-s-bystroy-zaryadkoy",
    "name": "Внешний аккумулятор 60000 mAh с быстрой зарядкой",
    "category": "POWERBANK",
    "images": [
      "/catalog-images/powerbank-60_ZmwAtl.webp"
    ],
    "imageSrcSet": "/catalog-images/powerbank-60_Z27Prgz.webp 96w, /catalog-images/powerbank-60_1AdyPI.webp 160w, /catalog-images/powerbank-60_ZmwAtl.webp 320w, /catalog-images/powerbank-60_Z1yMUBk.webp 640w, /catalog-images/powerbank-60_Z1LXQuE.webp 960w, /catalog-images/powerbank-60_1CpJd5.webp 1200w",
    "shortDescription": "Внешний аккумулятор 60000 mAh с быстрой зарядкой",
    "description": "Внешний аккумулятор 60000 mAh с быстрой зарядкой",
    "characteristics": {
      "Тип устройства": "Внешний аккумулятор (PowerBank)",
      "Ёмкость": "60 000 мА·ч",
      "Тип аккумулятора": "Литий-полимерный (Li-Pol)",
      "Максимальная мощность зарядки": "22,5 Вт",
      "Быстрая зарядка": "Поддерживается",
      "Встроенные кабели": "4 шт.",
      "Встроенный USB-кабель": "5 В / 2 А, макс.",
      "Кабель USB Type-C": "5 В / 3 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Кабель Micro-USB": "5 В / 2 А, макс.",
      "Кабель Lightning": "5 В / 2 А, макс.",
      "USB-порт 1": "5 В / 3 А; 9 В / 2 А; 10 В / 2,25 А; 12 В / 1,5 А",
      "USB-порты 2 / 3 / 4": "5 В / 2 А, макс.",
      "USB Type-C 1 / 2": "5 В / 3 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Вход USB Type-C 1 / 2": "5 В / 2 А; 9 В / 2 А; 12 В / 1,5 А",
      "Дисплей": "Цифровой, отображение уровня заряда",
      "Встроенное LED-освещение": "Есть",
      "Беспроводная зарядка": "Нет",
      "Материал корпуса": "Поликарбонат (PC) + ABS-пластик",
      "Размеры": "17,5 × 11,2 × 8,3 см",
      "Вес": "1 340 г",
      "Цвет": "Чёрный + серый"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "PB-60",
        "label": "60 000 мАч",
        "price": 4250,
        "availability": "in-stock",
        "image": "/catalog-images/powerbank-60_ZmwAtl.webp",
        "imageSrcSet": "/catalog-images/powerbank-60_Z27Prgz.webp 96w, /catalog-images/powerbank-60_1AdyPI.webp 160w, /catalog-images/powerbank-60_ZmwAtl.webp 320w, /catalog-images/powerbank-60_Z1yMUBk.webp 640w, /catalog-images/powerbank-60_Z1LXQuE.webp 960w, /catalog-images/powerbank-60_1CpJd5.webp 1200w"
      }
    ]
  },
  {
    "slug": "vneshniy-akkumulyator-20000-mah-s-bystroy-zaryadkoy",
    "name": "Внешний аккумулятор 20000 mAh с быстрой зарядкой",
    "category": "POWERBANK",
    "images": [
      "/catalog-images/powerbank-20_Z2hWEtC.webp"
    ],
    "imageSrcSet": "/catalog-images/powerbank-20_2nu6Li.webp 96w, /catalog-images/powerbank-20_Z24JeMs.webp 160w, /catalog-images/powerbank-20_Z2hWEtC.webp 320w, /catalog-images/powerbank-20_1XWbml.webp 640w, /catalog-images/powerbank-20_Z1gvIr4.webp 960w, /catalog-images/powerbank-20_ZJVnhI.webp 1200w",
    "shortDescription": "PowerBank с быстрой зарядкой до 22,5 Вт, встроенными кабелями и цифровым дисплеем. Подходит для повседневной зарядки мобильных устройств.",
    "description": "PowerBank с быстрой зарядкой до 22,5 Вт, встроенными кабелями и цифровым дисплеем. Подходит для повседневной зарядки мобильных устройств.",
    "characteristics": {
      "Тип устройства": "Внешний аккумулятор (PowerBank)",
      "Ёмкость": "20 000 мА·ч",
      "Тип аккумулятора": "Литий-полимерный (Li-Pol)",
      "Максимальная мощность зарядки": "22,5 Вт",
      "Быстрая зарядка": "Поддерживается",
      "Встроенные кабели": "4 шт.",
      "Встроенный USB-кабель": "5 В / 2,1 А, макс.",
      "Кабель Lightning": "5 В / 2 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Кабель USB Type-C": "4,5 В / 5 А; 5 В / 4,5 А; 9 В / 2 А; 12 В / 1,5 А",
      "Кабель Micro-USB": "5 В / 2 А, макс.",
      "USB-порт": "4,5 В / 5 А; 5 В / 4,5 А; 9 В / 2 А; 12 В / 1,5 А",
      "USB Type-C": "5 В / 2 А; 9 В / 2,22 А; 12 В / 1,67 А",
      "Micro-USB": "5 В / 2 А; 9 В / 2 А; 12 В / 1,5 А",
      "Дополнительный USB Type-C": "5 В / 2 А; 9 В / 2 А; 12 В / 1,5 А",
      "Дисплей": "Цифровой, отображение уровня заряда",
      "Беспроводная зарядка": "Нет",
      "Материал корпуса": "Поликарбонат (PC) + ABS-пластик",
      "Размеры": "18 × 10,5 × 4,5 см",
      "Вес": "490 г",
      "Цвет": "Чёрный"
    },
    "packageContents": [],
    "warranty": "1 год со дня продажи",
    "variants": [
      {
        "sku": "PB-20",
        "label": "20 000 мАч",
        "price": 1430,
        "availability": "in-stock",
        "image": "/catalog-images/powerbank-20_Z2hWEtC.webp",
        "imageSrcSet": "/catalog-images/powerbank-20_2nu6Li.webp 96w, /catalog-images/powerbank-20_Z24JeMs.webp 160w, /catalog-images/powerbank-20_Z2hWEtC.webp 320w, /catalog-images/powerbank-20_1XWbml.webp 640w, /catalog-images/powerbank-20_Z1gvIr4.webp 960w, /catalog-images/powerbank-20_ZJVnhI.webp 1200w"
      }
    ]
  }
];
