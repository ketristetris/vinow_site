export type JewelryCategory = string;
export type AvailabilityStatus = 'in-stock' | 'preorder';
export type JewelryBrand = string;
export type JewelryStone = string;
export type JewelryCollection = string;

export type StoneFilterId = string;
export type MetalFilterId = string;
export type AssayFilterId = string;

export interface GemstoneSpec {
  stoneName: string;
  caratWeight?: string;
  quantity?: string;
  cut?: string;
  color?: string;
  clarity?: string;
}

export interface ExtraSpec {
  label: string;
  value: string;
  labelEn?: string;
  valueEn?: string;
}

export interface JewelryItem {
  id: string;
  article: string;
  brand: JewelryBrand;
  name: string;
  nameEn: string;
  category: string;
  categoryLabel: string;
  categoryLabelEn: string;
  availability: AvailabilityStatus;
  stone: JewelryStone;
  stoneEn?: string;
  stoneFilters: StoneFilterId[];
  collection: JewelryCollection;
  metal: string;
  metalEn: string;
  metalFilters: MetalFilterId[];
  assay: AssayFilterId;
  weight?: string;
  size?: string;
  finish: string;
  finishEn: string;
  extraSpecs?: ExtraSpec[];
  description: string;
  descriptionEn: string;
  collectionDescription?: string;
  collectionDescriptionEn?: string;
  gemstoneSpecs?: GemstoneSpec[];
  image: string;
  modelImage?: string;
  gallery?: string[];
  video?: string;
  relatedIds?: string[];
  relatedArticles?: string[];
}

export const BRANDS: JewelryBrand[] = ['ROBERTO BRAVO', 'VINOW'];

export const FILTER_COLLECTIONS: { id: JewelryCollection; label: string }[] = [
  { id: 'Salsa', label: 'Salsa' },
  { id: 'Naviblue', label: 'Naviblue' },
];

