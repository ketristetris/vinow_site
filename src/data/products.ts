export type JewelryCategory = 'all' | 'rings' | 'earrings' | 'necklaces' | 'bracelets';
export type AvailabilityStatus = 'in-stock' | 'preorder';
export type JewelryBrand = 'ROBERTO BRAVO' | 'VINOW';
export type JewelryStone =
  | 'Голубые бриллианты'
  | 'Белые бриллианты'
  | 'Голубые и белые бриллианты';
export type JewelryCollection = 'Salsa' | 'Naviblue';

export type StoneFilterId = 'diamond' | 'blue-diamond' | 'none';
export type MetalFilterId = 'white-gold' | 'rose-gold' | 'yellow-gold' | 'silver';
export type AssayFilterId = 'gold-585' | 'gold-750' | 'silver-925';

export interface JewelryItem {
  id: string;
  article: string;
  brand: JewelryBrand;
  name: string;
  category: Exclude<JewelryCategory, 'all'>;
  categoryLabel: string;
  availability: AvailabilityStatus;
  stone: JewelryStone;
  stoneFilters: StoneFilterId[];
  collection: JewelryCollection;
  metal: string;
  metalFilters: MetalFilterId[];
  assay: AssayFilterId;
  finish: string;
  description: string;
  image: string;
  modelImage?: string;
}

export const BRANDS: JewelryBrand[] = ['ROBERTO BRAVO', 'VINOW'];

export const FILTER_COLLECTIONS: { id: JewelryCollection; label: string }[] = [
  { id: 'Salsa', label: 'Salsa' },
  { id: 'Naviblue', label: 'Naviblue' },
];

export const CATEGORIES: { id: Exclude<JewelryCategory, 'all'>; label: string }[] = [
  { id: 'rings', label: 'Кольца' },
  { id: 'earrings', label: 'Серьги' },
  { id: 'necklaces', label: 'Колье' },
  { id: 'bracelets', label: 'Браслеты' },
];

export const STONE_FILTERS: { id: StoneFilterId; label: string }[] = [
  { id: 'diamond', label: 'Бриллиант' },
  { id: 'blue-diamond', label: 'Голубой бриллиант' },
  { id: 'none', label: 'Без вставок' },
];

export const METAL_FILTERS: { id: MetalFilterId; label: string }[] = [
  { id: 'white-gold', label: 'Белое золото' },
  { id: 'rose-gold', label: 'Розовое золото' },
  { id: 'yellow-gold', label: 'Жёлтое золото' },
  { id: 'silver', label: 'Серебро' },
];

export const ASSAY_FILTERS: { id: AssayFilterId; label: string }[] = [
  { id: 'gold-585', label: 'Золото 585' },
  { id: 'gold-750', label: 'Золото 750' },
  { id: 'silver-925', label: 'Серебро 925' },
];

