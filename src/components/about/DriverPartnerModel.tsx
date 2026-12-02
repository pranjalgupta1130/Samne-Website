import React from 'react';
import { ArrowRight, CheckCircle2, Handshake, Shield, Sparkles } from 'lucide-react';
import { Badge, Button, Card, IconBox, SectionHeading } from '@/components/ui';

const DRIVER_COMMITMENTS = [
  {
    icon: Handshake,
    title: 'Fair Supplemental Driver Income',
    description:
      'Participating auto-rickshaw drivers earn steady supplemental compensation for hosting an illuminated frame, creating direct value for the people keeping Mumbai moving.',
  },
  {
    icon: Shield,
    title: 'Zero Cost or Maintenance Burden',
    description:
      'Samne handles frame fabrication, backlit poster swaps, wiring checks, and repairs at zero expense to the driver partner.',
  },
  {
    icon: Sparkles,
    title: 'Respects Vehicle & Passenger Comfort',
    description:
      'Slim interior partition mounting keeps legroom open, avoids blocking mirrors or driver sightlines, and maintains a neat cabin appearance for riders.',
  },
];

export function DriverPartnerModel() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="space-y-10">
        <SectionHeading
          eyebrow="Driver-Partner Model"
          title="Built to work for drivers, passengers, and brands together"
          highlightedText="drivers, passengers, and brands"
          description="A transit medium only lasts when the vehicle owner benefits too. Our inside-cabin hardware is designed around mutual respect on the road."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DRIVER_COMMITMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} variant="feature" className="space-y-4">
                <IconBox size="md" variant="yellow">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </IconBox>
                <h3 className="text-heading-h3 font-bold text-samne-white">{item.title}</h3>
                <p className="text-body-sm text-samne-muted leading-relaxed">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Next Steps CTA */}
      <Card variant="dark" glowing className="p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <Badge variant="yellow" size="sm" dot>
            Work With Samne
          </Badge>
          <h2 className="text-heading-h2 font-bold text-samne-white">
            Explore the format or plan a Mumbai pilot with us
          </h2>
          <p className="text-body-sm text-samne-muted leading-relaxed">
            Whether you’re evaluating Mumbai Western Suburbs for a 50-auto starter pilot or want to learn more about our hardware and verification workflow, we’re one message away.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-body-xs text-samne-offwhite">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
              50 & 100 Auto Pilots
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
              Geotagged Installation Proof
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
          <Button href="/format" variant="outline" size="md">
            Explore the Format
          </Button>
          <Button href="/campaigns" variant="secondary" size="md">
            View Case Studies
          </Button>
          <Button
            href="/contact"
            variant="primary"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Start a Pilot
          </Button>
        </div>
      </Card>
    </section>
  );
}
