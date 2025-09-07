import {defineField, defineType} from 'sanity'

export const onlineGameType = defineType({
  name: 'onlineGame',
  title: 'Online Game',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
    }),
  ],
})
