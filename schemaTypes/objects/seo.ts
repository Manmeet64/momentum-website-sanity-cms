import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'seo',
  title: 'Google and sharing',
  type: 'object',
  description:
    'How this page appears in Google results and when its link is shared on WhatsApp or Instagram. Leave empty to use the default text.',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description:
        'The blue line in Google. "| Momentum Health Club" is added for you, except on the Home page.',
      validation: (Rule) => Rule.max(60).warning('Google usually cuts titles longer than about 60 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'One or two sentences under the title.',
      validation: (Rule) => Rule.max(160).warning('Google usually cuts descriptions longer than about 160 characters.'),
    }),
  ],
})