export const JEWELRY_ITEMS: JewelryItem[] = [
  /* ===== SALSA COLLECTION ===== */
  {
    id: 'akp2012-wgbdwd',
    article: 'AKP2012-WGBDWD',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги Salsa с голубыми и белыми бриллиантами',
    category: 'earrings',
    categoryLabel: 'Серьги',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Подвижная закрепка «танцующих» бриллиантов · английский замок',
    description:
      'Фирменные серьги коллекции Salsa из белого золота с дорожками белых бриллиантов и тремя подвижными голубыми бриллиантами в центре.',
    image: './products/rb/akp2012-wgbdwd.jpg',
    modelImage: './products/rb/akp2012-wgbdwd-model.jpg',
  },
  {
    id: 'ar314-wgbdwd',
    article: 'AR314-WGBD-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с голубыми и белыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Архитектурный двойной обод · подвижные голубые бриллианты',
    description:
      'Скульптурное кольцо Salsa, в котором голубые бриллианты парят между двумя сияющими линиями белых бриллиантов, откликаясь светом на каждое движение руки.',
    image: './products/rb/ar314-wgbdwd.jpg',
    modelImage: './products/rb/ar314-wgbdwd-model.jpg',
  },
  {
    id: 'akp2012',
    article: 'AKP2012',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги Salsa с голубыми бриллиантами',
    category: 'earrings',
    categoryLabel: 'Серьги',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Полная инкрустация голубыми бриллиантами · английский замок',
    description:
      'Выразительные серьги Salsa в насыщенном океаническом сиянии — и обрамление, и центральные подвижные камни выполнены из голубых бриллиантов.',
    image: './products/rb/akp2012.jpg',
    modelImage: './products/rb/akp2012-model.jpg',
  },
  {
    id: 'ar314-blue',
    article: 'AR314-1',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с голубыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий в закрепке · подвижные голубые бриллианты',
    description:
      'Глубокий оттенок голубых бриллиантов, подчёркнутый тонким контуром тёмного родия, создаёт эффект живого блеска в культовом силуэте Salsa.',
    image: './products/rb/ar314-blue.jpg',
    modelImage: './products/rb/ar314-blue-model.jpg',
  },
  {
    id: 'akp2000',
    article: 'AKP2000',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги Salsa с белыми бриллиантами',
    category: 'earrings',
    categoryLabel: 'Серьги',
    availability: 'in-stock',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Подвижная закрепка · чистый бриллиантовый блеск',
    description:
      'Классическое исполнение серёг Salsa в безупречной монохромной палитре белого золота и сияющих подвижных белых бриллиантов.',
    image: './products/rb/akp2000.jpg',
    modelImage: './products/rb/akp2000-model.jpg',
  },
  {
    id: 'ar314-wd',
    article: 'AR314-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с белыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Двойная дорожка паве · танцующие центральные бриллианты',
    description:
      'Кристальная чистота белых бриллиантов в архитектурной оправе Salsa — универсальное украшение вне времени для дневных и вечерних выходов.',
    image: './products/rb/ar314-wd.jpg',
    modelImage: './products/rb/ar314-wd-model.jpg',
  },
  {
    id: 'babl555-wd',
    article: 'BABL555-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Жёсткий браслет Salsa с белыми бриллиантами',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    availability: 'preorder',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Жёсткий бэнгл · двойной контур с подвижными бриллиантами',
    description:
      'Роскошный жёсткий браслет из белого золота с непрерывной линией белых бриллиантов — флагманское дополнение к кольцу и серьгам Salsa.',
    image: './products/rb/babl555-wd.jpg',
    modelImage: './products/rb/babl555-wd-model.jpg',
  },

  /* ===== NAVIBLUE COLLECTION ===== */
  {
    id: 'ae241l-bd-w',
    article: 'AE241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Пусеты «Бабочка» L с голубыми бриллиантами',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · надёжный винтовой замок',
    description:
      'Изящные пусеты-бабочки коллекции Naviblue крупного формата с плотной инкрустацией голубыми бриллиантами и контрастной тёмной окантовкой крыльев.',
    image: './products/rb/ae241l-bd-w.jpg',
    modelImage: './products/rb/ae241l-bd-w-model.jpg',
  },
  {
    id: 'ar241l-bd-w',
    article: 'AR241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо «Бабочка» L с голубыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · асимметричная посадка',
    description:
      'Объёмная бабочка Naviblue с раскрытыми крыльями из голубых бриллиантов деликатно охватывает палец, превращаясь в главный акцент образа.',
    image: './products/rb/ar241l-bd-w.jpg',
    modelImage: './products/rb/ar241l-bd-w-model.jpg',
  },
  {
    id: 'ab241l-bd-w',
    article: 'AB241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Браслет «Бабочка» L с голубыми бриллиантами',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · невесомая цепь',
    description:
      'Тонкий браслет из белого золота с центральной бабочкой, инкрустированной голубыми бриллиантами — безупречная пара к колье и кольцу Naviblue.',
    image: './products/rb/ab241l-bd-w.jpg',
  },
  {
    id: 'e17099w',
    article: 'E17099W',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги с переплетением из голубых и белых бриллиантов',
    category: 'earrings',
    categoryLabel: 'Серьги',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Огранка «багет» и «круг» · английский замок',
    description:
      'Графичное X-образное переплетение лент коллекции Naviblue с голубыми бриллиантами багетной огранки и обрамлением из круглых белых бриллиантов.',
    image: './products/rb/e17099w.jpg',
    modelImage: './products/rb/e17099w-model.jpg',
  },
  {
    id: 'ars375-bd-w',
    article: 'ARS375-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо со звездой и голубыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое и жёлтое золото 585°',
    metalFilters: ['white-gold', 'yellow-gold'],
    assay: 'gold-585',
    finish: 'Паве из глубоких голубых бриллиантов · подвижная подвеска-звезда',
    description:
      'Оригинальное кольцо Naviblue с округлым диском из насыщенных голубых бриллиантов и деликатной подвижной звездой на контрастном звене из тёплого золота.',
    image: './products/rb/ars375-bd-w.jpg',
  },
  {
    id: 'an241-bd-w',
    article: 'AN241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Колье «Бабочка» с голубыми бриллиантами',
    category: 'necklaces',
    categoryLabel: 'Колье',
    availability: 'preorder',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · регулируемая длина цепи',
    description:
      'Деликатное колье Naviblue с миниатюрным кулоном-бабочкой, инкрустированным голубыми бриллиантами в графичной оправе из белого золота.',
    image: './products/rb/an241-bd-w.jpg',
  },
  {
    id: 'ae241-bd-w',
    article: 'AE241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Пусеты «Бабочка» с голубыми бриллиантами',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · глубокий оттенок голубых бриллиантов',
    description:
      'Камерные пусеты-бабочки Naviblue в благородном тёмном обрамлении с россыпью глубоких сине-голубых бриллиантов для утончённого повседневного акцента.',
    image: './products/rb/ae241-bd-w.jpg',
  },
  {
    id: 'an241l-bd-w',
    article: 'AN241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Колье «Бабочка» L с голубыми бриллиантами',
    category: 'necklaces',
    categoryLabel: 'Колье',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · чёрный родий · тонкая цепь',
    description:
      'Знаковая бабочка коллекции Naviblue, усыпанная бирюзово-голубыми бриллиантами в графичной оправе на изящной цепочке из белого золота.',
    image: './products/rb/an241l-bd-w.jpg',
  },
  {
    id: 'ar241-bd-w',
    article: 'AR241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо «Бабочка» с голубыми бриллиантами',
    category: 'rings',
    categoryLabel: 'Кольцо',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · тонкая шинка из белого золота',
    description:
      'Миниатюрная бабочка Naviblue с глубокими голубыми бриллиантами на лаконичной шинке из белого золота — легко носится соло или в сочетании с другими кольцами.',
    image: './products/rb/ar241-bd-w.jpg',
  },
];

