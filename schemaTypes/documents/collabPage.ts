import {defineField, defineType} from 'sanity'

const heading = (name: string, title: string, group: string) =>
  defineField({name, title, group, type: 'string', validation: (Rule) => Rule.max(60)})

export default defineType({
  name: 'collabPage',
  title: 'Collab Page',
  type: 'document',
  description:
    'Everything on the Collab page (/collab), where brands pitch us. Anything left empty uses the default text. Partner logos come from Partners.',
  groups: [
    {name: 'intro', title: 'Intro'},
    {name: 'audience', title: 'Our numbers'},
    {name: 'formats', title: 'What brands bring'},
    {name: 'pitch', title: 'Pitch'},
    {name: 'seo', title: 'Google'},
  ],
  fields: [
    defineField({
      name: 'intro',
      title: 'Intro',
      group: 'intro',
      type: 'text',
      rows: 3,
      description: 'Under the big "momentum × your brand".',
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      name: 'pitchButton',
      title: 'Button text',
      group: 'intro',
      type: 'string',
      description: 'Scrolls down to the pitch form. Leave empty for "Pitch us".',
      validation: (Rule) => Rule.max(30),
    }),
    heading('partnersHeading', 'Partner wall heading', 'intro'),
    heading('audienceHeading', 'Heading', 'audience'),
    defineField({
      name: 'audienceStats',
      title: 'Audience Stats',
      group: 'audience',
      type: 'array',
      description: 'Big numbers about our community. Keep them true and up to date.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Number',
              type: 'string',
              description: 'e.g. 540+',
              validation: (Rule) => Rule.required().max(12),
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'e.g. people in our WhatsApp community',
              validation: (Rule) => Rule.required().max(80),
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'turnout',
      title: 'Turnout',
      group: 'audience',
      type: 'array',
      description:
        'How many people come, drawn as one ball per person. Put the usual turnout first and the biggest last.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Kind of event',
              type: 'string',
              description: 'e.g. A normal session',
              validation: (Rule) => Rule.required().max(40),
            }),
            defineField({
              name: 'value',
              title: 'Turnout in words',
              type: 'string',
              description: 'e.g. 25 to 30. Read as "25 to 30 people turn up."',
              validation: (Rule) => Rule.required().max(20),
            }),
            defineField({
              name: 'people',
              title: 'Balls to show',
              type: 'number',
              validation: (Rule) => Rule.required().integer().min(1).max(120),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    heading('formatsHeading', 'Heading', 'formats'),
    defineField({
      name: 'formats',
      title: 'Things a brand can bring',
      group: 'formats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'A few words, shown very large.',
              validation: (Rule) => Rule.required().max(30),
            }),
            defineField({
              name: 'description',
              title: 'You bring',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required().max(160),
            }),
            defineField({
              name: 'gets',
              title: 'You get',
              type: 'text',
              rows: 2,
              description: 'Only promise what we can deliver every time.',
              validation: (Rule) => Rule.required().max(160),
            }),
            defineField({
              name: 'pitch',
              title: 'In the pitch',
              type: 'string',
              description: 'How it reads after "We\'d love to bring…", e.g. prizes, or a venue.',
              validation: (Rule) => Rule.required().max(40),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),
    heading('pitchHeading', 'Heading', 'pitch'),
    defineField({
      name: 'occasions',
      title: 'Events to choose from',
      group: 'pitch',
      type: 'array',
      of: [{type: 'string'}],
      description: 'How each reads after "to", in lower case, e.g. a special run.',
      validation: (Rule) => Rule.max(6),
    }),
    defineField({name: 'seo', title: 'Google and sharing', group: 'seo', type: 'seo'}),
  ],
  preview: {
    prepare() {
      return {title: 'Collab Page'}
    },
  },
})
