'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import {
  CAMPAIGN_DURATIONS,
  CORRIDOR_COVERAGE_LABEL,
  PILOT_TIERS,
  SITE_CONFIG,
  calculatePilotQuote,
  type PilotTierKey,
} from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ContactForm } from './ContactForm';
import { DirectChannels } from './DirectChannels';

function parseIncomingFleetTier(pkgParam: string | null, fleetParam: string | null): PilotTierKey {
  const combined = `${pkgParam || ''} ${fleetParam || ''}`.toLowerCase();
  if (combined.includes('high-density') || combined.includes('100')) return 'high-density-100';
  if (combined.includes('custom')) return 'custom';
  return 'starter-50';
}

function parseIncomingMonths(monthsParam: string | null): number {
  const n = Number(monthsParam);
  if (n === 1 || n === 2 || n === 3) return n;
  return 1;
}

export function CampaignPlanner() {
  const searchParams = useSearchParams();

  const paramFleet = searchParams.get('fleet');
  const paramPkg = searchParams.get('package');
  const paramMonths = searchParams.get('months');
  const paramCampaign = searchParams.get('campaign');
  const paramSource = searchParams.get('source');
  const paramArticle = searchParams.get('article');
  const paramRequest = searchParams.get('request');
  const paramBrand = searchParams.get('brand') || '';
  const paramEmail = searchParams.get('email') || '';

  const [fleetTier, setFleetTier] = useState<PilotTierKey>(() =>
    parseIncomingFleetTier(paramPkg, paramFleet)
  );
  const [months, setMonths] = useState<number>(() => parseIncomingMonths(paramMonths));

  useEffect(() => {
    if (paramPkg || paramFleet) {
      setFleetTier(parseIncomingFleetTier(paramPkg, paramFleet));
    }
    if (paramMonths) {
      setMonths(parseIncomingMonths(paramMonths));
    }
  }, [paramPkg, paramFleet, paramMonths]);

  const contextTag = useMemo(() => {
    if (paramRequest === 'media-kit') return 'Media Kit & Campaign Deck Request';
    if (paramCampaign) return `Inspired by Pilot: ${paramCampaign}`;
    if (paramArticle) return `From Insight: ${paramArticle}`;
    if (paramSource === 'insights') return 'From Samne Insights Hub';
    return '';
  }, [paramRequest, paramCampaign, paramArticle, paramSource]);

  const initialNotes = useMemo(() => {
    if (paramRequest === 'media-kit') {
      return 'Please share the Samne media kit, print specs, and upcoming Mumbai Western Suburbs availability.';
    }
    if (paramCampaign) {
      return `Interested in launching a pilot structured similarly to the ${paramCampaign} deployment.`;
    }
    if (paramArticle) {
      return `Following up from the article "${paramArticle}" to discuss a Mumbai Western Suburbs pilot.`;
    }
    return '';
  }, [paramRequest, paramCampaign, paramArticle]);

  const quote = calculatePilotQuote(fleetTier, months);
  const activeTier = quote.tier;
  const durationObj = CAMPAIGN_DURATIONS.find((d) => d.months === months) ?? CAMPAIGN_DURATIONS[0];
  const durationDisplay = fleetTier === 'custom' ? 'Custom Schedule' : durationObj.label;
  const tierSummaryLabel =
    fleetTier === 'custom'
      ? 'Custom Pilot (Discuss with Team)'
      : `${activeTier.label} (${quote.formattedTotal})`;

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi Samne team, I'd like to discuss a Mumbai in-auto campaign.\n\nCoverage: ${CORRIDOR_COVERAGE_LABEL}\nFleet Tier: ${tierSummaryLabel}\nDuration: ${durationDisplay}${contextTag ? `\nContext: ${contextTag}` : ''}`
  )}`;

  const mailtoUrl = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `Samne Pilot Inquiry: ${activeTier.label}`
  )}&body=${encodeURIComponent(
    `Hi Dillan & Samne team,\n\nI would like to inquire about running an in-auto campaign:\n- Coverage: ${CORRIDOR_COVERAGE_LABEL}\n- Fleet Tier: ${tierSummaryLabel}\n- Duration: ${durationDisplay}${contextTag ? `\n- Context: ${contextTag}` : ''}`
  )}`;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Configurator + Validated Enquiry Form (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          <Card variant="dark" className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-samne-border/70 pb-4">
              <div>
                <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                  Step 1 • Configure Pilot Footprint
                </span>
                <h2 className="text-heading-h2 font-bold text-samne-white mt-0.5">
                  Fleet & Duration
                </h2>
              </div>
              {contextTag && (
                <Badge variant="yellow" size="sm" dot>
                  {contextTag}
                </Badge>
              )}
            </div>

            {/* Fleet Tier */}
            <div className="space-y-2.5">
              <span className="block text-body-xs font-semibold uppercase tracking-wider text-samne-muted">
                Fleet Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group" aria-label="Fleet tier selector">
                {(Object.keys(PILOT_TIERS) as PilotTierKey[]).map((key) => {
                  const tier = PILOT_TIERS[key];
                  const active = fleetTier === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFleetTier(key)}
                      aria-pressed={active}
                      className={cn(
                        'min-h-[64px] p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                        active
                          ? 'bg-samne-yellowLight border-samne-yellow'
                          : 'bg-samne-card border-samne-border hover:border-samne-borderLight'
                      )}
                    >
                      <span className="block text-xs font-bold text-samne-white">{tier.label}</span>
                      <span className="block text-[11px] text-samne-muted mt-1">{tier.rateNote}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration */}
            {fleetTier !== 'custom' && (
              <div className="space-y-2.5">
                <span className="block text-body-xs font-semibold uppercase tracking-wider text-samne-muted">
                  Campaign Duration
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
          </Card>

          {/* Enquiry Form */}
          <ContactForm
            selectedCorridors={['Mumbai Western Suburbs']}
            fleetTierLabel={tierSummaryLabel}
            durationLabel={durationDisplay}
            contextTag={contextTag}
            initialBrand={paramBrand}
            initialEmail={paramEmail}
            initialNotes={initialNotes}
          />
        </div>

        {/* Right: Live Brief Summary & Direct Contact Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <Card variant="dark" glowing className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-samne-border">
              <Badge variant="yellow" size="sm" dot>
                Live Campaign Summary
              </Badge>
              <span className="text-body-xs font-bold text-samne-yellow">
                {quote.formattedTotal}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-body-xs uppercase tracking-wider text-samne-muted font-semibold">
                  Active Coverage
                </span>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-samne-card border border-samne-border text-body-xs font-semibold text-samne-offwhite">
                    <MapPin className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
                    Mumbai Western Suburbs
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-samne-border/70">
                <div>
                  <span className="text-body-xs text-samne-muted">Fleet Scope</span>
                  <p className="text-body-sm font-bold text-samne-white mt-0.5">{activeTier.autosLabel}</p>
                </div>
                <div>
                  <span className="text-body-xs text-samne-muted">Calculated Quote</span>
                  <p className="text-body-sm font-extrabold text-samne-yellow mt-0.5">{quote.formattedTotal}</p>
                </div>
              </div>

              <p className="text-body-xs text-samne-muted leading-relaxed">
                {activeTier.summary}
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <Button
                href={whatsappUrl}
                external
                variant="primary"
                size="md"
                fullWidth
                iconLeft={<MessageCircle className="w-4 h-4" />}
              >
                WhatsApp This Configuration
              </Button>
              <Button
                href={mailtoUrl}
                external
                variant="outline"
                size="md"
                fullWidth
                iconLeft={<Mail className="w-4 h-4 text-samne-yellow" />}
              >
                Email Pre-Filled Brief
              </Button>
            </div>
          </Card>

          <DirectChannels />
        </div>
      </div>
    </section>
  );
}
