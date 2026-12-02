import { SanitySchemaDefinition } from './types';

export const announcementSchema: SanitySchemaDefinition = {
  name: 'announcement',
  title: 'Site Announcement',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Internal Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'badgeText',
      title: 'Badge Label',
      type: 'string',
    },
    {
      name: 'message',
      title: 'Announcement Message',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'ctaLabel',
      title: 'CTA Button Label',
      type: 'string',
    },
    {
      name: 'ctaHref',
      title: 'CTA Route / URL',
      type: 'string',
    },
    {
      name: 'active',
      title: 'Active on Website',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'priority',
      title: 'Display Priority',
      type: 'number',
      initialValue: 1,
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'message' },
  },
};
