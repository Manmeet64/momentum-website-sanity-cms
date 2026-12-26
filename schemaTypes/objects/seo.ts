import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'seo',
  title: 'Google and sharing',
  type: 'object',
  description:
    'How this page appears in Google results and when its link is shared on WhatsApp or Instagram. Leave empty to use the default text. The page’s title is in Navigation, under Browser tabs.',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      deprecated: {reason: 'Moved to Navigation, under Browser tabs.'},
      hidden: true,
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
