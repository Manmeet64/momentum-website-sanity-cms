import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'sessionSection',
  title: 'Session Section',
  type: 'document',
  description:
    "The 'what a session is like' block on the Home page, ending with how to join.",
  groups: [
    {name: 'intro', title: 'Intro'},
    {name: 'moments', title: 'What happens'},
    {name: 'photos', title: 'Photos'},
    {name: 'join', title: 'How to join'},
  ],
  fields: [
    defineField({
      name: 'heading',
      group: 'intro',
      title: 'Heading',
      type: 'string',
      description: 'Phrase it as the question people ask, e.g. "What happens at a Momentum session?"',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'whoItsFor',
      group: 'intro',
      title: 'Who it is for',
      type: 'text',
      rows: 2,
      description: 'One or two sentences: beginners welcome, come alone, any pace.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'moments',
      group: 'moments',
      title: 'What happens',
      type: 'array',
      description: 'Two to four short moments in order, e.g. arrive, move, hang out after.',
      of: [
        {
          type: 'object',
          name: 'moment',
          title: 'Moment',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required().max(320),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        },
      ],
      validation: (Rule) => Rule.min(1).max(4),
    }),
    defineField({
      name: 'photos',
      group: 'photos',
      title: 'Photos',
      type: 'array',
      description: 'Real photos of members at sessions. Two to four.',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Describe the photo',
              type: 'string',
              description: 'For screen readers and search, e.g. "Runners laughing after a Sunday morning run in Kharghar"',
              validation: (Rule) => Rule.required().max(160),
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'rhythm',
      group: 'intro',
      title: 'Where and when',
      type: 'text',
      rows: 3,
      description:
        'The usual rhythm in plain words: how often, which days and times, which areas. Individual events keep their own date, time and location.',
      validation: (Rule) => Rule.max(400),
    }),
    defineField({
      name: 'joinHeading',
      group: 'join',
      title: 'How to join: heading',
      type: 'string',
      description: 'Phrase it as the question people ask, e.g. "How do I join?"',
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: 'joinSteps',
      group: 'join',
      title: 'How to join: steps',
      type: 'array',
      description:
        'Two to four short steps in order. The page ends them with the join button, so the last step does not need to say "tap join".',
      of: [
        {
          type: 'object',
          name: 'joinStep',
          title: 'Step',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required().max(320),
            }),
            defineField({
              name: 'photo',
              title: 'Photo',
              type: 'image',
              description: 'Optional. Shown as a print beside the steps; use the hotspot to keep faces in frame.',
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
          ],
          preview: {select: {title: 'title', subtitle: 'text', media: 'photo'}},
        },
      ],
      validation: (Rule) => Rule.min(1).max(4),
    }),
  ],
  preview: {select: {title: 'heading'}},
})
