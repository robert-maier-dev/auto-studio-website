import type { Locale } from "@/lib/i18n";
import { getService, type ServiceSlug } from "@/data/services";
import { workSlugs, type WorkSlug } from "@/data/work-slugs";

export { workSlugs };
export type { WorkSlug };

export const workCategories = [
  "exterior",
  "interior",
  "restoration",
  "protection",
] as const;

export type WorkCategory = (typeof workCategories)[number];
export type WorkFilterCategory = "all" | WorkCategory;

export type WorkImage = {
  src: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

export type WorkStage = {
  title: string;
  description: string;
};

export type WorkLocaleContent = {
  title: string;
  shortDescription: string;
  introduction: string;
  description: string[];
  conceptTitle: string;
  conceptDescription: string;
  stagesTitle: string;
  stages: WorkStage[];
  seo: {
    title: string;
    description: string;
  };
};

export type WorkRecord = {
  slug: WorkSlug;
  number: string;
  category: WorkCategory;
  layout: "surface" | "cabin" | "reflection" | "layers" | "contour" | "route";
  mainImage: string;
  images: readonly WorkImage[];
  relatedService: ServiceSlug;
  relatedWorks: readonly WorkSlug[];
  content: Record<Locale, WorkLocaleContent>;
};

const workVisuals = {
  wheel: {
    src: "/images/wheel-detail.webp",
    alt: {
      ru: "Крупный план автомобильного колеса на мокром покрытии, иллюстративное фото Unsplash",
      kk: "Ылғал беттегі автокөлік дөңгелегінің жақыннан көрінісі, Unsplash иллюстрациялық фотосы",
    },
    caption: {
      ru: "Иллюстративное фото Unsplash · не изображение работы Auto Studio",
      kk: "Unsplash-тағы иллюстрациялық фото · Auto Studio жұмысының суреті емес",
    },
  },
  interior: {
    src: "/images/interior-detail.webp",
    alt: {
      ru: "Салон автомобиля с открытой дверью, иллюстративное фото Unsplash",
      kk: "Есігі ашық автокөлік салоны, Unsplash иллюстрациялық фотосы",
    },
    caption: {
      ru: "Иллюстративное фото Unsplash · не изображение работы Auto Studio",
      kk: "Unsplash-тағы иллюстрациялық фото · Auto Studio жұмысының суреті емес",
    },
  },
  polishing: {
    src: "/images/hero-detailing.webp",
    alt: {
      ru: "Человек полирует тёмный автомобиль, иллюстративное фото Unsplash",
      kk: "Адам күңгірт түсті автокөлікті жылтыратып жатыр, Unsplash иллюстрациялық фотосы",
    },
    caption: {
      ru: "Иллюстративное фото Unsplash · не изображение работы Auto Studio",
      kk: "Unsplash-тағы иллюстрациялық фото · Auto Studio жұмысының суреті емес",
    },
  },
  finish: {
    src: "/images/finish-detail.webp",
    alt: {
      ru: "Капли воды на металлической панели автомобиля, иллюстративное фото Unsplash",
      kk: "Автокөліктің металл панеліндегі су тамшылары, Unsplash иллюстрациялық фотосы",
    },
    caption: {
      ru: "Иллюстративное фото Unsplash · не изображение работы Auto Studio",
      kk: "Unsplash-тағы иллюстрациялық фото · Auto Studio жұмысының суреті емес",
    },
  },
  cabinZones: {
    src: "/images/portfolio/concept-cabin-zones.svg",
    alt: {
      ru: "Авторская схема зонирования салона и материалов для демонстрационного проекта",
      kk: "Демонстрациялық жобаға арналған салон аймақтары мен материалдарының авторлық сызбасы",
    },
    caption: {
      ru: "Авторская концептуальная схема · не фотография автомобиля",
      kk: "Авторлық тұжырымдамалық сызба · автокөлік фотосы емес",
    },
  },
  coatingLayers: {
    src: "/images/portfolio/concept-coating-layers.svg",
    alt: {
      ru: "Авторская схема слоёв поверхности и защитного покрытия",
      kk: "Бет қабаттары мен қорғаныс жабынының авторлық сызбасы",
    },
    caption: {
      ru: "Авторская концептуальная схема · не фотография результата",
      kk: "Авторлық тұжырымдамалық сызба · нәтиже фотосы емес",
    },
  },
  filmContour: {
    src: "/images/portfolio/concept-ppf-contour.svg",
    alt: {
      ru: "Авторская схема контура кузовной панели для проекта о защитной плёнке",
      kk: "Қорғаныс үлдірі жобасына арналған кузов панелі контурының авторлық сызбасы",
    },
    caption: {
      ru: "Авторская концептуальная схема · не фотография результата",
      kk: "Авторлық тұжырымдамалық сызба · нәтиже фотосы емес",
    },
  },
  careRoute: {
    src: "/images/portfolio/concept-care-route.svg",
    alt: {
      ru: "Авторская схема последовательности комплексного ухода за автомобилем",
      kk: "Автокөлікке кешенді күтім жасау реттілігінің авторлық сызбасы",
    },
    caption: {
      ru: "Авторская концептуальная схема · не журнал выполненных работ",
      kk: "Авторлық тұжырымдамалық сызба · орындалған жұмыстар журналы емес",
    },
  },
} satisfies Record<string, WorkImage>;

type WorkRecordData = Omit<WorkRecord, "slug" | "number">;

const workData = {
  "urban-surface": {
    category: "exterior",
    layout: "surface",
    mainImage: workVisuals.wheel.src,
    images: [workVisuals.wheel, workVisuals.polishing],
    relatedService: "exterior-detailing",
    relatedWorks: ["clear-reflection", "ceramic-contour"],
    content: {
      ru: {
        title: "Городские поверхности",
        shortDescription:
          "Концепция внешнего ухода, где кузов, стёкла и колёса рассматриваются как разные материалы.",
        introduction:
          "Демонстрационный проект о том, как рассказать об уходе за внешними поверхностями без истории вымышленного клиента.",
        description: [
          "Визуальная концепция собирает повседневные внешние зоны автомобиля в последовательный рассказ: осмотр, выбор подхода и уход за согласованными поверхностями.",
          "Фотографии на этой странице — иллюстративные материалы Unsplash. Они не показывают автомобиль, обслуженный Auto Studio, и не подтверждают результат услуги.",
        ],
        conceptTitle: "Одна форма — разные поверхности",
        conceptDescription:
          "Композиция выделяет колёса и кузов как самостоятельные зоны, которым может требоваться разный уход.",
        stagesTitle: "Возможная структура рассказа",
        stages: [
          { title: "Осмотр зон", description: "Разделить кузов, стекло и колёсные элементы по материалам." },
          { title: "Выбор подхода", description: "Показать, почему способ ухода зависит от состояния каждой поверхности." },
          { title: "План продолжения", description: "Обозначить, когда после очистки могут обсуждаться коррекция или защита." },
        ],
        seo: {
          title: "Городские поверхности — демонстрационный проект | Auto Studio",
          description: "Концепция страницы о внешнем уходе за автомобилем. Иллюстративные материалы не являются фотографиями работ Auto Studio.",
        },
      },
      kk: {
        title: "Қала ырғағындағы беттер",
        shortDescription:
          "Кузов, әйнек пен дөңгелектерді әртүрлі материал ретінде қарастыратын сыртқы күтім тұжырымдамасы.",
        introduction:
          "Бұл демонстрациялық жоба ойдан шығарылған клиент оқиғасынсыз сыртқы беттерге күтімді қалай таныстыруға болатынын көрсетеді.",
        description: [
          "Тұжырымдама көліктің күнделікті сыртқы бөліктерін бірізді баяндауға біріктіреді: қарап шығу, тәсілді таңдау және келісілген беттерге күтім жасау.",
          "Бұл беттегі фотолар — Unsplash-тағы иллюстрациялық материалдар. Олар Auto Studio қызмет көрсеткен көлікті көрсетпейді және қызмет нәтижесін растамайды.",
        ],
        conceptTitle: "Бір көлік — әртүрлі беттер",
        conceptDescription:
          "Композиция кузов пен дөңгелекті жеке аймақ ретінде көрсетеді: әрқайсысына бөлек күтім қажет болуы мүмкін.",
        stagesTitle: "Баяндаудың ықтимал құрылымы",
        stages: [
          { title: "Аймақтарды қарау", description: "Кузовты, әйнекті және дөңгелекті материалына қарай бөлу." },
          { title: "Тәсілді таңдау", description: "Күтім жолы әр беттің күйіне неге байланысты екенін көрсету." },
          { title: "Келесі жоспар", description: "Тазалаудан кейін түзету не қорғаныс туралы қашан ойлануға болатынын белгілеу." },
        ],
        seo: {
          title: "Қала ырғағындағы беттер — демонстрациялық жоба | Auto Studio",
          description: "Автокөліктің сыртқы күтімі туралы бет тұжырымдамасы. Иллюстрациялық материалдар Auto Studio жұмыстарының фотосы емес.",
        },
      },
    },
  },
  "quiet-cabin": {
    category: "interior",
    layout: "cabin",
    mainImage: workVisuals.interior.src,
    images: [workVisuals.interior, workVisuals.cabinZones],
    relatedService: "interior-detailing",
    relatedWorks: ["complete-routine", "urban-surface"],
    content: {
      ru: {
        title: "Тихая кабина",
        shortDescription:
          "Концепция страницы об интерьере: материалы, контактные зоны и спокойная последовательность ухода.",
        introduction:
          "Демонстрационная концепция строится вокруг салона и его разных материалов, а не вокруг выдуманной истории обслуживания.",
        description: [
          "В центре композиции — интерьер как пространство с тканью, пластиком, стеклом и часто используемыми поверхностями. Структура страницы помогает объяснить, почему их оценивают отдельно.",
          "Схема зон создана для этого сайта. Фотография салона взята с Unsplash; ни один из материалов не документирует реальный заказ Auto Studio.",
        ],
        conceptTitle: "Забота о деталях, которых касаются каждый день",
        conceptDescription:
          "Визуальный ритм связывает места контакта с материалом и возможным способом ухода, не обещая конкретного результата.",
        stagesTitle: "Сценарий демонстрационной страницы",
        stages: [
          { title: "Материалы", description: "Развести ткань, пластик и стекло по типам поверхностей." },
          { title: "Зоны контакта", description: "Выделить участки, которым может потребоваться отдельное внимание." },
          { title: "Подход к уходу", description: "Показать, что способ обработки выбирают после осмотра салона." },
        ],
        seo: {
          title: "Тихая кабина — демонстрационный проект | Auto Studio",
          description: "Концепция страницы об уходе за интерьером автомобиля. Фотографии приведены только как иллюстрации.",
        },
      },
      kk: {
        title: "Салонның тыныш кеңістігі",
        shortDescription:
          "Салонға арналған бет тұжырымдамасы: материалдар, жиі ұсталатын аймақтар және күтім реті.",
        introduction:
          "Демонстрациялық тұжырымдама ойдан шығарылған қызмет көрсету оқиғасына емес, салон мен ондағы әртүрлі материалдарға негізделген.",
        description: [
          "Негізгі назарда мата, пластик, әйнек және жиі қолданылатын беттерден тұратын салон кеңістігі бар. Бет құрылымы олардың күйін неге бөлек бағалау керегін түсіндіреді.",
          "Аймақтар сызбасы осы сайтқа арнап жасалған. Салон фотосы Unsplash-тен алынған; материалдардың ешқайсысы Auto Studio-ның нақты тапсырысын көрсетпейді.",
        ],
        conceptTitle: "Күнделікті жанасатын бөлшектерге күтім",
        conceptDescription:
          "Көрнекі құрылым жанасу аймақтарын материалмен және ықтимал күтім тәсілімен байланыстырады, бірақ нақты нәтижеге уәде бермейді.",
        stagesTitle: "Демонстрациялық беттің үлгісі",
        stages: [
          { title: "Материалдар", description: "Мата, пластик пен әйнекті бет түріне қарай ажырату." },
          { title: "Жанасу аймақтары", description: "Бөлек назар қажет етуі мүмкін бөліктерді белгілеу." },
          { title: "Күтім тәсілі", description: "Өңдеу жолы салонды қарап шыққаннан кейін таңдалатынын көрсету." },
        ],
        seo: {
          title: "Салонның тыныш кеңістігі — демонстрациялық жоба | Auto Studio",
          description: "Автокөлік интерьеріне күтім жасау бетінің тұжырымдамасы. Фотолар тек иллюстрация ретінде берілген.",
        },
      },
    },
  },
  "clear-reflection": {
    category: "restoration",
    layout: "reflection",
    mainImage: workVisuals.polishing.src,
    images: [workVisuals.polishing, workVisuals.finish],
    relatedService: "paint-correction",
    relatedWorks: ["ceramic-contour", "urban-surface"],
    content: {
      ru: {
        title: "Чистое отражение",
        shortDescription:
          "Концепция о том, как объяснить оценку лакокрасочного покрытия и возможные этапы коррекции.",
        introduction:
          "Демонстрационный проект посвящён визуальному языку страницы о коррекции покрытия, а не реальному результату полировки.",
        description: [
          "Макет показывает возможную последовательность: оценить покрытие, согласовать задачу и объяснить, какие варианты коррекции могут обсуждаться. Фотографии подобраны как иллюстрации к теме поверхности.",
          "Изображения Unsplash не относятся к Auto Studio и не являются материалом «до и после». Страница не утверждает, что на них показан итог какой-либо процедуры.",
        ],
        conceptTitle: "Сначала оценка — затем решение",
        conceptDescription:
          "Композиция раскрывает разницу между отражающей поверхностью и подтверждённым техническим результатом: последнее требует отдельной оценки автомобиля.",
        stagesTitle: "Возможная логика объяснения",
        stages: [
          { title: "Состояние покрытия", description: "Объяснить, почему дефекты и ограничения важно оценить до выбора процедуры." },
          { title: "Цель коррекции", description: "Сформулировать задачу владельца без обещания заранее заданного эффекта." },
          { title: "Согласование объёма", description: "Показать, что решение о возможных действиях принимают после осмотра." },
        ],
        seo: {
          title: "Чистое отражение — демонстрационный проект | Auto Studio",
          description: "Визуальная концепция страницы о коррекции лакокрасочного покрытия без вымышленных результатов работ.",
        },
      },
      kk: {
        title: "Айқын шағылыс",
        shortDescription:
          "Бояу қабатын бағалау мен оны түзетудің ықтимал кезеңдерін түсіндіретін бет тұжырымдамасы.",
        introduction:
          "Бұл демонстрациялық жоба нақты жылтырату нәтижесін емес, жабынды түзету туралы беттің көрнекі тілін таныстырады.",
        description: [
          "Бет үлгісі ықтимал реттілікті көрсетеді: жабынды бағалау, міндетті келісу және қандай түзету нұсқаларын қарастыруға болатынын түсіндіру. Фотолар бет тақырыбына арналған иллюстрация ретінде таңдалған.",
          "Unsplash суреттері Auto Studio-ға қатысы жоқ әрі «дейін және кейін» материалдары емес. Бетте қандай да бір рәсімнің нәтижесі көрсетілгені айтылмайды.",
        ],
        conceptTitle: "Алдымен бағалау, содан кейін шешім",
        conceptDescription:
          "Композиция шағылысатын бет пен расталған техникалық нәтиженің айырмасын ашады: соңғысын анықтау үшін көлікті бөлек бағалау қажет.",
        stagesTitle: "Түсіндірудің ықтимал реті",
        stages: [
          { title: "Жабынның күйі", description: "Процедураны таңдамас бұрын ақаулар мен шектеулерді неге бағалау керегін түсіндіру." },
          { title: "Түзету мақсаты", description: "Алдын ала әсерге уәде бермей, көлік иесінің міндетін нақтылау." },
          { title: "Көлемді келісу", description: "Ықтимал әрекеттер туралы шешім қарап шыққаннан кейін қабылданатынын көрсету." },
        ],
        seo: {
          title: "Айқын шағылыс — демонстрациялық жоба | Auto Studio",
          description: "Ойдан шығарылған нәтижелерсіз бояу қабатын түзету бетінің көрнекі тұжырымдамасы.",
        },
      },
    },
  },
  "ceramic-contour": {
    category: "protection",
    layout: "layers",
    mainImage: workVisuals.finish.src,
    images: [workVisuals.finish, workVisuals.coatingLayers],
    relatedService: "ceramic-coating",
    relatedWorks: ["film-edge", "clear-reflection"],
    content: {
      ru: {
        title: "Керамический контур",
        shortDescription:
          "Концепция о подготовке поверхности и различиях между защитным составом и обещанием результата.",
        introduction:
          "Демонстрационный проект объясняет направление керамической защиты без упоминания марок составов, сроков службы или неподтверждённых свойств.",
        description: [
          "Страница связывает три темы: состояние поверхности, подготовку перед нанесением и обсуждение дальнейшего ухода. Схема слоёв — авторская иллюстрация, а фотография капель воды взята с Unsplash.",
          "Капли на фотографии не доказывают наличие покрытия и не показывают результат работы Auto Studio. Фактические составы, условия и характеристики услуги не предоставлены.",
        ],
        conceptTitle: "Защита начинается с контекста поверхности",
        conceptDescription:
          "Визуальная схема разделяет подготовку, нанесение и последующий уход как темы для разговора, а не как подтверждённый регламент студии.",
        stagesTitle: "Как может быть построено объяснение",
        stages: [
          { title: "Осмотр", description: "Сначала определить исходное состояние и подготовку, которая может понадобиться." },
          { title: "Подбор варианта", description: "Обсудить применимость защитной обработки после осмотра." },
          { title: "Дальнейший уход", description: "Отдельно проговорить рекомендации, если они будут подтверждены исполнителем." },
        ],
        seo: {
          title: "Керамический контур — демонстрационный проект | Auto Studio",
          description: "Концепция страницы о керамической защите кузова без неподтверждённых характеристик и обещаний.",
        },
      },
      kk: {
        title: "Керамикалық контур",
        shortDescription:
          "Бетті дайындау мен қорғаныс құрамын нақты нәтиже уәдесінен ажырататын тұжырымдама.",
        introduction:
          "Бұл демонстрациялық жоба керамикалық қорғаныс бағытын брендтерді, қызмет ету мерзімін не расталмаған қасиеттерді атамай түсіндіреді.",
        description: [
          "Бет үш тақырыпты байланыстырады: беттің күйі, жағар алдындағы дайындық және кейінгі күтімді талқылау. Қабаттар сызбасы авторлық иллюстрация, ал су тамшыларының фотосы Unsplash-тен алынған.",
          "Фотодағы тамшылар жабын барын дәлелдемейді және Auto Studio жұмысының нәтижесін көрсетпейді. Қызметтің нақты құрамы, шарттары мен сипаттамалары берілмеген.",
        ],
        conceptTitle: "Қорғаныс беттің күйінен басталады",
        conceptDescription:
          "Көрнекі сызба дайындықты, жағуды және кейінгі күтімді студияның расталған тәртібі емес, талқылау тақырыптары ретінде бөледі.",
        stagesTitle: "Түсіндіруді қалай құруға болады",
        stages: [
          { title: "Қарап шығу", description: "Алдымен бастапқы күй мен қажет болуы мүмкін дайындықты анықтау." },
          { title: "Нұсқаны таңдау", description: "Қарап шыққаннан кейін қорғаныс өңдеуінің жарамдылығын талқылау." },
          { title: "Кейінгі күтім", description: "Орындаушы растаған жағдайда ғана күтім ұсынымдарын бөлек түсіндіру." },
        ],
        seo: {
          title: "Керамикалық контур — демонстрациялық жоба | Auto Studio",
          description: "Расталмаған сипаттамалар мен уәделерсіз кузовты керамикалық қорғау бетінің тұжырымдамасы.",
        },
      },
    },
  },
  "film-edge": {
    category: "protection",
    layout: "contour",
    mainImage: workVisuals.filmContour.src,
    images: [workVisuals.filmContour, workVisuals.wheel],
    relatedService: "paint-protection-film",
    relatedWorks: ["ceramic-contour", "urban-surface"],
    content: {
      ru: {
        title: "Линия защиты",
        shortDescription:
          "Веб-концепция об оклейке кузовных элементов: контур детали, границы материала и подготовка.",
        introduction:
          "Это демонстрационный проект о том, как показать тему защитной плёнки схемой, не изображая вымышленную установку на автомобиле клиента.",
        description: [
          "Авторская графика выделяет форму кузовной панели и условную линию материала. Вторая иллюстрация — фотография колеса из Unsplash; она не показывает монтаж плёнки и не является документированным результатом.",
          "Страница помогает объяснить, какие вопросы можно обсудить перед такой процедурой: подходящие зоны, состояние поверхности и границы работ. Конкретные решения требуют подтверждения специалиста.",
        ],
        conceptTitle: "Контур детали важнее громкого обещания",
        conceptDescription:
          "Схема направляет внимание на форму элемента и границу материала. Она не изображает шаблон, реальную оклейку или гарантию защиты.",
        stagesTitle: "Возможный сценарий страницы",
        stages: [
          { title: "Зоны интереса", description: "Обсудить, какие внешние элементы владелец хочет рассмотреть для защиты." },
          { title: "Осмотр поверхности", description: "Уточнить состояние деталей и возможность подготовки." },
          { title: "Согласование границ", description: "Обозначить, что материал и объём выбираются после консультации." },
        ],
        seo: {
          title: "Линия защиты — демонстрационный проект | Auto Studio",
          description: "Концепция страницы о защитной плёнке для кузова. Схемы и фото не показывают выполненную установку.",
        },
      },
      kk: {
        title: "Қорғаныс сызығы",
        shortDescription:
          "Кузов элементін үлдіру туралы веб-тұжырымдама: бөлшек контуры, материал шеті және дайындық.",
        introduction:
          "Бұл демонстрациялық жоба клиент көлігіне ойдан шығарылған үлдіруді көрсетпей, қорғаныс үлдірі тақырыбын сызбамен түсіндіреді.",
        description: [
          "Авторлық графика кузов панелінің пішіні мен материалдың шартты сызығын көрсетеді. Екінші иллюстрация — Unsplash-тегі дөңгелек фотосы; ол үлдір орнатуды көрсетпейді және құжатталған нәтиже емес.",
          "Бет рәсімге дейін талқылауға болатын сұрақтарды түсіндіреді: лайықты аймақтар, беттің күйі және жұмыстың шекарасы. Нақты шешімді маман растауы керек.",
        ],
        conceptTitle: "Даңғаза уәдеден гөрі бөлшек контуры маңызды",
        conceptDescription:
          "Сызба бөлшек пішіні мен материал жиегіне назар аударады. Онда қалып, нақты үлдіру немесе қорғаныс кепілдігі бейнеленбеген.",
        stagesTitle: "Беттің ықтимал құрылымы",
        stages: [
          { title: "Қызықтырған аймақтар", description: "Иесінің қорғаныс үшін қарастырғысы келетін сыртқы бөлшектерін талқылау." },
          { title: "Бетті қарау", description: "Бөлшектердің күйін және дайындық мүмкіндігін нақтылау." },
          { title: "Шекараны келісу", description: "Материал мен жұмыс көлемі кеңестен кейін таңдалатынын белгілеу." },
        ],
        seo: {
          title: "Қорғаныс сызығы — демонстрациялық жоба | Auto Studio",
          description: "Кузовқа арналған қорғаныс үлдірі бетінің тұжырымдамасы. Сызба мен фото орындалған жұмысты көрсетпейді.",
        },
      },
    },
  },
  "complete-routine": {
    category: "interior",
    layout: "route",
    mainImage: workVisuals.careRoute.src,
    images: [workVisuals.careRoute, workVisuals.interior],
    relatedService: "professional-car-care",
    relatedWorks: ["quiet-cabin", "urban-surface"],
    content: {
      ru: {
        title: "Маршрут комплексного ухода",
        shortDescription:
          "Концепция страницы, которая связывает разные задачи ухода в последовательность, выбранную после осмотра.",
        introduction:
          "Демонстрационный проект показывает структуру рассказа о комплексном уходе и не описывает фактически выполненную работу.",
        description: [
          "Авторская схема проводит через условные этапы: оценка, выбор направлений, согласование последовательности и обсуждение дальнейшего ухода. Это интерфейсная концепция, а не журнал заказ-наряда.",
          "Фотография интерьера из Unsplash добавлена как пример визуального материала. Она не связана со схемой как доказательство и не показывает автомобиль, обслуженный Auto Studio.",
        ],
        conceptTitle: "Сначала связать задачи, потом выбирать объём",
        conceptDescription:
          "Вместо обещания готового пакета проект объясняет, что комплекс может складываться из отдельных направлений после оценки автомобиля.",
        stagesTitle: "Четыре шага концепции",
        stages: [
          { title: "Оценить", description: "Собрать исходные задачи и состояние разных поверхностей." },
          { title: "Выбрать", description: "Определить, какие направления действительно относятся к запросу." },
          { title: "Упорядочить", description: "Согласовать последовательность возможных работ." },
        ],
        seo: {
          title: "Маршрут комплексного ухода — демонстрационный проект | Auto Studio",
          description: "Концепция страницы о сочетании разных направлений ухода без вымышленных пакетов и результатов.",
        },
      },
      kk: {
        title: "Кешенді күтім бағыты",
        shortDescription:
          "Қарап шыққаннан кейін таңдалатын күтім міндеттерін бірізділікке біріктіретін бет тұжырымдамасы.",
        introduction:
          "Бұл демонстрациялық жоба кешенді күтім туралы баяндау құрылымын көрсетеді және нақты орындалған жұмысты сипаттамайды.",
        description: [
          "Авторлық сызба шартты кезеңдерді көрсетеді: бағалау, бағыттарды таңдау, реттілікті келісу және кейінгі күтімді талқылау. Бұл — интерфейс тұжырымдамасы, тапсырыс журналы емес.",
          "Unsplash-тегі салон фотосы көрнекі материал үлгісі ретінде берілген. Ол сызбаның дәлелі емес және Auto Studio қызмет көрсеткен көлікті көрсетпейді.",
        ],
        conceptTitle: "Алдымен міндеттерді байланыстырып, содан кейін көлемді таңдау",
        conceptDescription:
          "Дайын пакетке уәде берудің орнына жоба кешен көлікті бағалағаннан кейін жеке бағыттардан құрылуы мүмкін екенін түсіндіреді.",
        stagesTitle: "Тұжырымдаманың үш кезеңі",
        stages: [
          { title: "Бағалау", description: "Бастапқы міндеттер мен әртүрлі беттердің күйін жинақтау." },
          { title: "Таңдау", description: "Сұранысқа шын мәнінде қатысы бар бағыттарды анықтау." },
          { title: "Реттеу", description: "Ықтимал жұмыстардың реттілігін келісу." },
        ],
        seo: {
          title: "Кешенді күтім бағыты — демонстрациялық жоба | Auto Studio",
          description: "Ойдан шығарылған пакет пен нәтиже қоспай, әртүрлі күтім бағыттарын біріктіру бетінің тұжырымдамасы.",
        },
      },
    },
  },
} satisfies Record<WorkSlug, WorkRecordData>;

export type LocalizedWork = Omit<WorkRecord, "content" | "mainImage" | "images"> & {
  mainImage: WorkImage;
  images: WorkImage[];
  gallery: WorkImage[];
  content: WorkLocaleContent;
};

export type WorkSummary = Pick<
  WorkRecord,
  "slug" | "number" | "category" | "layout"
> & {
  image: WorkImage;
  categoryLabel: string;
  title: string;
  shortDescription: string;
};

export const works = workSlugs.map((slug, index) => ({
  slug,
  number: String(index + 1).padStart(2, "0"),
  ...workData[slug],
})) satisfies readonly WorkRecord[];

function assertWorkDataIntegrity(): void {
  const mainImages = new Set<string>();

  for (const slug of workSlugs) {
    const work = workData[slug];
    if (work.images.length < 2 || work.images[0]?.src !== work.mainImage) {
      throw new Error("Work must start with its main image and include a gallery: " + slug);
    }

    const imageSources = new Set(work.images.map((image) => image.src));
    if (imageSources.size !== work.images.length) {
      throw new Error("A work gallery contains a repeated image: " + slug);
    }

    if (mainImages.has(work.mainImage)) {
      throw new Error("Each work must have its own main image: " + slug);
    }
    mainImages.add(work.mainImage);

    if (!getService(work.relatedService, "ru") || !getService(work.relatedService, "kk")) {
      throw new Error("Work references an unknown service: " + slug);
    }

    const related = new Set<WorkSlug>();
    for (const relatedSlug of work.relatedWorks) {
      if (
        relatedSlug === slug ||
        related.has(relatedSlug) ||
        !workSlugs.includes(relatedSlug)
      ) {
        throw new Error("Work contains an invalid related-project reference: " + slug);
      }
      related.add(relatedSlug);
    }
  }
}

assertWorkDataIntegrity();

function isWorkSlug(value: string): value is WorkSlug {
  return (workSlugs as readonly string[]).includes(value);
}

function localizeWork(work: WorkRecord, locale: Locale): LocalizedWork {
  const mainImage = work.images.find((image) => image.src === work.mainImage);
  if (!mainImage) {
    throw new Error("Work main image is missing: " + work.slug);
  }

  return {
    ...work,
    mainImage,
    images: [...work.images],
    gallery: work.images.filter((image) => image.src !== work.mainImage),
    content: work.content[locale],
  };
}

export function getWork(slug: string, locale: Locale): LocalizedWork | undefined {
  if (!isWorkSlug(slug)) return undefined;
  const work = works.find((entry) => entry.slug === slug);
  return work ? localizeWork(work, locale) : undefined;
}

export function getWorkSummary(slug: WorkSlug, locale: Locale): WorkSummary {
  const work = getWork(slug, locale);
  if (!work) {
    throw new Error("Work summary requested for an unknown project: " + slug);
  }

  return {
    slug: work.slug,
    number: work.number,
    category: work.category,
    layout: work.layout,
    image: work.mainImage,
    categoryLabel: workCategoryLabels[locale][work.category],
    title: work.content.title,
    shortDescription: work.content.shortDescription,
  };
}

export function getWorkSummaries(locale: Locale): WorkSummary[] {
  return workSlugs.map((slug) => getWorkSummary(slug, locale));
}

export const workCategoryLabels: Record<Locale, Record<WorkCategory, string>> = {
  ru: {
    exterior: "Внешний уход",
    interior: "Интерьер",
    restoration: "Восстановление",
    protection: "Защита",
  },
  kk: {
    exterior: "Сыртқы күтім",
    interior: "Салон",
    restoration: "Қалпына келтіру",
    protection: "Қорғаныс",
  },
};

export const workCatalogCopy = {
  ru: {
    metadata: {
      title: "Демонстрационные проекты детейлинга | Auto Studio",
      description:
        "Концепции страниц о внешнем уходе, интерьере, коррекции и защите автомобиля.",
    },
    eyebrow: "Портфолио · концептуальные проекты",
    title: "Шесть историй о точности, форме и уходе.",
    introduction:
      "Демонстрационные проекты показывают, как можно рассказывать о разных направлениях детейлинга. Они не описывают реальные заказы Auto Studio.",
    visualAlt: "Человек полирует автомобиль на иллюстративной фотографии Unsplash",
    visualCaption: "Иллюстративный материал · не фотография проекта Auto Studio",
    demoNotice:
      "Все карточки — демонстрационные проекты. Фотографии и авторские схемы не подтверждают выполненные работы.",
    demoBadge: "Демонстрационный проект",
    catalogTitle: "Выберите направление для просмотра.",
    serviceCatalogAction: "Каталог услуг",
    filterLabel: "Фильтровать проекты по категории",
    allCategory: "Все работы",
    resultCount: "Показано проектов: {count}",
    emptyTitle: "В этой категории пока нет проектов",
    emptyMessage: "Выберите другую категорию или покажите все проекты.",
    resetFilter: "Показать все проекты",
    detailAction: "Смотреть проект",
    indexLabel: "Проект",
    ctaEyebrow: "Следующий шаг",
    ctaTitle: "Посмотрите, как устроен каталог услуг.",
    ctaDescription:
      "Подробности о возможных направлениях ухода собраны на отдельных страницах услуг.",
    ctaLink: "Открыть услуги",
  },
  kk: {
    metadata: {
      title: "Детейлингтің демонстрациялық жобалары | Auto Studio",
      description:
        "Сыртқы күтім, салон, түзету және автокөлікті қорғау беттерінің тұжырымдамалары.",
    },
    eyebrow: "Портфолио · тұжырымдамалық жобалар",
    title: "Дәлдік, пішін және күтім туралы алты жоба.",
    introduction:
      "Демонстрациялық жобалар детейлинг бағыттарын сайтта қалай таныстыруға болатынын көрсетеді. Олар Auto Studio-ның нақты тапсырыстарын сипаттамайды.",
    visualAlt: "Unsplash иллюстрациялық фотосында адам автокөлікті жылтыратып жатыр",
    visualCaption: "Иллюстрациялық материал · Auto Studio жобасының фотосы емес",
    demoNotice:
      "Барлық карточка — демонстрациялық жоба. Фотолар мен авторлық сызбалар орындалған жұмысты растамайды.",
    demoBadge: "Демонстрациялық жоба",
    catalogTitle: "Көру үшін бағытты таңдаңыз.",
    serviceCatalogAction: "Қызметтер каталогы",
    filterLabel: "Жобаларды санат бойынша сүзу",
    allCategory: "Барлық жұмыс",
    resultCount: "Көрсетілген жоба саны: {count}",
    emptyTitle: "Бұл санатта әзірге жоба жоқ",
    emptyMessage: "Басқа санатты таңдаңыз немесе барлық жобаны көрсетіңіз.",
    resetFilter: "Барлық жобаны көрсету",
    detailAction: "Жобаны қарау",
    indexLabel: "Жоба",
    ctaEyebrow: "Келесі қадам",
    ctaTitle: "Қызметтер каталогының құрылымын қараңыз.",
    ctaDescription:
      "Күтім бағыттары туралы толығырақ ақпарат жеке қызмет беттерінде берілген.",
    ctaLink: "Қызметтерді ашу",
  },
} as const;

export const workDetailCopy = {
  ru: {
    breadcrumbs: "Навигационная цепочка",
    home: "Главная",
    works: "Работы",
    demoBadge: "Демонстрационный проект",
    demoNotice:
      "Концепция для сайта. Фотографии Unsplash и авторские схемы не показывают работы Auto Studio.",
    conceptEyebrow: "Идея страницы",
    galleryTitle: "Визуальные материалы",
    galleryHeading: "Фрагменты визуальной концепции",
    galleryDescription:
      "Иллюстративные фотографии и авторские схемы помогают раскрыть тему, но не являются отчётом о выполненном проекте.",
    stagesEyebrow: "Концептуальный план",
    stagesNotice:
      "Это демонстрационная структура страницы, а не подтверждённый журнал работ или регламент студии.",
    serviceTitle: "Связанное направление",
    serviceDescription:
      "Откройте страницу услуги, чтобы узнать о возможных задачах и ограничениях её демонстрационного описания.",
    serviceAction: "О направлении",
    relatedTitle: "Другие концепции",
    relatedHeading: "Продолжить просмотр проектов",
    relatedAction: "Открыть проект",
    backToWorks: "Все проекты",
    ctaEyebrow: "Каталог услуг",
    ctaTitle: "От концепции — к описанию направления.",
    ctaDescription:
      "Страницы услуг также носят демонстрационный характер и не содержат неподтверждённых коммерческих условий.",
    ctaLink: "Посмотреть услуги",
    contactLink: "Открыть контакты",
  },
  kk: {
    breadcrumbs: "Навигациялық жол",
    home: "Басты бет",
    works: "Жұмыстар",
    demoBadge: "Демонстрациялық жоба",
    demoNotice:
      "Бұл — сайт тұжырымдамасы. Unsplash фотолары мен авторлық сызбалар Auto Studio жұмыстарын көрсетпейді.",
    conceptEyebrow: "Бет идеясы",
    galleryTitle: "Көрнекі материалдар",
    galleryHeading: "Көрнекі тұжырымдама бөліктері",
    galleryDescription:
      "Иллюстрациялық фотолар мен авторлық сызбалар тақырыпты ашады, бірақ орындалған жоба есебі емес.",
    stagesEyebrow: "Тұжырымдамалық жоспар",
    stagesNotice:
      "Бұл — беттің демонстрациялық құрылымы; расталған жұмыс журналы немесе студия ережесі емес.",
    serviceTitle: "Байланысты бағыт",
    serviceDescription:
      "Ықтимал міндеттер мен қызмет сипаттамасының шектеулері туралы толығырақ білу үшін қызмет бетін ашыңыз.",
    serviceAction: "Бағыт туралы",
    relatedTitle: "Басқа тұжырымдамалар",
    relatedHeading: "Жобаларды қарауды жалғастыру",
    relatedAction: "Жобаны ашу",
    backToWorks: "Барлық жоба",
    ctaEyebrow: "Қызметтер каталогы",
    ctaTitle: "Тұжырымдамадан бағыт сипаттамасына өтіңіз.",
    ctaDescription:
      "Қызмет беттері де демонстрациялық сипатта және расталмаған коммерциялық шарттарды қамтымайды.",
    ctaLink: "Қызметтерді қарау",
    contactLink: "Байланыс бетін ашу",
  },
} as const;

export function getWorkFilterOptions(locale: Locale) {
  return [
    { category: "all" as const, label: workCatalogCopy[locale].allCategory },
    ...workCategories.map((category) => ({
      category,
      label: workCategoryLabels[locale][category],
    })),
  ];
}
