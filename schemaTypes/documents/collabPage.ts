import {defineField, defineType} from 'sanity'

const heading = (name: string, title: string, group: string) =>
  defineField({name, title, group, type: 'string', validation: (Rule) => Rule.max(60)})

// Small wording with a default, which the website uses when this is empty.
const words = (name: string, title: string, group: string, fallback: string, max = 40) =>
  defineField({
    name,
    title,
    group,
    type: 'string',
    description: `Leave empty for "${fallback}".`,
    validation: (Rule) => Rule.max(max),
  })

// A sentence with {gaps} the website fills in; every gap has to be there.
const sentence = (
  name: string,
  title: string,
  group: string,
  description: string,
  gaps: string[],
  max: number,
) =>
  defineField({
    name,
    title,
    group,
    type: 'text',
    rows: 3,
    description,
    validation: (Rule) =>
      Rule.max(max).custom((value: string | undefined) => {
        const missing = gaps.filter((gap) => value && !value.includes(gap))
        return missing.length ? `Keep ${missing.join(' and ')} in the text.` : true
      }),
  })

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
    {name: 'thanks', title: 'After sending'},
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
    words('brandPlaceholder', 'Stand-in for the brand’s name', 'intro', 'your brand', 20),
    words('brandPrompt', 'Under the name, before typing', 'intro', "Type your brand's name in"),
    words('brandPraise', 'Under the name, after typing', 'intro', 'Looks good up there.'),
    heading('partnersHeading', 'Partner wall heading', 'intro'),
    words('partnersInvite', 'Empty sticker on the partner wall', 'intro', 'You, next?', 20),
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
    words(
      'turnoutText',
      'After the turnout number',
      'audience',
      'people turn up. Each ball is one of them.',
      100,
    ),
    heading('formatsHeading', 'Heading', 'formats'),
    words('bringLabel', 'Label over what they bring', 'formats', 'You bring', 30),
    words('getLabel', 'Label over what they get', 'formats', 'You get', 30),
    words('addButton', 'Button', 'formats', 'Add to pitch', 24),
    words('addedButton', 'Button once added', 'formats', 'In your pitch', 24),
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
    sentence(
      'pitchSentence',
      'The pitch',
      'pitch',
      'The big sentence that fills itself in. {brand}, {things} and {event} are replaced with what they typed and picked.',
      ['{brand}', '{things}', '{event}'],
      160,
    ),
    words('noThings', 'In the pitch before anything is picked', 'pitch', 'an idea', 30),
    words('bringingLabel', 'Label over things to bring', 'pitch', "You're bringing"),
    words('occasionLabel', 'Label over events', 'pitch', 'To'),
    words('brandLabel', 'Brand field', 'pitch', 'Your brand'),
    words('emailLabel', 'Email field', 'pitch', 'Your email'),
    words('noteLabel', 'Message field', 'pitch', 'Anything else?'),
    words('optionalLabel', 'Next to the message field', 'pitch', 'Optional', 20),
    words('sendButton', 'Send button', 'pitch', 'Send your pitch', 30),
    words('sendingButton', 'Send button while sending', 'pitch', 'Sending', 30),
    words('joinButton', 'WhatsApp button', 'pitch', 'Join the community', 30),
    sentence(
      'thanksHeading',
      'Heading',
      'thanks',
      '{brand} is replaced with their brand’s name. Leave empty for "Got it, {brand}."',
      ['{brand}'],
      60,
    ),
    sentence(
      'thanksText',
      'Text',
      'thanks',
      '{email} is replaced with the email they typed.',
      ['{email}'],
      240,
    ),
    defineField({name: 'seo', title: 'Google and sharing', group: 'seo', type: 'seo'}),
  ],
  preview: {
    prepare() {
      return {title: 'Collab Page'}
    },
  },
})
