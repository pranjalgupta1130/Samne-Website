import React from 'react';
import type { Metadata } from 'next';
import {
  AboutHero,
  FounderStory,
  ExecutionEthics,
  DriverPartnerModel,
} from '@/components/about';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Samne | Mumbai In-Auto Transit Network',
  description:
    'Meet the Mumbai team behind Samne, founded by Dillan Kacheria to deliver inside-cabin illuminated rickshaw advertising with geotagged proof and driver pay.',
  path: '/about',
  absoluteTitle: true,
});

export default function AboutPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <AboutHero />
      <FounderStory />
      <ExecutionEthics />
      <DriverPartnerModel />
    </div>
  );
}
