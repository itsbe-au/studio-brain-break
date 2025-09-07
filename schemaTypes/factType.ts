import {defineField, defineType} from 'sanity'

export const factType = defineType({
  name: 'fact',
  title: 'Fact',
  type: 'document',
  fields: [
    defineField({
      name: 'fact',
      title: 'Fact',
      type: 'string',
    }),
  ],
})
