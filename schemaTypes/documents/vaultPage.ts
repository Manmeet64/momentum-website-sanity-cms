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
