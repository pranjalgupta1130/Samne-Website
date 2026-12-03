import React from 'react';
import {
  HeroSection,
  FormatVisualizer,
  DwellTimeMetrics,
  FeaturedCampaigns,
  CorridorPlannerCTA,
  HomeFAQPreview,
} from '@/components/home';
import { FAQS } from '@/data/faqs';
import { getAllCampaigns } from '@/lib/campaigns-store';
import { buildPageMetadata, getFaqJsonLd, serializeJsonLd } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Samne | In-Auto Transit Advertising in Mumbai',
  description:
    'Reach Mumbai commuters inside auto-rickshaws across Mumbai Western Suburbs with illuminated cabin frames, 18 to 24 minute dwell times, and geotagged proof.',
  path: '/',
  absoluteTitle: true,
});

export default async function HomePage() {
  const featuredFaqs = FAQS.slice(0, 5);
  const campaigns = await getAllCampaigns();

  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getFaqJsonLd(featuredFaqs)),
        }}
      />
      <HeroSection />
      <FormatVisualizer />
      <DwellTimeMetrics />
      <FeaturedCampaigns campaigns={campaigns.slice(0, 2)} />
      <CorridorPlannerCTA />
      <HomeFAQPreview />
    </div>
  );
}
