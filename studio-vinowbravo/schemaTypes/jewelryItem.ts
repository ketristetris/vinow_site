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
      initialValue: 'ROBERTO BRAVO',
      options: {
        list: [
          {title: 'ROBERTO BRAVO', value: 'ROBERTO BRAVO'},
          {title: 'VINOW', value: 'VINOW'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'collection',
      title: 'Коллекция',
      type: 'string',
      initialValue: 'Salsa',
      options: {
        list: [
          {title: 'Salsa', value: 'Salsa'},
          {title: 'Naviblue', value: 'Naviblue'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Категория (фильтр)',
      type: 'string',
      options: {
        list: [
          {title: 'Кольца', value: 'rings'},
          {title: 'Серьги', value: 'earrings'},
          {title: 'Колье', value: 'necklaces'},
          {title: 'Браслеты', value: 'bracelets'},
        ],
      },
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Тип изделия (RU)',
      type: 'string',
      description: 'Например: Кольцо, Серьги, Серьги-пусеты, Колье, Браслет',
    }),
    defineField({
      name: 'categoryLabelEn',
      title: 'Тип изделия (EN)',
      type: 'string',
      description: 'Например: Ring, Earrings, Stud Earrings, Necklace, Bracelet',
    }),
    defineField({
      name: 'stone',
      title: 'Вставки (подпись на карточке)',
      type: 'string',
      options: {
        list: [
          {title: 'Голубые бриллианты', value: 'Голубые бриллианты'},
          {title: 'Голубые и белые бриллианты', value: 'Голубые и белые бриллианты'},
          {title: 'Белые бриллианты', value: 'Белые бриллианты'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stoneFilters',
      title: 'Фильтры камней',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Бриллиант', value: 'diamond'},
          {title: 'Голубой бриллиант', value: 'blue-diamond'},
          {title: 'Без вставок', value: 'none'},
        ],
      },
      validation: (Rule) => Rule.required().min(1),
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
      title: 'Фильтры металла',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Белое золото', value: 'white-gold'},
          {title: 'Розовое золото', value: 'rose-gold'},
          {title: 'Жёлтое золото', value: 'yellow-gold'},
          {title: 'Серебро', value: 'silver'},
        ],
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'assay',
      title: 'Проба',
      type: 'string',
      initialValue: 'gold-585',
      options: {
        list: [
          {title: 'Золото 585', value: 'gold-585'},
          {title: 'Золото 750', value: 'gold-750'},
          {title: 'Серебро 925', value: 'silver-925'},
        ],
      },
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
