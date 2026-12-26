import {defineField, defineType} from 'sanity'

// One document per page, each a singleton in structure.ts (landingFaq now;
// aboutFaq and collabFaq later). The website reads them by document ID.
export default defineType({
  name: 'faqSection',
  title: 'FAQ',
  type: 'document',
  description:
    'Questions and answers shown at the bottom of a page. One FAQ exists per page.',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Section heading, e.g. "Questions people ask before their first session"',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      of: [{type: 'faqItem'}],
      validation: (Rule) => Rule.required().min(1).max(12),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      description: 'Optional. Shown under the heading on computers; phones leave it out to keep the questions close.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Describe the photo',
          type: 'string',
          description: 'For screen readers and search, e.g. "Members laughing after a Sunday run in Kharghar"',
          validation: (Rule) => Rule.max(160),
        }),
      ],
    }),
    defineField({
      name: 'askText',
      title: 'Button text',
      type: 'string',
      description: 'For anyone whose question is not here. Opens the WhatsApp group. Leave empty to hide the button.',
      validation: (Rule) => Rule.max(30),
    }),
  ],
  preview: {
    select: {title: 'heading', items: 'items'},
    prepare: ({title, items}) => ({
      title,
      subtitle: `${items?.length ?? 0} questions`,
    }),
  },
})
