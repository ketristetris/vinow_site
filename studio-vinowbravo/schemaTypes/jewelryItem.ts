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
      title: 'Наименование изделия (RU)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEn',
      title: 'Наименование изделия (EN)',
      type: 'string',
      description: 'Если оставить пустым, в английской версии покажется русское название',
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
      description: 'Обязательное поле для блока «Дополнительные характеристики». Если значения нет — укажите «—» или «0».',
      validation: (Rule) => Rule.required().error('Укажите вес изделия (или «—» / «0», если нет значения)'),
    }),
    defineField({
      name: 'size',
      title: 'Размер (например: 17,5)',
      type: 'string',
      description: 'Обязательное поле для блока «Дополнительные характеристики». Если размера нет — укажите «—» или «0».',
      validation: (Rule) => Rule.required().error('Укажите размер (или «—» / «0», если нет значения)'),
    }),
    defineField({
      name: 'gemstoneSpecs',
      title: 'Характеристики камней (таблица на странице товара)',
      type: 'array',
      description:
        'Обязательно заполните для каждого камня: вес в каратах, количество, огранка, цвет, чистота. Если параметра нет — укажите «—» или «0».',
      validation: (Rule) =>
        Rule.required().min(1).error('Добавьте хотя бы одну запись в «Характеристики камней»'),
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
              validation: (Rule) => Rule.required().error('Укажите название камня'),
            }),
            defineField({
              name: 'caratWeight',
              title: 'Вес, карат (например: 2,00)',
              type: 'string',
              description: 'Если нет значения — укажите «—» или «0»',
              validation: (Rule) => Rule.required().error('Укажите вес в каратах (или «—» / «0»)'),
            }),
            defineField({
              name: 'quantity',
              title: 'Количество (например: 2)',
              type: 'string',
              description: 'Если нет значения — укажите «—» или «0»',
              validation: (Rule) => Rule.required().error('Укажите количество камней (или «—» / «0»)'),
            }),
            defineField({
              name: 'cut',
              title: 'Огранка (например: Круг-57)',
              type: 'string',
              description: 'Если нет значения — укажите «—» или «0»',
              validation: (Rule) => Rule.required().error('Укажите огранку (или «—» / «0»)'),
            }),
            defineField({
              name: 'color',
              title: 'Цвет (например: 3)',
              type: 'string',
              description: 'Если нет значения — укажите «—» или «0»',
              validation: (Rule) => Rule.required().error('Укажите цвет (или «—» / «0»)'),
            }),
            defineField({
              name: 'clarity',
              title: 'Чистота (например: 5)',
              type: 'string',
              description: 'Если нет значения — укажите «—» или «0»',
              validation: (Rule) => Rule.required().error('Укажите чистоту (или «—» / «0»)'),
            }),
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
      name: 'description',
      title: 'Описание изделия (RU)',
      type: 'text',
      rows: 4,
      description: 'Отображается под фотографией украшения на странице товара',
      validation: (Rule) => Rule.required().error('Укажите описание изделия'),
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Описание изделия (EN)',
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
        'Введите артикул подходящего украшения и нажмите Enter (например: AR314-WGBD-WD, BABL555-WD). Если поле пустое — блок «Дополните образ» скрыт.',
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
