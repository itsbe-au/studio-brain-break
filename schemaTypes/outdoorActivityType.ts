import {defineField, defineType} from 'sanity'

export const outdoorActivityType = defineType({
  name: 'outdoorActivity',
  title: 'Outdoor Activity',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
  ],
})
