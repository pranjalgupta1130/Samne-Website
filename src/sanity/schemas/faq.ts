import { SanitySchemaDefinition } from './types';

export const faqSchema: SanitySchemaDefinition = {
  name: 'faq',
  title: 'Frequently Asked Question',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Advertisers', 'Operations', 'Measurement', 'Drivers'],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    },
    {
      name: 'featuredOnHome',
      title: 'Feature on Homepage',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: { title: 'question', subtitle: 'category' },
  },
};
