import React from 'react';
import { Camera, Wrench, QrCode, ClipboardCheck } from 'lucide-react';
import { Card, IconBox, SectionHeading } from '@/components/ui';

const ETHICS_PILLARS = [
  {
    icon: Wrench,
    title: 'Real Vehicle Field Work',
    description:
      'Every frame is fitted, wired, and inspected inside active Mumbai auto-rickshaws, not mocked up in a pitch deck and forgotten after launch.',
  },
  {
    icon: Camera,
    title: 'Geotagged Photo Verification',
    description:
      'Brands receive timestamped, geotagged installation photos across their assigned vehicles so physical presence on the road is never left to guesswork.',
  },
  {
    icon: QrCode,
    title: 'Honest Attribution Boundaries',
    description:
      'A QR scan is a measurable commuter action, not automatically a purchase or unique lead. We report exact scan telemetry and timestamps clearly without inflating numbers.',
  },
  {
    icon: ClipboardCheck,
    title: 'Focused Pilot Discipline',
    description:
      'Starter pilots (50 autos for 30 days) keep commitment practical, letting brands evaluate Mumbai Western Suburbs response before scaling to 100 autos.',
  },
];

export function ExecutionEthics() {
  return (
    <section className="py-16 sm:py-24 bg-samne-dark/50 border-y border-samne-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          eyebrow="Boots-on-the-Ground Operations"
          title="How we run campaigns on actual Mumbai streets"
          highlightedText="actual Mumbai streets"
          description="Physical transit media succeeds or fails on operational discipline: clean printing, working illumination, maintained frames, and verifiable proof."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ETHICS_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} variant="feature" className="flex items-start gap-5">
                <IconBox size="lg" variant="yellow">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </IconBox>
                <div className="space-y-2">
                  <h3 className="text-heading-h3 font-bold text-samne-white">
                    {pillar.title}
                  </h3>
                  <p className="text-body-sm text-samne-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
