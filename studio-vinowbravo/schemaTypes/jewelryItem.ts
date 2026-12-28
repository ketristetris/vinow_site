import {defineArrayMember, defineField, defineType} from 'sanity'
import {
  createFilterMultiInput,
  createFilterSelectInput,
  createQuickPickStringInput,
} from '../components/CatalogFilterInputs'

const BrandSelectInput = createFilterSelectInput(
  'brands',
  'Добавьте бренды в разделе «Настройки фильтров каталога», чтобы выбирать их из списка.',
)
const CollectionSelectInput = createFilterSelectInput(
  'collections',
  'Добавьте коллекции в разделе «Настройки фильтров каталога», чтобы выбирать их из списка.',
)
const CategorySelectInput = createFilterSelectInput(
  'categories',
  'Добавьте категории в разделе «Настройки фильтров каталога», чтобы выбирать их из списка.',
)
const AssaySelectInput = createFilterSelectInput(
  'assays',
  'Добавьте пробы в разделе «Настройки фильтров каталога», чтобы выбирать их из списка.',
)
const StoneFiltersMultiInput = createFilterMultiInput(
  'stones',
  'Добавьте камни в разделе «Настройки фильтров каталога», чтобы отмечать их галочками.',
)
const MetalFiltersMultiInput = createFilterMultiInput(
  'metals',
  'Добавьте металлы в разделе «Настройки фильтров каталога», чтобы отмечать их галочками.',
)
const StoneLabelRuInput = createQuickPickStringInput('stones', 'ru')
const StoneLabelEnInput = createQuickPickStringInput('stones', 'en')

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
      description: 'Варианты подтягиваются из «Настройки фильтров каталога → Список брендов»',
      initialValue: 'ROBERTO BRAVO',
      components: {input: BrandSelectInput},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'collection',
      title: 'Коллекция',
      type: 'string',
      description: 'Варианты подтягиваются из «Настройки фильтров каталога → Список коллекций»',
      initialValue: 'Salsa',
      components: {input: CollectionSelectInput},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Категория (для фильтра)',
      type: 'string',
      description: 'Варианты подтягиваются из «Настройки фильтров каталога → Список категорий»',
      initialValue: 'rings',
      components: {input: CategorySelectInput},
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
      name: 'stoneFilters',
      title: 'Вставки / Камни (выбор из настроек фильтров)',
      type: 'array',
      of: [{type: 'string'}],
      description:
        'Отметьте нужные камни — новые варианты можно добавить в «Настройки фильтров каталога → Список камней и вставок»',
      components: {input: StoneFiltersMultiInput},
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'stone',
      title: 'Вставки — подпись на карточке (RU)',
      type: 'string',
      description:
        'Можно нажать на подсказку ниже или дописать вручную (например: «Голубые и белые бриллианты»)',
      components: {input: StoneLabelRuInput},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stoneEn',
      title: 'Вставки — подпись на карточке (EN)',
      type: 'string',
      description: 'Необязательно: например «Blue & White Diamonds»',
      components: {input: StoneLabelEnInput},
    }),
    defineField({
      name: 'metalFilters',
      title: 'Металл (выбор из настроек фильтров)',
      type: 'array',
      of: [{type: 'string'}],
      description:
        'Отметьте нужный металл — новые варианты добавляются в «Настройки фильтров каталога → Список металлов»',
      components: {input: MetalFiltersMultiInput},
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'metal',
      title: 'Металл — подпись в карточке (RU)',
      type: 'string',
      initialValue: 'Белое золото 585°',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'metalEn',
      title: 'Металл — подпись в карточке (EN)',
      type: 'string',
      initialValue: '14k White Gold',
    }),
    defineField({
      name: 'assay',
      title: 'Проба',
      type: 'string',
      description: 'Варианты подтягиваются из «Настройки фильтров каталога → Список проб»',
      initialValue: 'gold-585',
      components: {input: AssaySelectInput},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'weight',
      title: 'Вес изделия (например: 3 г)',
      type: 'string',
    }),
    defineField({
      name: 'size',
      title: 'Размер (например: 17,5)',
      type: 'string',
    }),
    defineField({
      name: 'gemstoneSpecs',
      title: 'Характеристики камней (таблица на странице товара)',
      type: 'array',
      description: 'Добавьте один или несколько камней: вес в каратах, количество, огранка, цвет, чистота',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'gemstoneSpec',
          title: 'Камень',
          fields: [
            defineField({
              name: 'stoneName',
              title: 'Название камня (например: Бриллиант, Голубой бриллиант)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({name: 'caratWeight', title: 'Вес, карат (например: 2,00)', type: 'string'}),
            defineField({name: 'quantity', title: 'Количество (например: 2)', type: 'string'}),
            defineField({name: 'cut', title: 'Огранка (например: Круг-57)', type: 'string'}),
            defineField({name: 'color', title: 'Цвет (например: 3)', type: 'string'}),
            defineField({name: 'clarity', title: 'Чистота (например: 5)', type: 'string'}),
          ],
          preview: {
            select: {title: 'stoneName', carat: 'caratWeight', qty: 'quantity'},
            prepare({title, carat, qty}) {
              return {
                title: title || 'Камень',
                subtitle: [carat ? `${carat} ct` : '', qty ? `${qty} шт.` : '']
                  .filter(Boolean)
                  .join(' · '),
              }
            },
          },
        }),
      ],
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
      name: 'extraSpecs',
      title: 'Дополнительные характеристики (произвольные строки)',
      type: 'array',
      description:
        'Необязательно: добавьте любые дополнительные строки в таблицу «Дополнительные характеристики» (например: Покрытие — Чёрный родий, Замок — Английский, Длина — 45 см).',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'extraSpec',
          title: 'Характеристика',
          fields: [
            defineField({
              name: 'label',
              title: 'Параметр (RU, например: Покрытие)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Значение (RU, например: Чёрный родий)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'labelEn',
              title: 'Параметр (EN, необязательно)',
              type: 'string',
            }),
            defineField({
              name: 'valueEn',
              title: 'Значение (EN, необязательно)',
              type: 'string',
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Описание изделия (RU)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Описание изделия (EN)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'collectionDescription',
      title: 'Индивидуальное описание коллекции (RU, необязательно)',
      type: 'text',
      rows: 4,
      description:
        'Обычно описание коллекции задаётся один раз в «Настройки фильтров каталога → Список коллекций». Заполняйте здесь только если для этого украшения нужен отдельный текст.',
    }),
    defineField({
      name: 'collectionDescriptionEn',
      title: 'Описание коллекции (EN, необязательно)',
      type: 'text',
      rows: 4,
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
      title: 'Фото на модели (показывается при наведении и в карусели)',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'gallery',
      title: 'Дополнительные фото для карусели',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'video',
      title: 'Видео украшения (MP4 / WebM)',
      type: 'file',
      description: 'Необязательно: если загрузить видео, оно появится в карусели на странице товара',
      options: {
        accept: 'video/mp4,video/webm,video/quicktime',
      },
    }),
    defineField({
      name: 'relatedArticles',
      title: 'Дополните образ — артикулы подходящих изделий',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description:
        'Введите артикул подходящего украшения и нажмите Enter (можно добавить сколько угодно, например: AR314-WGBD-WD, BABL555-WD). Они сразу появятся в блоке «Дополните образ».',
    }),
    defineField({
      name: 'relatedItems',
      title: 'Дополните образ — выбор из списка карточек (альтернатива)',
      type: 'array',
      description:
        'Если удобнее выбирать мышкой из каталога. Если оба поля пустые — блок «Дополните образ» на странице товара скрывается (случайные изделия не показываются).',
      of: [{type: 'reference', to: [{type: 'jewelryItem'}]}],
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
