import React from 'react';
import type { Metadata } from 'next';
import { ArrowRight, FileText } from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions | Samne',
  description:
    'Terms of Service and B2B campaign terms governing Samne (samne.in) inside-cabin auto-rickshaw advertising pilots across Mumbai Western Suburbs.',
  path: '/terms',
  absoluteTitle: true,
});

const TERMS_SECTIONS = [
  {
    title: '1. Scope of Advertising Services',
    paragraphs: [
      'Samne (samne.in) operates an inside-cabin illuminated auto-rickshaw transit advertising network in Mumbai, Maharashtra. Submitting an inquiry through our website or WhatsApp initiates B2B campaign scoping and does not constitute a binding reservation or automated checkout until a formal campaign brief and commercial schedule are confirmed in writing.',
      'Starter pilot packages (50 auto-rickshaws for 30 days) and High-Density pilots (100 auto-rickshaws) remain subject to fleet availability across Mumbai Western Suburbs.',
    ],
  },
  {
    title: '2. Creative Approval & Content Standards',
    paragraphs: [
      'Advertisers are responsible for ensuring all submitted artwork, brand claims, trademarks, and QR landing destinations comply with Indian laws, ASCI advertising guidelines, and municipal transit norms.',
      'Samne reserves the right to decline creative materials that are unlawful, misleading, defamatory, or unsafe for passenger-facing cabin display.',
    ],
  },
  {
    title: '3. Deployment Verification & QR Reporting',
    paragraphs: [
      'Upon installation across participating auto-rickshaws, Samne provides geotagged installation verification photographs and vehicle deployment logs.',
      'Where UTM-tagged QR codes are included, Samne reports observed scan counts and timestamp activity honestly as engagement telemetry. QR scan figures do not represent guaranteed sales, conversions, or unique customer identities.',
    ],
  },
  {
    title: '4. Intellectual Property',
    paragraphs: [
      'All website content, layout systems, hardware designs, and Samne brand assets on samne.in remain the intellectual property of Samne. Advertisers retain ownership of their submitted logos, creative artwork, and campaign landing pages, granting Samne a limited license to print, display, and photograph deployed installations for proof and portfolio documentation unless otherwise restricted in writing.',
    ],
  },
  {
    title: '5. Limitation of Liability & Governing Law',
    paragraphs: [
      'Because auto-rickshaws operate in live urban traffic across Mumbai, minor operational variations, including routine vehicle maintenance, driver schedules, traffic routing, or weather conditions, may affect specific daily vehicle movement. Samne’s maximum liability in connection with any campaign is governed by the executed B2B campaign agreement.',
      'These terms are governed by the laws of India, with jurisdiction in Mumbai, Maharashtra.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ]}
      />
      <div className="space-y-4 border-b border-samne-border pb-8">
        <Badge variant="yellow" size="md" dot>
          B2B Campaign Terms
        </Badge>
        <SectionHeading
          as="h1"
          eyebrow="Effective November 2026"
          title="Terms & Conditions"
          description="Terms governing the use of samne.in and B2B in-auto advertising engagements with Samne in Mumbai."
        />
      </div>

      <div className="space-y-6">
        {TERMS_SECTIONS.map((section) => (
          <Card key={section.title} variant="dark" className="p-6 sm:p-8 space-y-3">
            <h2 className="text-heading-h3 font-bold text-samne-white">{section.title}</h2>
            <div className="space-y-3">
              {section.paragraphs.map((text, idx) => (
                <p key={idx} className="text-body-sm text-samne-muted leading-relaxed">
                  {text}
                </p>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card variant="dark" glowing className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-body-xs font-semibold text-samne-yellow uppercase tracking-wider">
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Campaign Agreements & Questions</span>
          </div>
          <p className="text-body-sm text-samne-offwhite">
            Need clarification before starting a pilot? Email{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-samne-yellow hover:underline font-semibold">
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            or start a brief below.
          </p>
        </div>

        <Button
          href="/contact"
          variant="primary"
          size="md"
          className="shrink-0"
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          Contact Samne Team
        </Button>
      </Card>
    </div>
  );
}
