import React from 'react';
import { Clock, Smartphone, MapPin, Camera, QrCode, Layers, ArrowRight } from 'lucide-react';
import { Badge, Button, Card, IconBox, SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

const ERGONOMIC_POINTS = [
  {
    icon: Clock,
    metric: '18–24 Minutes',
    title: 'Sustained Attention Window',
    description:
      'Average Mumbai rickshaw rides last 15–25 minutes, long enough for passengers to read product value propositions, discuss them with co-passengers, and act.',
  },
  {
    icon: Smartphone,
    metric: '~0.5 Meters',
    title: 'Phone-in-Hand Proximity',
    description:
      'At half a meter from the passenger seat, commuters already have their smartphone in hand. A clean QR code removes friction between physical discovery and digital action.',
  },
  {
    icon: Layers,
    metric: '100% Share of Voice',
    title: 'Zero Competing Ad Clutter',
    description:
      'Inside the cabin there are no rival brand banners, skip buttons, or noisy feeds fighting for peripheral focus, just one clean illuminated frame.',
  },
];

const VERIFICATION_STEPS = [
  {
    step: '01',
    icon: MapPin,
    title: 'Corridor & Fleet Allocation',
    description:
      'Deploy across Mumbai Western Suburbs and onward routes with 50 or 100 auto-rickshaws.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Print & Cabin Installation',
    description:
      'High-resolution artwork is printed on backlit film and mounted cleanly inside each vehicle’s illuminated interior housing.',
  },
  {
    step: '03',
    icon: Camera,
    title: 'Geotagged Photo Proof',
    description:
      'Our operations team captures timestamped, geotagged verification photos of deployed installations so your brand has verifiable physical proof.',
  },
  {
    step: '04',
    icon: QrCode,
    title: 'QR Scan Telemetry & Wrap-Up',
    description:
      'UTM-tagged QR codes track direct scan timestamps and engagement patterns, reported honestly without inflated impression estimates.',
  },
];

export function CabinErgonomicsAndProof() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Cabin Ergonomics & Dwell */}
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Passenger Ergonomics"
          title="Why close-range dwell converts attention"
          highlightedText="converts attention"
          description="Physical proximity and uninterrupted commute time change how passengers absorb brand storytelling and scan QR codes."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ERGONOMIC_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <Card key={point.title} variant="feature" className="space-y-4">
                <div className="flex items-center justify-between">
                  <IconBox size="md" variant="yellow">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </IconBox>
                  <Badge variant="outline" size="sm">
                    {point.metric}
                  </Badge>
                </div>
                <h3 className="text-heading-h3 font-bold text-samne-white">
                  {point.title}
                </h3>
                <p className="text-body-sm text-samne-muted leading-relaxed">
                  {point.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Proof & Rollout Workflow */}
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Operational Accountability"
          title="From creative print to geotagged proof"
          highlightedText="geotagged proof"
          description="Every starter pilot follows a disciplined four-step verification loop."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERIFICATION_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} variant="dark" className="p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-display-lg font-bold text-samne-yellow/90 leading-none">
                      {item.step}
                    </span>
                    <IconBox size="sm" variant="dark">
                      <Icon className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
                    </IconBox>
                  </div>
                  <h3 className="text-heading-h4 font-bold text-samne-white">
                    {item.title}
                  </h3>
                  <p className="text-body-xs text-samne-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Format Bottom CTA Banner */}
      <Card variant="dark" glowing className="p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <Badge variant="yellow" size="sm" dot>
            Inside Auto Rickshaw Advertising
          </Badge>
          <h3 className="text-heading-h2 font-bold text-samne-white pt-1">
            Ready to test illuminated transit advertising in Mumbai?
          </h3>
          <p className="text-body-sm text-samne-muted">
            Inspect our verified Mumbai case studies, compare brand pilot tiers, read geotagged OOH advertising proof notes, or book a 50 or 100 auto pilot.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
          <Button href="/campaigns" variant="outline" size="md">
            View Case Studies
          </Button>
          <Button href="/brands" variant="outline" size="md">
            For Brand Buyers
          </Button>
          <Button href="/insights" variant="outline" size="md">
            Read Proof Notes
          </Button>
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Plan a Pilot
          </Button>
        </div>
      </Card>
    </section>
  );
}
