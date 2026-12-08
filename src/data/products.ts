export type JewelryCategory = 'all' | 'necklaces' | 'earrings' | 'bracelets' | 'chains';

export interface JewelryItem {
  id: string;
  article: string;
  name: string;
  category: Exclude<JewelryCategory, 'all'>;
  categoryLabel: string;
  metal: string;
  finish: string;
  description: string;
  image: string;
  featuredInHero?: boolean;
  heroCaption?: string;
}

export const CATEGORIES: { id: JewelryCategory; label: string }[] = [
  { id: 'all', label: 'Все изделия' },
  { id: 'necklaces', label: 'Колье и подвески' },
  { id: 'earrings', label: 'Серьги' },
  { id: 'bracelets', label: 'Браслеты' },
  { id: 'chains', label: 'Цепи' },
];

export const JEWELRY_ITEMS: JewelryItem[] = [
  {
    id: 'necklace-butterfly',
    article: '2045194123',
    name: 'Колье с бабочкой',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · зеркальная полировка',
    description:
      'Знаковый силуэт бабочки VINOW на тончайшей серебряной цепи. Невесомый акцент, который деликатно подчёркивает линию ключиц.',
    image: './products/2045194123.png',
    featuredInHero: true,
    heroCaption: 'Знаковый символ дома VINOW',
  },
  {
    id: 'earrings-butterflies-wave',
    article: '2045194117',
    name: 'Серьги-протяжки «Бабочки»',
    category: 'earrings',
    categoryLabel: 'Серьги-протяжки',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · скульптурная волна',
    description:
      'Плавная серебряная линия и пара миниатюрных бабочек создают ощущение лёгкого полёта при каждом движении.',
    image: './products/2045194117.png',
    featuredInHero: true,
    heroCaption: 'Плавность линий и невесомое движение',
  },
  {
    id: 'pendant-butterfly',
    article: '2045194127',
    name: 'Подвеска «Бабочка»',
    category: 'necklaces',
    categoryLabel: 'Подвеска',
    metal: 'Серебро 925° пробы',
    finish: 'Сочетание матовой и глянцевой фактур',
    description:
      'Геометрический круг и изящная бабочка с деликатным сатинированием крыла — гармоничное украшение для цепи любого плетения.',
    image: './products/2045194127.png',
    featuredInHero: true,
    heroCaption: 'Игра сатина и зеркального серебра',
  },
  {
    id: 'necklace-star-moon',
    article: '2045194125',
    name: 'Колье «Звезда и месяц»',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · ручная полировка',
    description:
      'Тонкая цепь с миниатюрными подвесками звёзд и полумесяца. Поэтичное украшение для многослойных и сольных образов.',
    image: './products/2045194125.png',
    featuredInHero: true,
    heroCaption: 'Небесная геометрия для вечерних и дневных образов',
  },
  {
    id: 'necklace-heart',
    article: '2045194128',
    name: 'Колье с сердцем',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · зеркальный блеск',
    description:
      'Лаконичный кулон в форме сердца с мягким сиянием полированного серебра. Идеально сочетается в двухслойной посадке.',
    image: './products/2045194128.png',
  },
  {
    id: 'earrings-studs-butterfly',
    article: '2045194129',
    name: 'Серьги-пусеты «Бабочки»',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    metal: 'Серебро 925° пробы',
    finish: 'Деликатное сатинирование · надёжный замок',
    description:
      'Миниатюрные пусеты в форме фирменной бабочки. Созданы для повседневного комфорта и сдержанной элегантности.',
    image: './products/2045194129.png',
  },
  {
    id: 'earrings-studs-butterfly-ring',
    article: '2045194130',
    name: 'Серьги-пусеты «Бабочки на кольце»',
    category: 'earrings',
    categoryLabel: 'Серьги-пусеты',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · архитектурная форма',
    description:
      'Утончённое серебряное кольцо, дополненное силуэтом бабочки — безупречный парный акцент к подвеске «Бабочка».',
    image: './products/2045194130.png',
  },
  {
    id: 'bracelet-butterflies',
    article: '2045194126',
    name: 'Браслет с бабочками',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · изящная цепь',
    description:
      'Тонкий браслет с ритмично расположенными бабочками, мягко повторяющий контур запястья.',
    image: './products/2045194126.png',
  },
  {
    id: 'necklace-flowers',
    article: '2045194124',
    name: 'Колье с цветами',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · асимметричный акцент',
    description:
      'Три соединённых цветочных силуэта в деликатной асимметрии. Нежное украшение с характером современной классики.',
    image: './products/2045194124.png',
  },
  {
    id: 'bracelet-flowers',
    article: '2045194122',
    name: 'Браслет с цветами',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · зеркальная поверхность',
    description:
      'Центральная композиция из трёх гладких цветочных звеньев на тонкой цепи. Гармоничная пара к колье с цветами.',
    image: './products/2045194122.png',
  },
  {
    id: 'earrings-butterfly-contour',
    article: '2045194120',
    name: 'Серьги-протяжки «Бабочка»',
    category: 'earrings',
    categoryLabel: 'Серьги-протяжки',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · воздушный контур',
    description:
      'Длинные нити серебряной цепи с ажурным контуром бабочки — визуально вытягивают силуэт и добавляют лёгкости.',
    image: './products/2045194120.png',
  },
  {
    id: 'necklace-cross',
    article: '2045194116',
    name: 'Колье с крестом',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · чистая геометрия',
    description:
      'Строгий вытянутый крест минималистичных пропорций на деликатной цепи. Сдержанная классика вне времени.',
    image: './products/2045194116.png',
  },
  {
    id: 'earrings-cross',
    article: '2045194115',
    name: 'Серьги-протяжки с крестом',
    category: 'earrings',
    categoryLabel: 'Серьги-протяжки',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · графичный силуэт',
    description:
      'Удлинённые серьги-протяжки со строгим тонким крестом. Архитектурная точность и чистота линий.',
    image: './products/2045194115.png',
  },
  {
    id: 'earrings-star',
    article: '2045194118',
    name: 'Серьги-протяжки «Звезда»',
    category: 'earrings',
    categoryLabel: 'Серьги-протяжки',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · деликатное сияние',
    description:
      'Изящная серебряная нить с миниатюрной звездой, мягко ловящей свет при повороте головы.',
    image: './products/2045194118.png',
  },
  {
    id: 'earrings-moon',
    article: '2045194119',
    name: 'Серьги-протяжки «Месяц»',
    category: 'earrings',
    categoryLabel: 'Серьги-протяжки',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · ручная полировка',
    description:
      'Утончённые серьги-протяжки с подвеской-полумесяцем — романтичный штрих в минималистичной эстетике VINOW.',
    image: './products/2045194119.png',
  },
  {
    id: 'bracelet-stars',
    article: '2045194121',
    name: 'Браслет со звёздами',
    category: 'bracelets',
    categoryLabel: 'Браслет',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · сквозная графика',
    description:
      'Миниатюрные звёзды с геометрическим просветом по центру, соединённые невесомой серебряной цепью.',
    image: './products/2045194121.png',
  },
  {
    id: 'necklace-stars',
    article: '2045194112',
    name: 'Колье со звёздами',
    category: 'necklaces',
    categoryLabel: 'Колье',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · невесомая посадка',
    description:
      'Пять сияющих звёзд с деликатным просветом, рассыпанных по линии шеи. Образует гармоничный сет с браслетом со звёздами.',
    image: './products/2045194112.png',
  },
  {
    id: 'chain-anchor',
    article: '2045194113',
    name: 'Цепь «Якорная»',
    category: 'chains',
    categoryLabel: 'Базовая цепь',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · алмазная грань',
    description:
      'Классическое якорное плетение с тонкой огранкой звеньев. Безупречная основа для подвесок или самостоятельное украшение.',
    image: './products/2045194113.png',
  },
  {
    id: 'chain-snake',
    article: '2045194114',
    name: 'Цепь «Снейк»',
    category: 'chains',
    categoryLabel: 'Базовая цепь',
    metal: 'Серебро 925° пробы',
    finish: 'Родирование · шёлковый блеск',
    description:
      'Гладкая гибкая цепь плетения снейк с эффектом жидкого серебра. Идеально ложится по контуру шеи.',
    image: './products/2045194114.png',
  },
];

