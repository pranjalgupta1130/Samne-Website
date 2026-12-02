import React from 'react';
import { MessageSquareQuote, Compass, Sparkles } from 'lucide-react';
import { Badge, Card, IconBox, SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';

const ORIGIN_MILESTONES = [
  {
    step: '01',
    title: 'The Observation Inside Traffic',
    description:
      'Digital ads get swiped away in under two seconds, and highway hoardings flash past in three. Yet inside an auto-rickshaw, passengers sit quietly for 18–24 minutes looking straight ahead at empty partition space.',
  },
  {
    step: '02',
    title: 'Mockups, Cold Outreach & First Hardware',
    description:
      'Operating lean and founder-led, Dillan Kacheria built early frame prototypes, pitched local businesses store-to-store, and tested whether Mumbai commuters would actually engage with an eye-level illuminated frame.',
  },
  {
    step: '03',
    title: 'The 50-Auto "Stuck in Traffic?" Pilot',
    description:
      'Before pitching big retainers, Samne ran its own 50-auto curiosity pilot across Mumbai Western Suburbs. Passengers scanned the QR code 800+ times and shared photos on LinkedIn, bringing in Samne’s first commercial brand campaigns.',
  },
];

export function FounderStory() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Founder Narrative (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            eyebrow="Founder Narrative"
            title="Why Samne started with one simple question"
            highlightedText="one simple question"
            description="Founded by Dillan Kacheria in Mumbai, Samne (literally meaning 'right in front') was built around practical proof instead of agency buzzwords."
          />

          <div className="space-y-4 text-body-md text-samne-muted leading-relaxed">
            <p>
              Most outdoor media expects brands to trust broad footfall estimates without ever seeing where their creative actually ran. When we set out to build Samne, we wanted the opposite: a physical format close enough to read comfortably, bright enough to notice at night, and simple enough to verify with real photos and QR scans.
            </p>
            <p>
              Today, Samne operates as a lean, hands-on team coordinating hardware fabrication, printing, driver onboarding, and field audits directly across Mumbai’s busiest suburban corridors.
            </p>
          </div>

          <Card variant="dark" className="p-6 border-samne-yellow/40 space-y-3">
            <div className="flex items-center gap-3">
              <IconBox size="sm" variant="yellow">
                <MessageSquareQuote className="w-4 h-4" aria-hidden="true" />
              </IconBox>
              <div>
                <p className="text-body-sm font-bold text-samne-white">{SITE_CONFIG.founder}</p>
                <p className="text-body-xs text-samne-muted">Founder, Samne ({SITE_CONFIG.location})</p>
              </div>
            </div>
            <p className="text-body-sm text-samne-offwhite italic leading-relaxed">
              &ldquo;If a commuter is already spending twenty minutes inside a rickshaw, the medium shouldn’t shout at them; it should sit clearly in front of them, spark curiosity, and respect the ride.&rdquo;
            </p>
          </Card>
        </div>

        {/* Right: Grounded Milestones (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between pb-2">
            <Badge variant="yellow" size="sm" dot>
              From Experiment to Active Fleet
            </Badge>
            <span className="text-body-xs text-samne-muted inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
              Bootstrapped & Field-Tested
            </span>
          </div>

          {ORIGIN_MILESTONES.map((item) => (
            <Card key={item.step} variant="feature" className="p-6 flex items-start gap-4">
              <span className="text-heading-h2 font-extrabold text-samne-yellow shrink-0 leading-none pt-1">
                {item.step}
              </span>
              <div className="space-y-1.5">
                <h3 className="text-heading-h4 font-bold text-samne-white flex items-center gap-2">
                  <span>{item.title}</span>
                </h3>
                <p className="text-body-sm text-samne-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}

          <Card variant="dark" className="p-5 flex items-start gap-3.5 border-samne-border/80">
            <IconBox size="sm" variant="dark">
              <Sparkles className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
            </IconBox>
            <p className="text-body-xs text-samne-muted leading-relaxed">
              <span className="font-semibold text-samne-offwhite">No vanity metric inflation:</span> We separate direct QR scan counts from broad assumptions, reporting verified fleet deployments and observed scan logs plainly.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
