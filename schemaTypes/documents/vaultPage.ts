import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'vaultPage',
  title: 'Vault Page',
  type: 'document',
  description: 'The words on the Vault page (/vault). The photos come from Events.',
  groups: [
    {name: 'intro', title: 'Intro'},
    {name: 'empty', title: 'When there are no photos'},
    {name: 'seo', title: 'Google'},
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      group: 'intro',
      type: 'string',
      description: 'Shown very large, so keep it to a few words.',
      validation: (Rule) => Rule.required().max(40),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      group: 'intro',
      type: 'text',
      rows: 2,
      description: 'The line under the heading. Leave empty to hide it.',
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'removalContact',
      title: 'Who to ask to remove a photo',
      group: 'intro',
      type: 'string',
      description:
        'A WhatsApp number or an email address. Visitors see it when they tap “Want this photo removed?”. If empty, that opens our Instagram.',
      validation: (Rule) =>
        Rule.custom((value: string | undefined) => {
          const text = value?.trim()
          if (!text || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return true
          const isPhone = /^[+\d\s()-]+$/.test(text) && text.replace(/\D/g, '').length >= 10
          return isPhone || 'Type a phone number, such as 98765 43210, or an email address.'
        }),
    }),
    defineField({
      name: 'emptyHeading',
      title: 'Heading',
      group: 'empty',
      type: 'string',
      description: 'Only shown while no event has a photo.',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'emptyText',
      title: 'Text',
      group: 'empty',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({name: 'seo', title: 'Google and sharing', group: 'seo', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Vault Page'})},
})
