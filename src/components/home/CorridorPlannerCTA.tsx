'use client';

import React, { useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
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

export function CorridorPlannerCTA() {
  const [fleetTier, setFleetTier] = useState<PilotTierKey>('starter-50');
  const [months, setMonths] = useState<number>(1);

  const quote = calculatePilotQuote(fleetTier, months);
  const activeTier = quote.tier;
  const durationObj = CAMPAIGN_DURATIONS.find((d) => d.months === months) ?? CAMPAIGN_DURATIONS[0];

  const contactHref = `/contact?fleet=${encodeURIComponent(fleetTier)}&months=${encodeURIComponent(String(months))}`;
  const whatsappMessage = encodeURIComponent(
    `Hi Samne team, I'd like to plan an inside-rickshaw pilot campaign.\n\nCoverage: ${CORRIDOR_COVERAGE_LABEL}\nFleet Tier: ${activeTier.label}\nDuration: ${fleetTier === 'custom' ? 'Custom' : durationObj.label}\nEstimated Total: ${quote.formattedTotal}`
  );
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="corridor-planner"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <Card variant="dark" glowing className="p-6 sm:p-10 lg:p-12 bg-samne-dark border-samne-yellow/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Pilot Configurator (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow="Mumbai Western Suburbs Planner"
              title="Configure your pilot fleet across Mumbai Western Suburbs"
              highlightedText="Mumbai Western Suburbs"
              description="Every campaign includes illuminated frames, geotagged photo proof, and QR scan tracking across Mumbai Western Suburbs."
            />

            {/* Step 1: Pilot Tier */}
            <div className="space-y-3">
              <span className="block text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                1. Select Pilot Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group" aria-label="Pilot fleet size selector">
                {(Object.keys(PILOT_TIERS) as PilotTierKey[]).map((tierKey) => {
                  const tier = PILOT_TIERS[tierKey];
                  const active = fleetTier === tierKey;
                  return (
                    <button
                      key={tierKey}
                      type="button"
                      onClick={() => setFleetTier(tierKey)}
                      aria-pressed={active}
                      className={cn(
                        'min-h-[68px] text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                        active
                          ? 'bg-samne-yellowLight border-samne-yellow'
                          : 'bg-samne-card border-samne-border hover:border-samne-borderLight'
                      )}
                    >
                      <span className="block text-sm font-bold text-samne-white">{tier.label}</span>
                      <span className="block text-[11px] text-samne-muted mt-1.5">{tier.rateNote}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Duration */}
            {fleetTier !== 'custom' && (
              <div className="space-y-3">
                <span className="block text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                  2. Select Campaign Duration
                </span>
                <div className="flex flex-wrap gap-2.5" role="group" aria-label="Campaign duration selector">
                  {CAMPAIGN_DURATIONS.map((item) => {
                    const active = months === item.months;
                    return (
                      <button
                        key={item.months}
                        type="button"
                        onClick={() => setMonths(item.months)}
                        aria-pressed={active}
                        className={cn(
                          'min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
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
              </div>
            )}
          </div>

          {/* Right: Live Pilot Brief Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-samne-card border border-samne-border p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-samne-border">
                <Badge variant="yellow" size="sm" dot>
                  Pilot Brief Summary
                </Badge>
                <span className="text-body-xs font-semibold text-samne-muted">
                  {fleetTier === 'custom' ? 'Bespoke Scope' : durationObj.label}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-body-xs uppercase tracking-wider text-samne-muted font-semibold">
                    Coverage Area
                  </span>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-samne-dark border border-samne-border text-body-xs font-semibold text-samne-offwhite">
                      <MapPin className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
                      Mumbai Western Suburbs
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-samne-border/70">
                  <div>
                    <span className="text-body-xs text-samne-muted">Selected Tier</span>
                    <p className="text-body-sm font-bold text-samne-white mt-0.5">{activeTier.autosLabel}</p>
                  </div>
                  <div>
                    <span className="text-body-xs text-samne-muted">Estimated Quote</span>
                    <p className="text-heading-h4 font-extrabold text-samne-yellow mt-0.5">{quote.formattedTotal}</p>
                  </div>
                </div>

                <div className="rounded-lg bg-samne-dark p-3.5 border border-samne-border/70 flex items-start gap-2.5 text-body-xs text-samne-muted">
                  <ShieldCheck className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Includes backlit frame printing, installation, geotagged photo audits, and UTM QR tracking.
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Button
                  href={contactHref}
                  variant="primary"
                  size="lg"
                  fullWidth
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Continue to Pilot Inquiry
                </Button>
                <Button
                  href={whatsappHref}
                  external
                  variant="outline"
                  size="md"
                  fullWidth
                  iconLeft={<MessageCircle className="w-4 h-4 text-samne-yellow" />}
                >
                  Send Brief via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
