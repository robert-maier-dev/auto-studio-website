import type {
  CalculatorExtraId,
  VehicleCondition,
  VehicleType,
} from "@/data/calculator-pricing";
import type { Locale } from "@/lib/i18n";
import type {
  ContactMethod,
  DemoRequestErrorCode,
} from "@/lib/demo-request-validation";

type ChoiceCopy = { label: string; description: string };

export type CalculatorCopy = {
  metadata: { title: string; description: string };
  eyebrow: string;
  title: string;
  introduction: string;
  priceNotice: string;
  calculatorHeading: string;
  serviceLabel: string;
  serviceHelp: string;
  vehicleLegend: string;
  conditionLegend: string;
  extrasLegend: string;
  noExtras: string;
  vehicles: Record<VehicleType, ChoiceCopy>;
  conditions: Record<VehicleCondition, ChoiceCopy>;
  extras: Record<CalculatorExtraId, ChoiceCopy>;
  reset: string;
  resetAnnouncement: string;
  resultHeading: string;
  selectedParameters: string;
  vehicleLabel: string;
  conditionLabel: string;
  extrasLabel: string;
  noSelectedExtras: string;
  estimateLabel: string;
  estimateNotice: string;
  formHeading: string;
  formIntroduction: string;
  formNotice: string;
  fields: {
    name: string;
    phone: string;
    service: string;
    vehicle: string;
    comment: string;
    contactMethod: string;
  };
  fieldHelp: { phone: string; vehicle: string; comment: string };
  contactMethods: Record<ContactMethod, string>;
  submit: string;
  checking: string;
  checked: string;
  checkingAnnouncement: string;
  invalidSummary: string;
  errors: Record<DemoRequestErrorCode, string>;
};

