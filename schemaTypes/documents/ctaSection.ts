import { defineField, defineType } from 'sanity'
import {linkField} from '../lib/linkField'

export default defineType({
  name: 'ctaSection',
  title: 'CTA Section',
  type: 'document',
  description:
    "The join banner shown at the bottom of every page, plus the 'next event' mode.",
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtext',
      title: 'Subtext',
      type: 'string',
    }),
    defineField({
      name: 'eventMode',
      title: 'Event Mode',
      type: 'boolean',
      initialValue: false,
      description:
        'ON: show next event + signup button. OFF: general CTA to WhatsApp.',
    }),
    defineField({
      name: 'eventCtaText',
      title: 'Event CTA Text',
      type: 'string',
      description: 'Button label when Event Mode is on (e.g., "Sign up")',
      validation: (Rule) => Rule.required(),
    }),
    linkField({
      name: 'eventCtaLink',
      title: 'Event CTA Link',
      description: 'Signup form used when Event Mode is on.',
      required: true,
    }),
  ],
  preview: {
    select: {
      title: 'headline',
    },
  },
})
