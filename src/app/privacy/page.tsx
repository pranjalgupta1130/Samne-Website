import React from 'react';
import type { Metadata } from 'next';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { Badge, Breadcrumbs, Button, Card, SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy | Samne',
  description:
    'Privacy Policy for Samne (samne.in) covering B2B campaign inquiries, aggregated QR scan telemetry, and data handling under Indian jurisdiction.',
  path: '/privacy',
  absoluteTitle: true,
});

const PRIVACY_SECTIONS = [
  {
    title: '1. B2B Campaign Enquiry Information',
    paragraphs: [
      'When you submit a pilot brief, media-kit request, or inquiry through samne.in/contact, WhatsApp, or email (dillan@samne.in / pranjal@samne.in), we collect the business contact details you voluntarily provide, such as your name, brand or agency name, work email address, phone or WhatsApp number, target Mumbai corridors, and campaign notes.',
      'We use this information solely to respond to your advertising inquiry, scope pilot availability, prepare campaign proposals, and coordinate campaign execution.',
    ],
  },
  {
    title: '2. In-Auto QR Code Scan Telemetry',
    paragraphs: [
      'Samne frames installed inside Mumbai auto-rickshaws may include brand-approved QR codes using UTM-tagged destination URLs. When a passenger chooses to scan a QR code, standard web request telemetry, such as scan timestamp, aggregate scan counts, and basic browser/device category, may be recorded for campaign reporting.',
      'Samne does not run invasive biometric profiling, passive camera tracking, or silent personal identity capture inside auto-rickshaws. Commuters only share personal details if they voluntarily submit a form on the advertiser’s destination webpage.',
    ],
  },
  {
    title: '3. Website Analytics & Cookies',
    paragraphs: [
      'We may use standard, aggregated website analytics (such as Google Analytics 4 and Google Search Console) to understand traffic patterns, page load reliability, and search discoverability. You can restrict cookies through your browser settings at any time.',
    ],
  },
  {
    title: '4. Data Sharing & Retention',
    paragraphs: [
      'We do not sell or rent B2B contact lists to third-party data brokers. Enquiry details may be processed by essential communication infrastructure (such as transactional email delivery) solely to communicate with you regarding Samne services.',
      'We retain inquiry records only as long as reasonably necessary for business communication, legal compliance, or active advertiser relationships.',
    ],
  },
  {
    title: '5. Your Rights & Contact Under Indian Jurisdiction',
    paragraphs: [
      'This policy is governed by applicable laws of India, with primary operations based in Mumbai, Maharashtra. To request access, correction, or deletion of business contact information you submitted to Samne, email us at dillan@samne.in or pranjal@samne.in.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-samne-bg text-samne-offwhite py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
      />
      <div className="space-y-4 border-b border-samne-border pb-8">
        <Badge variant="yellow" size="md" dot>
          Legal & Data Transparency
        </Badge>
        <SectionHeading
          as="h1"
          eyebrow="Effective November 2026"
          title="Privacy Policy"
          description="How Samne (samne.in) handles B2B advertiser enquiries, website usage, and aggregated in-auto QR scan telemetry."
        />
      </div>

      <div className="space-y-6">
        {PRIVACY_SECTIONS.map((section) => (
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
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Questions or Data Requests</span>
          </div>
          <p className="text-body-sm text-samne-offwhite">
            Reach our Mumbai team via{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-samne-yellow hover:underline font-semibold">
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            or submit a message on our contact page.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            external
            variant="outline"
            size="md"
            iconLeft={<Mail className="w-4 h-4 text-samne-yellow" />}
          >
            Email Samne
          </Button>
          <Button
            href="/contact"
            variant="primary"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Contact Page
          </Button>
        </div>
      </Card>
    </div>
  );
}