export const CATEGORIES: { id: string; label: string }[] = [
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
    nameEn: 'Salsa Earrings with Blue & White Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги',
    categoryLabelEn: 'Earrings',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Подвижная закрепка «танцующих» бриллиантов · английский замок',
    finishEn: 'Dancing diamond mobile setting · hinged lock',
    description:
      'Фирменные серьги коллекции Salsa из белого золота с дорожками белых бриллиантов и тремя подвижными голубыми бриллиантами в центре.',
    descriptionEn:
      'Signature Salsa white gold earrings featuring twin rows of white diamonds framing three luminous dancing blue diamonds.',
    image: './products/rb/akp2012-wgbdwd.jpg',
    modelImage: './products/rb/akp2012-wgbdwd-model.jpg',
  },
  {
    id: 'ar314-wgbdwd',
    article: 'AR314-WGBD-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с голубыми и белыми бриллиантами',
    nameEn: 'Salsa Ring with Blue & White Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Архитектурный двойной обод · подвижные голубые бриллианты',
    finishEn: 'Architectural double band · dancing blue diamonds',
    description:
      'Скульптурное кольцо Salsa, в котором голубые бриллианты парят между двумя сияющими линиями белых бриллиантов, откликаясь светом на каждое движение руки.',
    descriptionEn:
      'Sculptural Salsa ring suspending dancing blue diamonds between two luminous bands of white diamond pavé that shimmer with every gesture.',
    image: './products/rb/ar314-wgbdwd.jpg',
    modelImage: './products/rb/ar314-wgbdwd-model.jpg',
  },
  {
    id: 'akp2012',
    article: 'AKP2012',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги Salsa с голубыми бриллиантами',
    nameEn: 'Salsa Earrings with Blue Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги',
    categoryLabelEn: 'Earrings',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Полная инкрустация голубыми бриллиантами · английский замок',
    finishEn: 'Full blue diamond setting · hinged lock',
    description:
      'Выразительные серьги Salsa в насыщенном океаническом сиянии — и обрамление, и центральные подвижные камни выполнены из голубых бриллиантов.',
    descriptionEn:
      'Expressive Salsa earrings radiating deep ocean-blue brilliance, set exclusively with blue diamonds along the rails and mobile center stones.',
    image: './products/rb/akp2012.jpg',
    modelImage: './products/rb/akp2012-model.jpg',
  },
  {
    id: 'ar314-blue',
    article: 'AR314-1',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с голубыми бриллиантами',
    nameEn: 'Salsa Ring with Blue Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий в закрепке · подвижные голубые бриллианты',
    finishEn: 'Black rhodium accent setting · dancing blue diamonds',
    description:
      'Глубокий оттенок голубых бриллиантов, подчёркнутый тонким контуром тёмного родия, создаёт эффект живого блеска в культовом силуэте Salsa.',
    descriptionEn:
      'Rich blue diamonds accented by fine black rhodium detailing bring dramatic fire to the iconic open-work Salsa silhouette.',
    image: './products/rb/ar314-blue.jpg',
    modelImage: './products/rb/ar314-blue-model.jpg',
  },
  {
    id: 'akp2000',
    article: 'AKP2000',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги Salsa с белыми бриллиантами',
    nameEn: 'Salsa Earrings with White Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги',
    categoryLabelEn: 'Earrings',
    availability: 'in-stock',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Подвижная закрепка · чистый бриллиантовый блеск',
    finishEn: 'Dancing diamond setting · pure monochrome brilliance',
    description:
      'Классическое исполнение серёг Salsa в безупречной монохромной палитре белого золота и сияющих подвижных белых бриллиантов.',
    descriptionEn:
      'Timeless Salsa earrings crafted in pure white gold and illuminated by radiant mobile white diamonds.',
    image: './products/rb/akp2000.jpg',
    modelImage: './products/rb/akp2000-model.jpg',
  },
  {
    id: 'ar314-wd',
    article: 'AR314-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо Salsa с белыми бриллиантами',
    nameEn: 'Salsa Ring with White Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Двойная дорожка паве · танцующие центральные бриллианты',
    finishEn: 'Double pavé rails · suspended center diamonds',
    description:
      'Кристальная чистота белых бриллиантов в архитектурной оправе Salsa — универсальное украшение вне времени для дневных и вечерних выходов.',
    descriptionEn:
      'Crystalline white diamonds poised within the architectural Salsa frame — an enduring piece for day and evening wear.',
    image: './products/rb/ar314-wd.jpg',
    modelImage: './products/rb/ar314-wd-model.jpg',
  },
  {
    id: 'babl555-wd',
    article: 'BABL555-WD',
    brand: 'ROBERTO BRAVO',
    name: 'Жёсткий браслет Salsa с белыми бриллиантами',
    nameEn: 'Salsa Hinged Bangle with White Diamonds',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    categoryLabelEn: 'Bangle',
    availability: 'preorder',
    stone: 'Белые бриллианты',
    stoneFilters: ['diamond'],
    collection: 'Salsa',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Жёсткий бэнгл · двойной контур с подвижными бриллиантами',
    finishEn: 'Hinged white gold bangle · dancing diamond row',
    description:
      'Роскошный жёсткий браслет из белого золота с непрерывной линией белых бриллиантов — флагманское дополнение к кольцу и серьгам Salsa.',
    descriptionEn:
      'A refined hinged bangle in white gold tracing the wrist with a continuous line of dancing white diamonds.',
    image: './products/rb/babl555-wd.jpg',
    modelImage: './products/rb/babl555-wd-model.jpg',
  },

  /* ===== NAVIBLUE COLLECTION ===== */
  {
    id: 'ae241l-bd-w',
    article: 'AE241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Пусеты «Бабочка» L с голубыми бриллиантами',
    nameEn: 'Naviblue Butterfly L Stud Earrings with Blue Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    categoryLabelEn: 'Stud Earrings',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · надёжный винтовой замок',
    finishEn: 'Blue diamond pavé · secure screw-back posts',
    description:
      'Изящные пусеты-бабочки коллекции Naviblue крупного формата с плотной инкрустацией голубыми бриллиантами и контрастной тёмной окантовкой крыльев.',
    descriptionEn:
      'Statement Naviblue butterfly studs densely set with ocean-blue diamonds and framed by a sleek dark-rhodium wing contour.',
    image: './products/rb/ae241l-bd-w.jpg',
    modelImage: './products/rb/ae241l-bd-w-model.jpg',
  },
  {
    id: 'ar241l-bd-w',
    article: 'AR241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо «Бабочка» L с голубыми бриллиантами',
    nameEn: 'Naviblue Butterfly L Ring with Blue Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · асимметричная посадка',
    finishEn: 'Blue diamond pavé · sculptural asymmetric poise',
    description:
      'Объёмная бабочка Naviblue с раскрытыми крыльями из голубых бриллиантов деликатно охватывает палец, превращаясь в главный акцент образа.',
    descriptionEn:
      'A sculptural Naviblue butterfly with open wings of blue diamond pavé resting gracefully along the finger as a luminous centerpiece.',
    image: './products/rb/ar241l-bd-w.jpg',
    modelImage: './products/rb/ar241l-bd-w-model.jpg',
  },
  {
    id: 'ab241l-bd-w',
    article: 'AB241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Браслет «Бабочка» L с голубыми бриллиантами',
    nameEn: 'Naviblue Butterfly L Bracelet with Blue Diamonds',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    categoryLabelEn: 'Bracelet',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · невесомая цепь',
    finishEn: 'Blue diamond pavé · featherlight white gold chain',
    description:
      'Тонкий браслет из белого золота с центральной бабочкой, инкрустированной голубыми бриллиантами — безупречная пара к колье и кольцу Naviblue.',
    descriptionEn:
      'Delicate white gold chain bracelet centered with a blue diamond butterfly motif — an effortless companion to the Naviblue suite.',
    image: './products/rb/ab241l-bd-w.jpg',
  },
  {
    id: 'e17099w',
    article: 'E17099W',
    brand: 'ROBERTO BRAVO',
    name: 'Серьги с переплетением из голубых и белых бриллиантов',
    nameEn: 'Criss-Cross Earrings with Blue & White Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги',
    categoryLabelEn: 'Earrings',
    availability: 'in-stock',
    stone: 'Голубые и белые бриллианты',
    stoneFilters: ['diamond', 'blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Огранка «багет» и «круг» · английский замок',
    finishEn: 'Baguette & round brilliant cuts · hinged lock',
    description:
      'Графичное X-образное переплетение лент коллекции Naviblue с голубыми бриллиантами багетной огранки и обрамлением из круглых белых бриллиантов.',
    descriptionEn:
      'Graphic Naviblue criss-cross ribbons uniting channel-set baguette blue diamonds with a crisp halo of round white diamonds.',
    image: './products/rb/e17099w.jpg',
    modelImage: './products/rb/e17099w-model.jpg',
  },
  {
    id: 'ars375-bd-w',
    article: 'ARS375-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо со звездой и голубыми бриллиантами',
    nameEn: 'Naviblue Star Charm Ring with Blue Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое и жёлтое золото 585°',
    metalEn: '14k White & Yellow Gold',
    metalFilters: ['white-gold', 'yellow-gold'],
    assay: 'gold-585',
    finish: 'Паве из глубоких голубых бриллиантов · подвижная подвеска-звезда',
    finishEn: 'Deep blue diamond pavé · mobile star charm',
    description:
      'Оригинальное кольцо Naviblue с округлым диском из насыщенных голубых бриллиантов и деликатной подвижной звездой на контрастном звене из тёплого золота.',
    descriptionEn:
      'Distinctive Naviblue ring pairing a pavé disc of deep blue diamonds with a delicate swinging star charm on a warm gold link.',
    image: './products/rb/ars375-bd-w.jpg',
  },
  {
    id: 'an241-bd-w',
    article: 'AN241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Колье «Бабочка» с голубыми бриллиантами',
    nameEn: 'Naviblue Petite Butterfly Necklace with Blue Diamonds',
    category: 'necklaces',
    categoryLabel: 'Колье',
    categoryLabelEn: 'Necklace',
    availability: 'preorder',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · регулируемая длина цепи',
    finishEn: 'Black rhodium setting · adjustable chain length',
    description:
      'Деликатное колье Naviblue с миниатюрным кулоном-бабочкой, инкрустированным голубыми бриллиантами в графичной оправе из белого золота.',
    descriptionEn:
      'Delicate Naviblue white gold necklace featuring a miniature butterfly pendant paved with deep blue diamonds.',
    image: './products/rb/an241-bd-w.jpg',
  },
  {
    id: 'ae241-bd-w',
    article: 'AE241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Пусеты «Бабочка» с голубыми бриллиантами',
    nameEn: 'Naviblue Petite Butterfly Studs with Blue Diamonds',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    categoryLabelEn: 'Stud Earrings',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · глубокий оттенок голубых бриллиантов',
    finishEn: 'Black rhodium finish · deep blue diamonds',
    description:
      'Камерные пусеты-бабочки Naviblue в благородном тёмном обрамлении с россыпью глубоких сине-голубых бриллиантов для утончённого повседневного акцента.',
    descriptionEn:
      'Intimate Naviblue butterfly studs in dark rhodium-plated white gold scattered with deep blue diamonds for understated everyday elegance.',
    image: './products/rb/ae241-bd-w.jpg',
  },
  {
    id: 'an241l-bd-w',
    article: 'AN241L-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Колье «Бабочка» L с голубыми бриллиантами',
    nameEn: 'Naviblue Butterfly L Necklace with Blue Diamonds',
    category: 'necklaces',
    categoryLabel: 'Колье',
    categoryLabelEn: 'Necklace',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Паве из голубых бриллиантов · чёрный родий · тонкая цепь',
    finishEn: 'Blue diamond pavé · black rhodium outline · fine chain',
    description:
      'Знаковая бабочка коллекции Naviblue, усыпанная бирюзово-голубыми бриллиантами в графичной оправе на изящной цепочке из белого золота.',
    descriptionEn:
      'The signature Naviblue butterfly pavé-set with turquoise-blue diamonds in a graphic dark-rhodium frame on a delicate white gold chain.',
    image: './products/rb/an241l-bd-w.jpg',
  },
  {
    id: 'ar241-bd-w',
    article: 'AR241-BD-W',
    brand: 'ROBERTO BRAVO',
    name: 'Кольцо «Бабочка» с голубыми бриллиантами',
    nameEn: 'Naviblue Petite Butterfly Ring with Blue Diamonds',
    category: 'rings',
    categoryLabel: 'Кольцо',
    categoryLabelEn: 'Ring',
    availability: 'in-stock',
    stone: 'Голубые бриллианты',
    stoneFilters: ['blue-diamond'],
    collection: 'Naviblue',
    metal: 'Белое золото 585°',
    metalEn: '14k White Gold',
    metalFilters: ['white-gold'],
    assay: 'gold-585',
    finish: 'Чёрный родий · тонкая шинка из белого золота',
    finishEn: 'Black rhodium setting · sleek white gold band',
    description:
      'Миниатюрная бабочка Naviblue с глубокими голубыми бриллиантами на лаконичной шинке из белого золота — легко носится соло или в сочетании с другими кольцами.',
    descriptionEn:
      'Petite Naviblue butterfly set with midnight-blue diamonds on a refined white gold band — effortless solo or stacked.',
    image: './products/rb/ar241-bd-w.jpg',
  },
];

