import {defineField, defineType} from 'sanity'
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
