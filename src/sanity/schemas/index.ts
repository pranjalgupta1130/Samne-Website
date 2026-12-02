import { campaignSchema } from './campaign';
import { insightSchema } from './insight';
import { faqSchema } from './faq';
import { announcementSchema } from './announcement';
import { teamSchema } from './team';

export const schemaTypes = [
  campaignSchema,
  insightSchema,
  faqSchema,
  announcementSchema,
  teamSchema,
];

export {
  campaignSchema,
  insightSchema,
  faqSchema,
  announcementSchema,
  teamSchema,
};
export type { SanitySchemaDefinition, SanityFieldDefinition } from './types';
