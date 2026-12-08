export const locales = ["ru", "kk"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const dictionary = {
  ru: {
    brand: {
      mark: "A",
      lineOne: "AUTO",
      lineTwo: "STUDIO",
      russianCode: "RU",
      kazakhCode: "KK",
    },
    metadata: {
      title: "Auto Studio — демонстрационный проект",
      description: "Демонстрационный сайт студии автомобильного детейлинга.",
    },
    navigation: {
      label: "Основная навигация",
      services: "Услуги",
      works: "Работы",
      about: "О студии",
      contacts: "Контакты",
      privacy: "Конфиденциальность",
      home: "Главная",
    },
    header: {
      contactAction: "Связаться",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      languageLabel: "Выбор языка",
      russian: "Русский",
      kazakh: "Қазақша",
    },
    footer: {
      description: "Демонстрационный сайт студии автомобильного детейлинга.",
      note: "Проект для портфолио. Сведения о реальной компании не представлены.",
      navigationLabel: "Разделы сайта",
      copyright: "Auto Studio · Демонстрационный проект",
    },
    placeholder: {
      eyebrow: "Структура проекта",
      message: "Этот раздел будет подготовлен отдельно.",
      calculatorMessage:
        "Калькулятор находится в разработке. Цены и правила расчёта будут добавлены после согласования фактических данных.",
      skipLink: "Перейти к содержимому",
    },
    pages: {
      home: "Главная",
      services: "Услуги",
      works: "Работы",
      about: "О студии",
      contacts: "Контакты",
      privacy: "Конфиденциальность",
      calculator: "Калькулятор",
      notFound: "Страница не найдена",
      notFoundMessage:
        "Проверьте адрес или выберите направление в каталоге услуг.",
    },
  },
  kk: {
    brand: {
      mark: "A",
      lineOne: "AUTO",
      lineTwo: "STUDIO",
      russianCode: "RU",
      kazakhCode: "KK",
    },
    metadata: {
      title: "Auto Studio — демонстрациялық жоба",
      description: "Автокөлік детейлинг студиясының демонстрациялық сайты.",
    },
    navigation: {
      label: "Негізгі навигация",
      services: "Қызметтер",
      works: "Жұмыстар",
      about: "Студия туралы",
      contacts: "Байланыс",
      privacy: "Құпиялылық",
      home: "Басты бет",
    },
    header: {
      contactAction: "Байланысу",
      openMenu: "Мәзірді ашу",
      closeMenu: "Мәзірді жабу",
      languageLabel: "Тілді таңдау",
      russian: "Русский",
      kazakh: "Қазақша",
    },
    footer: {
      description: "Автокөлік детейлинг студиясының демонстрациялық сайты.",
      note: "Портфолиоға арналған жоба. Нақты компания туралы мәлімет берілмеген.",
      navigationLabel: "Сайт бөлімдері",
      copyright: "Auto Studio · Демонстрациялық жоба",
    },
    placeholder: {
      eyebrow: "Жоба құрылымы",
      message: "Бұл бөлім жеке әзірленеді.",
      calculatorMessage:
        "Калькулятор әзірленіп жатыр. Бағалар мен есептеу тәртібі нақты деректер келісілгеннен кейін қосылады.",
      skipLink: "Мазмұнға өту",
    },
    pages: {
      home: "Басты бет",
      services: "Қызметтер",
      works: "Жұмыстар",
      about: "Студия туралы",
      contacts: "Байланыс",
      privacy: "Құпиялылық",
      calculator: "Калькулятор",
      notFound: "Бет табылмады",
      notFoundMessage:
        "Мекенжайды тексеріңіз немесе қызметтер каталогынан бағыт таңдаңыз.",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale];
}
