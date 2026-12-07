import React from 'react';
import type { Metadata } from 'next';
import {
  FormatHero,
  FormatArchitecture,
  DayNightVisibilitySection,
  CabinErgonomicsAndProof,
} from '@/components/format';

import { buildPageMetadata, getServiceJsonLd, serializeJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'In-Auto Illuminated Advertising Format | Samne',
  description:
    'Explore Samne passenger-facing illuminated frames inside Mumbai auto-rickshaws with day/night clarity, 0.5m eye-level placement, and geotagged proof.',
  path: '/format',
  absoluteTitle: true,
});

export default function FormatPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getServiceJsonLd()),
        }}
      />
      <FormatHero />
      <FormatArchitecture />
      <DayNightVisibilitySection />
      <CabinErgonomicsAndProof />
    </div>
  );
}
