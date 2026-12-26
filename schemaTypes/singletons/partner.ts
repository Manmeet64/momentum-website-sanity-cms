import { defineField, defineType } from 'sanity'
import {linkField} from '../lib/linkField'

export default defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  description:
    'A partner logo shown in the logo strip on the Home page.',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'darkLogo',
      title: 'Dark Logo',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional dark variant for theme inversion',
    }),
    linkField({ name: 'website', title: 'Website', webOnly: true }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Manual sort order',
    }),
  ],
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      media: 'logo',
    },
  },
})
