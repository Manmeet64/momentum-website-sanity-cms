import { defineField, defineType } from 'sanity'
import {linkField} from '../lib/linkField'

export default defineType({
  name: 'hero',
  title: 'Hero',
  type: 'document',
  description:
    'The first thing visitors see at the top of the Home page: headline, tagline, button and background video.',
  groups: [
    {name: 'text', title: 'Text'},
    {name: 'button', title: 'Button'},
    {name: 'media', title: 'Background'},
    {name: 'seo', title: 'Google'},
  ],
  fields: [
    defineField({
      name: 'headline',
      group: 'text',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      group: 'text',
      title: 'Tagline',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ctaText',
      group: 'button',
      title: 'CTA Text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    linkField({
      name: 'ctaLink',
      group: 'button',
      title: 'CTA Link',
      description: 'Leave empty to open the WhatsApp group from Site settings.',
    }),
    defineField({
      name: 'moreText',
      group: 'button',
      title: 'Second button: text',
      type: 'string',
      description: 'Leave empty for "See what we do".',
      validation: (Rule) => Rule.max(30),
    }),
    linkField({
      name: 'moreLink',
      group: 'button',
      title: 'Second button: link',
      description: 'Leave empty to scroll to the photos on the Home page (#vault).',
    }),
    defineField({
      name: 'backgroundMedia',
      group: 'media',
      title: 'Background Media (Reference)',
      type: 'reference',
      to: [{ type: 'heroMedia' }],
      description: 'Upload video via Hero Media, then reference it here',
    }),
    defineField({
      name: 'videoUrl',
      group: 'media',
      title: 'Video URL (Alternative)',
      type: 'url',
      description: 'Or paste a direct video URL here (overrides reference)',
    }),
    defineField({name: 'seo', title: 'Google and sharing', group: 'seo', type: 'seo'}),
  ],
  preview: {
    select: {
      title: 'headline',
    },
  },
})
