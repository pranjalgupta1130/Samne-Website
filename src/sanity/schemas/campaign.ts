import { SanitySchemaDefinition } from './types';

export const campaignSchema: SanitySchemaDefinition = {
  name: 'campaign',
  title: 'Campaign Case Study',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Campaign Title',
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
      name: 'client',
      title: 'Client / Brand Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Campaign Category',
      type: 'string',
      options: {
        list: ['Format & QR Pilot', 'Luxury Retail', 'D2C & Consumer', 'Hyperlocal Launch'],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'corridorTag',
      title: 'Mumbai Corridor Tag',
      type: 'string',
      options: {
        list: ['Mumbai Western Suburbs'],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'formatTag',
      title: 'Format Tag',
      type: 'string',
      initialValue: 'In-Cabin Illuminated Frame',
    },
    {
      name: 'status',
      title: 'Verification Status',
      type: 'string',
      options: {
        list: ['Completed Pilot', 'Verified Brand Campaign', 'Draft'],
      },
      initialValue: 'Completed Pilot',
    },
    {
      name: 'duration',
      title: 'Campaign Duration',
      type: 'string',
    },
    {
      name: 'targetAudience',
      title: 'Target Audience',
      type: 'text',
    },
    {
      name: 'summary',
      title: 'Campaign Summary',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'metrics',
      title: 'Verified Metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Metric Label', type: 'string' },
            { name: 'value', title: 'Metric Value', type: 'string' },
            { name: 'description', title: 'Context / Methodology', type: 'string' },
            { name: 'verified', title: 'Verified by Team', type: 'boolean', initialValue: true },
          ],
        },
      ],
    },
    {
      name: 'learnings',
      title: 'Key Learnings',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'coverImage',
      title: 'Cover Photograph',
      type: 'image',
      options: { hotspot: true },
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'client' },
  },
};
