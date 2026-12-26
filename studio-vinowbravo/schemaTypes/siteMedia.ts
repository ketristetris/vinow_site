import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteMedia = defineType({
  name: 'siteMedia',
  title: 'Видео на сайте (баннер и каталог)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Название набора',
      type: 'string',
      initialValue: 'Основные видео VINOW BRAVO',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroVideo',
      title: 'Главный баннер — видео (основная тема Espresso)',
      type: 'file',
      description: 'MP4 или WebM. Если не загружать — используется встроенное видео сайта.',
      options: {accept: 'video/mp4,video/webm'},
    }),
    defineField({
      name: 'heroVideoIce',
      title: 'Главный баннер — видео (тема Midnight Ice)',
      type: 'file',
      description: 'Необязательно. Используется при параметре ?theme=ice.',
      options: {accept: 'video/mp4,video/webm'},
    }),
    defineField({
      name: 'catalogVideoTiles',
      title: 'Видеоплитки в сетке каталога',
      type: 'array',
      description:
        'Можно добавить любое количество видеоплиток (нажимайте «Add item»). Они автоматически встроятся в сетку каталога. Если список пуст — показываются 2 стандартных видео.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'catalogVideoTile',
          title: 'Видеоплитка',
          fields: [
            defineField({
              name: 'title',
              title: 'Название (для удобства в админке)',
              type: 'string',
              description: 'Например: Коллекция Salsa, Видео №3 и т.д.',
            }),
            defineField({
              name: 'video',
              title: 'Видеофайл (MP4 / WebM)',
              type: 'file',
              options: {accept: 'video/mp4,video/webm,video/quicktime'},
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'side',
              title: 'Расположение в сетке',
              type: 'string',
              initialValue: 'right',
              options: {
                list: [
                  {title: 'Справа (2 колонки)', value: 'right'},
                  {title: 'Слева (2 колонки)', value: 'left'},
                  {title: 'На всю ширину (4 колонки)', value: 'full'},
                ],
                layout: 'radio',
              },
            }),
            defineField({
              name: 'afterCard',
              title: 'После какой карточки показывать (необязательно)',
              type: 'number',
              description:
                'Например: 2, 6, 10, 14. Если оставить пустым — плитки сами равномерно распределятся по каталогу (после 2-й, 6-й, 10-й и т.д.).',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              side: 'side',
              afterCard: 'afterCard',
            },
            prepare({title, side, afterCard}) {
              const sideLabel =
                side === 'left'
                  ? 'Слева'
                  : side === 'full'
                    ? 'На всю ширину'
                    : 'Справа'
              const posLabel =
                typeof afterCard === 'number' ? `после ${afterCard}-й карточки` : 'автопозиция'
              return {
                title: title || 'Видеоплитка каталога',
                subtitle: `${sideLabel} · ${posLabel}`,
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