export const BOUTIQUE_INFO = {
  brandName: 'ROBERTO BRAVO',
  salonName: 'Официальный ювелирный салон ROBERTO BRAVO',
  salonNameEn: 'Official ROBERTO BRAVO Jewelry Boutique',
  slogan: 'Уникальные ювелирные украшения ручной работы',
  sloganEn: 'Unique Handcrafted Fine Jewelry',
  established: 'ESTD 2024',
  phoneDisplay: '+7 926 233 04 52',
  phoneHref: 'tel:+79262330452',
  email: 'kapitoliy@robertobravo.com',
  emailHref: 'mailto:kapitoliy@robertobravo.com',
  telegramHref: 'https://t.me/robertobravokapitoli',
  maxHref: 'https://max.ru/id503001555822_biz',
  city: 'Москва',
  cityEn: 'Moscow',
  addressShort: 'просп. Вернадского, 6 · ТЦ «Капитолий», 1 этаж',
  addressShortEn: '6 Vernadskogo Ave · Kapitoliy Mall, Floor 1',
  addressFull: 'г. Москва, проспект Вернадского, 6',
  addressFullEn: '6 Vernadskogo Ave, Moscow',
  complex: 'ТЦ «КАПИТОЛИЙ», 1 этаж',
  complexEn: 'Kapitoliy Mall, Floor 1',
  metroPrimary: 'м. Университет · 5–7 мин пешком',
  metroPrimaryEn: 'Universitet Metro · 5–7 min walk',
  metroSecondary: 'Сокольническая линия · просп. Вернадского',
  metroSecondaryEn: 'Sokolnicheskaya Line · Vernadskogo Ave',
  hours: 'Ежедневно, 10:00 — 22:00',
  hoursEn: 'Daily, 10:00 AM — 10:00 PM',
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
