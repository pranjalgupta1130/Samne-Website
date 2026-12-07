'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';
import {
  CAMPAIGN_DURATIONS,
  CORRIDOR_COVERAGE_LABEL,
  PILOT_TIERS,
  SITE_CONFIG,
  calculatePilotQuote,
  type PilotTierKey,
} from '@/lib/constants';
import { cn } from '@/lib/utils';

export function CorridorPackages() {
  const [selectedTier, setSelectedTier] = useState<PilotTierKey>('starter-50');
  const [months, setMonths] = useState<number>(1);

  const quote = calculatePilotQuote(selectedTier, months);
  const activeTier = quote.tier;
  const durationObj = CAMPAIGN_DURATIONS.find((d) => d.months === months) ?? CAMPAIGN_DURATIONS[0];

  const contactHref = `/contact?fleet=${encodeURIComponent(selectedTier)}&months=${encodeURIComponent(String(months))}`;
  const whatsappText = encodeURIComponent(
    `Hi Samne team, I'm interested in a B2B campaign.\n\nPackage: ${activeTier.label}\nCoverage: ${CORRIDOR_COVERAGE_LABEL}\nDuration: ${selectedTier === 'custom' ? 'Custom' : durationObj.label}\nEstimated Total: ${quote.formattedTotal}`
  );
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  return (
    <section className="py-16 sm:py-24 bg-samne-dark/50 border-y border-samne-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          eyebrow="Mumbai Western Suburbs Pilots"
          title="Configure your Mumbai Western Suburbs pilot"
          highlightedText="Mumbai Western Suburbs"
          description="Choose your fleet tier and duration to carry a pre-filled brief into our planner."
        />

        {/* Step 1: Pilot Tier Cards */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="block text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              1. Choose Pilot Tier
            </span>

            {selectedTier !== 'custom' && (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Campaign duration selector">
                {CAMPAIGN_DURATIONS.map((item) => {
                  const active = months === item.months;
                  return (
                    <button
                      key={item.months}
                      type="button"
                      onClick={() => setMonths(item.months)}
                      aria-pressed={active}
                      className={cn(
                        'min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                        active
                          ? 'bg-samne-yellow text-samne-bg border-samne-yellow shadow-glow-sm'
                          : 'bg-samne-card text-samne-muted border-samne-border hover:text-samne-white'
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {(Object.keys(PILOT_TIERS) as PilotTierKey[]).map((tierKey) => {
              const pkg = PILOT_TIERS[tierKey];
              const isSelected = pkg.id === selectedTier;
              const tierQuote = calculatePilotQuote(tierKey, months);
              return (
                <Card
                  key={pkg.id}
                  variant={isSelected ? 'feature' : 'dark'}
                  glowing={isSelected}
                  className={cn(
                    'p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all',
                    isSelected ? 'bg-samne-card border-samne-yellow' : 'bg-samne-dark'
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={isSelected ? 'yellow' : 'outline'} size="sm" dot={isSelected}>
                        {pkg.badge}
                      </Badge>
                      <span className="text-body-xs font-semibold text-samne-muted">
                        {pkg.id === 'custom' ? 'Bespoke Scope' : durationObj.label}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-heading-h3 font-bold text-samne-white">{pkg.name}</h3>
                      <p className="text-heading-h4 font-extrabold text-samne-yellow mt-1">
                        {isSelected ? tierQuote.formattedTotal : pkg.autosLabel}
                      </p>
                      <p className="text-body-xs font-semibold text-samne-offwhite mt-0.5">
                        {pkg.rateNote}
                      </p>
                    </div>

                    <p className="text-body-sm text-samne-muted leading-relaxed">{pkg.summary}</p>

                    <ul className="space-y-2 pt-3 border-t border-samne-border/70">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-body-xs text-samne-offwhite">
                          <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedTier(pkg.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-bold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                      isSelected
                        ? 'bg-samne-yellow text-samne-bg border-samne-yellow shadow-glow-sm'
                        : 'bg-samne-bg text-samne-white border-samne-border hover:border-samne-yellow hover:text-samne-yellow'
                    )}
                  >
                    {isSelected ? 'Selected Package' : 'Select This Package'}
                  </button>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Step 3: Active Selection Action Bar */}
        <Card variant="dark" className="p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-samne-yellow/50">
          <div className="space-y-2">
            <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              Ready to Discuss This Configuration
            </span>
            <h3 className="text-heading-h3 font-bold text-samne-white">
              {activeTier.label}: <span className="text-samne-yellow">{quote.formattedTotal}</span>
            </h3>
            <p className="text-body-xs text-samne-muted flex flex-wrap items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-samne-yellow shrink-0" aria-hidden="true" />
              <span>
                Coverage: {CORRIDOR_COVERAGE_LABEL} (Bandra, Khar, Santacruz, and Andheri)
              </span>
            </p>
            <p className="text-body-xs text-samne-muted max-w-2xl leading-relaxed">
              Standard 50 and 100 auto pilots include inside-cabin illuminated frames (not exterior wraps), live tracking, geotagged installation proof, and QR scan tracking. Larger fleets, custom routes, and multi-creative rollouts are scoped via brief discussion.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <Button
              href={whatsappHref}
              external
              variant="outline"
              size="lg"
              iconLeft={<MessageCircle className="w-4 h-4 text-samne-yellow" />}
            >
              WhatsApp Brief
            </Button>
            <Button
              href={contactHref}
              variant="primary"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Proceed to Pilot Inquiry
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
