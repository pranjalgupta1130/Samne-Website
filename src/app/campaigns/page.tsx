import React from 'react';
import { CampaignsHero, CampaignsExplorer } from '@/components/campaigns';
import { getAllCampaigns } from '@/lib/campaigns-store';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Mumbai In-Auto Case Studies & Campaigns | Samne',
  description:
    'Review verified Mumbai in-auto transit campaigns, including the 50-auto Stuck in Traffic pilot with 800+ QR scans and M K Ghare Jewellers backlit displays.',
  path: '/campaigns',
  absoluteTitle: true,
});

export default async function CampaignsPage() {
  const campaigns = await getAllCampaigns();

  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <CampaignsHero />
      <CampaignsExplorer campaigns={campaigns} />
    </div>
  );
}
