import {defineField, defineType} from 'sanity'

export const jewelryItem = defineType({
  name: 'jewelryItem',
  title: 'Украшение',
  type: 'document',
  fields: [
    defineField({
      name: 'orderRank',
      title: 'Порядок в каталоге',
      type: 'number',
      description: 'Чем меньше число, тем выше карточка в каталоге (например: 1, 2, 3...)',
      initialValue: 100,
    }),
    defineField({
      name: 'article',
      title: 'Артикул',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'ID / Слаг',
      type: 'slug',
      options: {source: 'article', maxLength: 64},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Бренд',
      type: 'string',
      description: 'Например: ROBERTO BRAVO, VINOW — можно ввести любой новый бренд',
      initialValue: 'ROBERTO BRAVO',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'collection',
      title: 'Коллекция',
      type: 'string',
      description: 'Например: Salsa, Naviblue — можно ввести любую новую коллекцию',
      initialValue: 'Salsa',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Категория (код для фильтра)',
      type: 'string',
      description:
        'Стандартные коды: rings (Кольца), earrings (Серьги), necklaces (Колье), bracelets (Браслеты) — или любое своё название категории',
      initialValue: 'rings',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'availability',
      title: 'Наличие',
      type: 'string',
      initialValue: 'in-stock',
      options: {
        list: [
          {title: 'В наличии', value: 'in-stock'},
          {title: 'На заказ', value: 'preorder'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Название (RU)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEn',
      title: 'Название (EN)',
      type: 'string',
      description: 'Если оставить пустым, в английской версии покажется русское название',
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Тип изделия (RU)',
      type: 'string',
      description: 'Например: Кольцо, Серьги, Серьги-пусеты, Колье, Браслет, Брошь',
    }),
    defineField({
      name: 'categoryLabelEn',
      title: 'Тип изделия (EN)',
      type: 'string',
      description: 'Например: Ring, Earrings, Stud Earrings, Necklace, Bracelet, Brooch',
    }),
    defineField({
      name: 'stone',
      title: 'Вставки (подпись на карточке, RU)',
      type: 'string',
      description:
        'Свободный ввод: например «Голубые бриллианты», «Изумруд и белые бриллианты», «Сапфир», «Жемчуг», «Без вставок»',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stoneEn',
      title: 'Вставки (подпись на карточке, EN)',
      type: 'string',
      description:
        'Необязательно: например «Blue Diamonds», «Emerald & White Diamonds», «Sapphire»',
    }),
    defineField({
      name: 'stoneFilters',
      title: 'Камни для фильтра на сайте (теги)',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description:
        'Введите камень и нажмите Enter — он сразу появится в фильтре «Камень» (можно вписать любые: Изумруд, Сапфир, Рубин, Жемчуг, diamond, blue-diamond, none). Если оставить пустым, фильтр подтянет текст из поля «Вставки».',
    }),
    defineField({
      name: 'metal',
      title: 'Металл (RU)',
      type: 'string',
      initialValue: 'Белое золото 585°',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'metalEn',
      title: 'Металл (EN)',
      type: 'string',
      initialValue: '14k White Gold',
    }),
    defineField({
      name: 'metalFilters',
      title: 'Металлы для фильтра на сайте (теги)',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description:
        'Введите значение и нажмите Enter (например: white-gold, rose-gold, yellow-gold, silver или свой вариант вроде Платина).',
    }),
    defineField({
      name: 'assay',
      title: 'Проба (код или текст для фильтра)',
      type: 'string',
      description: 'Стандартные: gold-585, gold-750, silver-925 — или свой вариант (например: Платина 950)',
      initialValue: 'gold-585',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'finish',
      title: 'Детали и закрепка (RU)',
      type: 'string',
    }),
    defineField({
      name: 'finishEn',
      title: 'Детали и закрепка (EN)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Описание (RU)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Описание (EN)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Основное фото (студия на белом фоне)',
      type: 'image',
      options: {hotspot: true},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'modelImage',
      title: 'Фото на модели (показывается при наведении)',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'video',
      title: 'Видео украшения (MP4 / WebM)',
      type: 'file',
      description: 'Необязательно: если загрузить видео, в карточке украшения появится вкладка «Видео»',
      options: {
        accept: 'video/mp4,video/webm,video/quicktime',
      },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'article',
      media: 'image',
    },
  },
})
