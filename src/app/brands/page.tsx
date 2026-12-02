import React from 'react';
import type { Metadata } from 'next';
import {
  BrandsHero,
  MediaComparisonMatrix,
  CorridorPackages,
  VerificationAndMediaKit,
} from '@/components/brands';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'In-Auto Transit Advertising for Brands | Samne',
  description:
    'Launch hyperlocal inside-rickshaw ad campaigns across Mumbai Western Suburbs. Compare 18 to 24 minute dwell times, 50 or 100 auto fleets, and QR tracking.',
  path: '/brands',
  absoluteTitle: true,
});

export default function BrandsPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite">
      <BrandsHero />
      <MediaComparisonMatrix />
      <CorridorPackages />
      <VerificationAndMediaKit />
    </div>
  );
}
