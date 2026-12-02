import React from 'react';
import type { Metadata } from 'next';
import { InsightsHero, InsightsExplorer } from '@/components/insights';
import { getAllInsights } from '@/lib/insights-store';

import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Transit Media Insights & Field Notes | Samne',
  description:
    'Field notes on Mumbai in-auto transit advertising, passenger dwell psychology, Mumbai Western Suburbs reach, geotagged audits, and 50 to 100 auto pilots.',
  path: '/insights',
  absoluteTitle: true,
});

export default async function InsightsPage() {
  const articles = await getAllInsights();

  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <InsightsHero />
      <InsightsExplorer articles={articles} />
    </div>
  );
}
