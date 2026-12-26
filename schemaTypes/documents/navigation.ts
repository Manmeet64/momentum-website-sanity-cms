import {defineField, defineType} from 'sanity'
import {linkField} from '../lib/linkField'

const links = (name: string, title: string, group: string, description: string) =>
  defineField({
    name,
    title,
    group,
    description,
    type: 'array',
    of: [
      {
        type: 'object',
        fields: [
          defineField({
            name: 'label',
            title: 'Label',
            type: 'string',
            validation: (Rule) => Rule.required().max(20),
          }),
          linkField({name: 'url', title: 'Link', required: true}),
        ],
        preview: {select: {title: 'label', subtitle: 'url'}},
      },
    ],
    validation: (Rule) => Rule.max(6),
  })

const words = (name: string, title: string, group: string, fallback: string, max: number) =>
  defineField({
    name,
    title,
    group,
    type: 'string',
    description: `Leave empty for "${fallback}".`,
    validation: (Rule) => Rule.max(max),
  })

const tabName = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    type: 'string',
    description,
    validation: (Rule) =>
      Rule.max(60).warning('Google usually cuts titles longer than about 60 characters.'),
  })

const CLUB = '"| Momentum Health Club" is added for you.'

export default defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  description:
    'The links in the bar at the top and the footer at the bottom of every page, and what each page is called in the browser tab. The WhatsApp, Instagram and email addresses are in Site settings.',
  groups: [
    {name: 'navbar', title: 'Top bar', default: true},
    {name: 'footer', title: 'Footer'},
    {name: 'tabs', title: 'Browser tabs'},
  ],
  fields: [
    links('navbarLinks', 'Links', 'navbar', 'In the top bar, and in the menu on phones.'),
    words('joinText', 'Join button', 'navbar', 'Join', 12),
    words('instagramText', 'Instagram button in the phone menu', 'navbar', 'See us on Instagram', 30),
    links('footerLinks', 'Links', 'footer', 'Shown very large. Leave empty to use the same links as the top bar.'),
    defineField({
      name: 'copyright',
      title: 'Copyright name',
      group: 'footer',
      type: 'string',
      description: 'The © and the year are added for you. Leave empty for "Momentum Health Club".',
      validation: (Rule) => Rule.max(60),
    }),
    words('location', 'Location', 'footer', 'Navi Mumbai, Maharashtra', 60),
    defineField({
      name: 'tabNames',
      title: 'Page names',
      group: 'tabs',
      type: 'object',
      description: 'Shown in the browser tab, as the blue line in Google, and when a link is shared.',
      options: {collapsible: false},
      fields: [
        tabName('home', 'Home page', 'Used exactly as written, so include the club’s name.'),
        tabName('about', 'About page', CLUB),
        tabName('vault', 'Vault page', CLUB),
        tabName('collab', 'Collab page', CLUB),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Navigation'}
    },
  },
})