export const BOUTIQUE_INFO = {
  brandName: 'VINOW JEWELRY',
  slogan: 'Фокус на Вас и Вашу красоту',
  established: 'ESTD 2024',
  phoneDisplay: '+7 969 966 81 10',
  phoneHref: 'tel:+79699668110',
  whatsappHref: 'https://wa.me/79699668110',
  telegramHref: 'https://t.me/+79699668110',
  city: 'Москва',
  addressShort: 'ул. Мосфильмовская, 88 к. 2, стр. 4',
  addressFull: 'г. Москва, ул. Мосфильмовская, д. 88, к. 2, стр. 4',
  complex: 'ЖК «Мосфильмовский»',
  metroPrimary: 'м. Раменки · 9 мин пешком',
  metroSecondary: 'м. Ломоносовский проспект · 15 мин',
  hours: 'Ежедневно, 10:00 — 21:00',
  coordinates: {
    lat: 55.704093,
    lon: 37.493165,
  },
  yandexMapsRouteUrl: 'https://yandex.ru/maps/?rtext=~55.704093%2C37.493165&rtt=auto',
  yandexMapsOpenUrl: 'https://yandex.ru/maps/?ll=37.493165%2C55.704093&z=16&pt=37.493165%2C55.704093%2Cpm2brm',
  twoGisUrl: 'https://2gis.ru/moscow/search/%D0%9C%D0%BE%D1%81%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%2088%20%D0%BA2%20%D1%814',
};