export const calculatorCopy: Record<Locale, CalculatorCopy> = {
  ru: {
    metadata: {
      title: "Демонстрационный калькулятор детейлинга | Auto Studio",
      description:
        "Интерактивный пример расчёта демонстрационной оценки по услуге, автомобилю и объёму работ.",
    },
    eyebrow: "Интерактивный инструмент",
    title: "Соберите демонстрационную оценку",
    introduction:
      "Выберите направление ухода, тип автомобиля и его состояние. Калькулятор покажет, как сочетание параметров меняет условный диапазон.",
    priceNotice:
      "Демонстрационный калькулятор. Все цены и коэффициенты являются условными и используются исключительно для демонстрации работы интерфейса. Они не являются действующим прайс-листом или коммерческим предложением.",
    calculatorHeading: "Параметры расчёта",
    serviceLabel: "Направление услуги",
    serviceHelp:
      "Выберите одну услугу из каталога. Для неё ниже показаны название и краткое описание.",
    vehicleLegend: "Тип автомобиля",
    conditionLegend: "Состояние автомобиля",
    extrasLegend: "Дополнительный объём",
    noExtras: "Для этого направления дополнительных параметров нет.",
    vehicles: {
      compact: {
        label: "Компактный автомобиль",
        description: "Компактный кузов",
      },
      sedan: { label: "Седан", description: "Средний размер кузова" },
      crossover: { label: "Кроссовер", description: "Увеличенный кузов" },
      suv: {
        label: "Большой внедорожник",
        description: "Крупный кузов",
      },
    },
    conditions: {
      good: {
        label: "Хорошее",
        description: "Без заметных сложных загрязнений и дополнительных зон.",
      },
      moderate: {
        label: "Умеренное",
        description: "Есть участки, которым может потребоваться больше времени.",
      },
      "extra-attention": {
        label: "Требует внимания",
        description: "Некоторым зонам может понадобиться дополнительная подготовка.",
      },
    },
    extras: {
      "additional-exterior-zones": {
        label: "Дополнительные внешние зоны",
        description: "Добавить к расчёту больше элементов кузова.",
      },
      "deeper-cabin-care": {
        label: "Больше внимания салону",
        description: "Предусмотреть дополнительный объём работ в салоне.",
      },
      "wheel-care": {
        label: "Уход за колёсами",
        description: "Добавить отдельную обработку колёсных зон.",
      },
      "surface-preparation": {
        label: "Дополнительная подготовка поверхности",
        description: "Учесть отдельный этап подготовки перед выбранной услугой.",
      },
    },
    reset: "Сбросить параметры",
    resetAnnouncement: "Параметры калькулятора сброшены.",
    resultHeading: "Ваша демонстрационная оценка",
    selectedParameters: "Выбрано для расчёта",
    vehicleLabel: "Автомобиль",
    conditionLabel: "Состояние",
    extrasLabel: "Дополнения",
    noSelectedExtras: "Не выбраны",
    estimateLabel: "Условный диапазон",
    estimateNotice:
      "Это пример работы формулы, а не обещание итоговой цены. Реальные расценки и условия услуги не предоставлены.",
    formHeading: "Демонстрационная форма",
    formIntroduction:
      "Параметры автомобиля и услуга из калькулятора уже учтены. Их можно изменить в этой форме.",
    formNotice:
      "Демонстрационная форма. Не вводите настоящие персональные данные. Информация не отправляется и не сохраняется.",
    fields: {
      name: "Имя",
      phone: "Телефон",
      service: "Выбранная услуга",
      vehicle: "Автомобиль",
      comment: "Комментарий",
      contactMethod: "Предпочитаемый способ связи",
    },
    fieldHelp: {
      phone: "Введите номер в международном формате или с кодом страны.",
      vehicle: "Поле предварительно заполнено типом автомобиля из калькулятора.",
      comment: "Не указывайте персональные данные. Максимум 500 символов.",
    },
    contactMethods: {
      phone: "Телефон",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
    },
    submit: "Проверить заполнение",
    checking: "Проверяем форму…",
    checked:
      "Демонстрационная проверка завершена. Данные не отправлялись и не сохранялись.",
    checkingAnnouncement: "Выполняется демонстрационная проверка формы.",
    invalidSummary: "Проверьте отмеченные поля.",
    errors: {
      required: "Заполните это поле.",
      invalidName:
        "Введите имя длиной от 2 до 80 букв; допустимы пробелы, дефис и апостроф.",
      invalidPhone:
        "Проверьте номер: допустимы 7–15 цифр, пробелы и знаки + ( ) - .",
      invalidService: "Выберите услугу из списка.",
      invalidVehicle: "Укажите автомобиль не длиннее 100 символов.",
      commentTooLong: "Комментарий не должен превышать 500 символов.",
    },
  },
  kk: {
    metadata: {
      title: "Детейлингтің демонстрациялық калькуляторы | Auto Studio",
      description:
        "Қызмет, көлік және жұмыс көлемі параметрлерімен демонстрациялық есептеу мысалы.",
    },
    eyebrow: "Интерактивті құрал",
    title: "Демонстрациялық бағалауды құрастырыңыз",
    introduction:
      "Күтім бағытын, көлік түрін және оның күйін таңдаңыз. Калькулятор осы параметрлердің шартты аралыққа қалай әсер ететінін көрсетеді.",
    priceNotice:
      "Демонстрациялық калькулятор. Барлық бағалар мен коэффициенттер шартты және тек интерфейстің жұмысын көрсету үшін қолданылады. Олар қолданыстағы прайс-парақ немесе коммерциялық ұсыныс болып саналмайды.",
    calculatorHeading: "Есептеу параметрлері",
    serviceLabel: "Қызмет бағыты",
    serviceHelp:
      "Каталогтан бір қызметті таңдаңыз. Төменде оның атауы мен қысқаша сипаттамасы көрсетіледі.",
    vehicleLegend: "Көлік түрі",
    conditionLegend: "Көліктің күйі",
    extrasLegend: "Қосымша жұмыс көлемі",
    noExtras: "Бұл бағыт үшін қосымша параметр қарастырылмаған.",
    vehicles: {
      compact: {
        label: "Шағын көлік",
        description: "Шағын кузов",
      },
      sedan: { label: "Седан", description: "Орташа өлшемді кузов" },
      crossover: { label: "Кроссовер", description: "Үлкендеу кузов" },
      suv: {
        label: "Үлкен жол талғамайтын көлік",
        description: "Ірі кузов",
      },
    },
    conditions: {
      good: {
        label: "Жақсы",
        description: "Көзге көрінетін күрделі кір немесе қосымша аймақтар жоқ.",
      },
      moderate: {
        label: "Орташа",
        description: "Кейбір жерлерге көбірек уақыт қажет болуы мүмкін.",
      },
      "extra-attention": {
        label: "Қосымша күтім қажет",
        description: "Кейбір аймақтарға қосымша дайындау қажет болуы мүмкін.",
      },
    },
    extras: {
      "additional-exterior-zones": {
        label: "Қосымша сыртқы аймақтар",
        description: "Есепке кузовтың көбірек бөлігін қосу.",
      },
      "deeper-cabin-care": {
        label: "Салонға көбірек көңіл бөлу",
        description: "Салон жұмыстарының қосымша көлемін ескеру.",
      },
      "wheel-care": {
        label: "Дөңгелектерге күтім",
        description: "Дөңгелек аймақтарын бөлек өңдеуді қосу.",
      },
      "surface-preparation": {
        label: "Бетті қосымша дайындау",
        description: "Таңдалған қызмет алдындағы бөлек дайындық кезеңін ескеру.",
      },
    },
    reset: "Параметрлерді тазарту",
    resetAnnouncement: "Калькулятор параметрлері бастапқы күйге келтірілді.",
    resultHeading: "Демонстрациялық бағалау",
    selectedParameters: "Есепке алынған параметрлер",
    vehicleLabel: "Көлік",
    conditionLabel: "Күйі",
    extrasLabel: "Қосымшалар",
    noSelectedExtras: "Таңдалмаған",
    estimateLabel: "Шартты аралық",
    estimateNotice:
      "Бұл — формуланың жұмысын көрсететін мысал, соңғы бағаға уәде емес. Нақты тарифтер мен қызмет шарттары берілмеген.",
    formHeading: "Демонстрациялық форма",
    formIntroduction:
      "Калькулятордағы көлік параметрлері мен қызмет автоматты түрде енгізілді. Оларды формада өзгертуге болады.",
    formNotice:
      "Демонстрациялық форма. Нақты жеке деректеріңізді енгізбеңіз. Ақпарат жіберілмейді және сақталмайды.",
    fields: {
      name: "Атыңыз",
      phone: "Телефон",
      service: "Таңдалған қызмет",
      vehicle: "Көлік",
      comment: "Түсініктеме",
      contactMethod: "Қалаған байланыс тәсілі",
    },
    fieldHelp: {
      phone: "Нөмірді халықаралық пішімде немесе ел кодымен енгізіңіз.",
      vehicle: "Өріс калькуляторда таңдалған көлік түрімен алдын ала толтырылған.",
      comment: "Жеке деректерді жазбаңыз. Ең көбі 500 таңба.",
    },
    contactMethods: {
      phone: "Телефон",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
    },
    submit: "Форманы тексеру",
    checking: "Форма тексеріліп жатыр…",
    checked:
      "Демонстрациялық тексеру аяқталды. Деректер жіберілген жоқ және сақталған жоқ.",
    checkingAnnouncement: "Форманы демонстрациялық тексеру орындалып жатыр.",
    invalidSummary: "Белгіленген өрістерді тексеріңіз.",
    errors: {
      required: "Бұл өрісті толтырыңыз.",
      invalidName:
        "Атыңызды 2–80 әріппен жазыңыз; бос орын, дефис және апостроф қолдануға болады.",
      invalidPhone:
        "Нөмірді тексеріңіз: 7–15 сан, бос орын және + ( ) - . таңбаларына болады.",
      invalidService: "Тізімнен қызмет таңдаңыз.",
      invalidVehicle: "Көлік атауы 100 таңбадан аспауы керек.",
      commentTooLong: "Түсініктеме 500 таңбадан аспауы керек.",
    },
  },
};
