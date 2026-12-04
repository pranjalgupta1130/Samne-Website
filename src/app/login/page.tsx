import React from 'react';
import type { Metadata } from 'next';
import { getVerifiedOfficialSession } from '@/lib/official-accounts';
import { getPublishedInsights } from '@/lib/insights-store';
import { getAllCampaigns } from '@/lib/campaigns-store';
import { OfficialPortal } from '@/components/login/OfficialPortal';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Official Login & Blog Publisher | Samne' },
  description:
    'Authorized portal for Samne officials to publish field notes, insights, and case studies.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const session = await getVerifiedOfficialSession();
  const [published, campaigns] = session
    ? await Promise.all([getPublishedInsights(), getAllCampaigns()])
    : [[], []];

  return (
    <div className="bg-samne-bg text-samne-offwhite min-h-[70vh]">
      <OfficialPortal
        initialSession={session}
        initialPublished={published}
        initialCampaigns={campaigns}
      />
    </div>
  );
}
