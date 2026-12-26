import {defineField, defineType} from 'sanity'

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
      name: 'catalogVideoFirst',
      title: 'Видео-плитка в каталоге №1 (справа)',
      type: 'file',
      description: 'Показывается в сетке каталога рядом с первыми карточками.',
      options: {accept: 'video/mp4,video/webm'},
    }),
    defineField({
      name: 'catalogVideoSecond',
      title: 'Видео-плитка в каталоге №2 (слева)',
      type: 'file',
      description: 'Показывается ниже в сетке каталога.',
      options: {accept: 'video/mp4,video/webm'},
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
