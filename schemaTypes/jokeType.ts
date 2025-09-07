import {defineField, defineType} from 'sanity'

export const jokeType = defineType({
  name: 'joke',
  title: 'Joke',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'string',
    }),
  ],
})
