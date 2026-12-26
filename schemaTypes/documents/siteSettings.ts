import { defineField, defineType } from 'sanity'
import {linkField} from '../lib/linkField'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  description:
    'Site-wide contact details: WhatsApp, Instagram and email. Menu links are in Navigation.',
  fields: [
    linkField({
      name: 'whatsappLink',
      title: 'WhatsApp Link',
      description: 'The group invite. Every "join" button opens it.',
      required: true,
      webOnly: true,
    }),
    defineField({
      name: 'joinText',
      title: 'Join button text',
      type: 'string',
      description: 'On every button that opens the WhatsApp group. Leave empty for "Join on WhatsApp".',
      validation: (Rule) => Rule.max(30),
    }),
    linkField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      required: true,
      webOnly: true,
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'navLinks',
      title: 'Nav Links',
      type: 'array',
      deprecated: {reason: 'Moved to Navigation.'},
      hidden: true,
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            linkField({ name: 'url', title: 'Link', required: true }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'url' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