export const BOUTIQUE_INFO = {
  brandName: 'ROBERTO BRAVO',
  salonName: 'Ювелирный салон ROBERTO BRAVO',
  slogan: 'Уникальные ювелирные украшения ручной работы',
  established: 'ESTD 2024',
  phoneDisplay: '+7 926 233 04 52',
  phoneHref: 'tel:+79262330452',
  email: 'kapitoliy@robertobravo.com',
  emailHref: 'mailto:kapitoliy@robertobravo.com',
  telegramHref: 'https://t.me/robertobravokapitoli',
  maxHref: 'https://max.ru/id503001555822_biz',
  city: 'Москва',
  addressShort: 'просп. Вернадского, 6 · ТЦ «Капитолий», 1 этаж',
  addressFull: 'г. Москва, проспект Вернадского, 6',
  complex: 'ТЦ «КАПИТОЛИЙ», 1 этаж',
  metroPrimary: 'м. Университет · 5–7 мин пешком',
  metroSecondary: 'Сокольническая линия · просп. Вернадского',
  hours: 'Ежедневно, 10:00 — 22:00',
  coordinates: {
    lat: 55.691963,
    lon: 37.527965,
  },
  yandexOrgId: '1034318671',
  yandexWidgetUrl: 'https://yandex.ru/map-widget/v1/?z=16&ol=biz&oid=1034318671',
  yandexMapsRouteUrl: 'https://yandex.ru/maps/?rtext=~55.691963%2C37.527965&rtt=auto',
  yandexMapsOpenUrl:
    'https://yandex.ru/maps/org/roberto_bravo/1034318671?si=5bgwwghrbk71f3y39v7c7uy6ng',
};
