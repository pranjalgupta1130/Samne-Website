import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactHero, CampaignPlanner } from '@/components/contact';
import { Card } from '@/components/ui';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact & Campaign Planner | Samne Mumbai',
  description:
    'Configure your Mumbai Western Suburbs auto-rickshaw advertising pilot (50 autos, 100 autos, or custom fleet) and contact founder Dillan Kacheria directly.',
  path: '/contact',
  absoluteTitle: true,
});

function PlannerFallback() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Card variant="dark" className="p-8 text-center text-body-sm text-samne-muted">
        Loading campaign planner...
      </Card>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <ContactHero />
      <Suspense fallback={<PlannerFallback />}>
        <CampaignPlanner />
      </Suspense>
    </div>
  );
}
