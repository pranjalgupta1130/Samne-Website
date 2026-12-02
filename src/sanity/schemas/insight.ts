import { SanitySchemaDefinition } from './types';

export const insightSchema: SanitySchemaDefinition = {
  name: 'insight',
  title: 'Insight / Article',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Article Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Editorial Category',
      type: 'string',
      options: {
        list: ['Commuter Psychology', 'Hyperlocal Corridors', 'Proof & Attribution', 'Pilot Playbooks'],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'readTime',
      title: 'Estimated Read Time',
      type: 'string',
      initialValue: '4 min read',
    },
    {
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'updatedLabel',
      title: 'Updated Label',
      type: 'string',
    },
    {
      name: 'excerpt',
      title: 'Excerpt / SEO Summary',
      type: 'text',
      validation: (Rule) => Rule.required().max(260),
    },
    {
      name: 'keyTakeaways',
      title: 'Key Takeaways',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'sections',
      title: 'Article Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'heading', title: 'Section Heading', type: 'string' },
            { name: 'body', title: 'Paragraphs', type: 'array', of: [{ type: 'text' }] },
          ],
        },
      ],
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category' },
  },
};
