import {defineArrayMember, defineField, defineType} from 'sanity'

function createFilterOptionMember(options: {withColor?: boolean; withDescription?: boolean} = {}) {
  const {withColor = false, withDescription = false} = options
  return defineArrayMember({
    type: 'object',
    fields: [
      defineField({
        name: 'value',
        title: 'Код / Значение (как в карточке товара)',
        type: 'string',
        description: 'Например: blue-diamond, emerald, Изумруд, rings, Salsa',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'labelRu',
        title: 'Название на сайте (RU)',
        type: 'string',
        description: 'Как пользователь увидит этот пункт в фильтре на русском',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'labelEn',
        title: 'Название на сайте (EN)',
        type: 'string',
        description: 'Название на английском (если оставить пустым — покажется RU)',
      }),
      ...(withColor
        ? [
            defineField({
              name: 'swatchColor',
              title: 'Цвет кружочка-образца (HEX, необязательно)',
              type: 'string',
              description:
                'Например: #1E7B53 для изумруда, #9E1B32 для рубина, #1E4D8C для сапфира',
            }),
          ]
        : []),
      ...(withDescription
        ? [
            defineField({
              name: 'descriptionRu',
              title: 'Описание коллекции (RU)',
              type: 'text',
              rows: 5,
              description:
                'Текст, который автоматически показывается в блоке «Описание коллекции» на странице каждого украшения из этой коллекции (разделяйте абзацы пустой строкой).',
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Описание коллекции (EN, необязательно)',
              type: 'text',
              rows: 5,
              description: 'Описание коллекции для английской версии сайта.',
            }),
          ]
        : []),
    ],
    preview: {
      select: {
        title: 'labelRu',
        subtitle: 'value',
      },
    },
  })
}

export const catalogFilters = defineType({
  name: 'catalogFilters',
  title: 'Настройки фильтров каталога',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Название конфигурации',
      type: 'string',
      initialValue: 'Фильтры каталога VINOW BRAVO',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'showBrand',
      title: 'Показывать фильтр «Бренд»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showCollection',
      title: 'Показывать фильтр «Коллекции»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showCategory',
      title: 'Показывать фильтр «Категория»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showStone',
      title: 'Показывать фильтр «Камень / Вставки»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showMetal',
      title: 'Показывать фильтр «Металл»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showAssay',
      title: 'Показывать фильтр «Проба»',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'brands',
      title: 'Список брендов',
      type: 'array',
      description: 'Если список пуст — используются стандартные бренды и значения из товаров',
      of: [createFilterOptionMember()],
    }),
    defineField({
      name: 'collections',
      title: 'Список коллекций (и их описания)',
      type: 'array',
      description:
        'Добавляйте любые коллекции (например: Salsa, Naviblue, White Dreams) и заполняйте внутри каждой «Описание коллекции» — оно автоматически появится в карточках всех украшений этой коллекции.',
      of: [createFilterOptionMember({withDescription: true})],
    }),
    defineField({
      name: 'categories',
      title: 'Список категорий',
      type: 'array',
      description: 'Стандартные коды: rings, earrings, necklaces, bracelets — или добавьте свои (brooches, pendants и т.д.)',
      of: [createFilterOptionMember()],
    }),
    defineField({
      name: 'stones',
      title: 'Список камней и вставок',
      type: 'array',
      description: 'Добавляйте любые вставки: изумруд, сапфир, рубин, жемчуг, эмаль, топаз и др.',
      of: [createFilterOptionMember({withColor: true})],
    }),
    defineField({
      name: 'metals',
      title: 'Список металлов',
      type: 'array',
      description: 'Например: Белое золото, Розовое золото, Жёлтое золото, Платина, Серебро',
      of: [createFilterOptionMember({withColor: true})],
    }),
    defineField({
      name: 'assays',
      title: 'Список проб',
      type: 'array',
      description: 'Например: Золото 585, Золото 750, Платина 950, Серебро 925',
      of: [createFilterOptionMember()],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
