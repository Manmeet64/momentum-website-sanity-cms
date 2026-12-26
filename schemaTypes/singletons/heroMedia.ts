import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'heroMedia',
  title: 'Hero Media',
  type: 'document',
  description:
    'A background video and poster. Pick one in the Top banner on the Home page.',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'file',
      options: { accept: 'video/mp4' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'posterImage',
      title: 'Poster Image',
      type: 'image',
      options: { hotspot: true },
      description:
        'Shows while the video loads. Use the first frame of the video, so one turns into the other.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mobileVideo',
      title: 'Video for phones',
      type: 'file',
      options: { accept: 'video/mp4' },
      description: 'Optional. An upright (9:16) cut. Without it, phones show the middle of the main video.',
    }),
    defineField({
      name: 'mobilePosterImage',
      title: 'Poster Image for phones',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional. The first frame of the phone video.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'posterImage',
    },
  },
})
