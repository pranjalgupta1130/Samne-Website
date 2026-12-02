'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sun, Moon, Eye, QrCode, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Badge, Button, Card, IconBox, SectionHeading } from '@/components/ui';
import { cn } from '@/lib/utils';

type LightingMode = 'day' | 'night';
type SampleCreativeId = 'stuck-in-traffic' | 'mk-ghare';

interface CreativeSample {
  id: SampleCreativeId;
  label: string;
  brandTag: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  corridorNote: string;
  proofBadge: string;
}

const CREATIVE_SAMPLES: Record<SampleCreativeId, CreativeSample> = {
  'stuck-in-traffic': {
    id: 'stuck-in-traffic',
    label: 'Stuck in Traffic? (Pilot)',
    brandTag: 'SAMNE PROPRIETARY PILOT',
    headline: 'Stuck in traffic?',
    subline: 'Meet the Rickshaw Gods. Scan below while you ride through Mumbai Western Suburbs.',
    ctaLabel: 'SCAN QR • 800+ SCANS LOGGED',
    corridorNote: '50 Auto-Rickshaws • 30-Day Pilot',
    proofBadge: 'Curiosity QR Engagement',
  },
  'mk-ghare': {
    id: 'mk-ghare',
    label: 'M K Ghare Jewellers',
    brandTag: 'M K GHARE × SAMNE',
    headline: 'Heritage craftsmanship, up close.',
    subline: 'Explore the new festive & bridal jewellery collection along Western Retail corridors.',
    ctaLabel: 'VISIT SHOWROOM • MUMBAI WESTERN SUBURBS',
    corridorNote: 'Targeted Retail Cluster • Illuminated 24/7',
    proofBadge: 'High-Detail Retail Print',
  },
};

const CABIN_SPECS = [
  {
    icon: Eye,
    title: 'Eye-Level Passenger Placement',
    description:
      'Mounted directly on the interior partition facing seated passengers at an intimate ~0.5m reading distance, impossible to scroll past or miss.',
  },
  {
    icon: Sparkles,
    title: 'Edge-Lit Day & Night Clarity',
    description:
      'Backlit diffusion keeps typography and product details legible in harsh noon glare and turns every evening ride into a glowing focal point.',
  },
  {
    icon: QrCode,
    title: 'Direct QR Scan Attribution',
    description:
      'With 18–24 minutes of captive ride time and phones already in hand, commuters naturally scan contextual QR codes during traffic pauses.',
  },
  {
    icon: ShieldCheck,
    title: 'Geotagged Installation Proof',
    description:
      'Every pilot includes timestamped and geotagged vehicle deployment photos so your marketing team verifies physical execution across clusters.',
  },
];

export function FormatVisualizer() {
  const [lightingMode, setLightingMode] = useState<LightingMode>('night');
  const [selectedSample, setSelectedSample] = useState<SampleCreativeId>('stuck-in-traffic');
  const shouldReduceMotion = useReducedMotion();

  const activeCreative = CREATIVE_SAMPLES[selectedSample];
  const isNight = lightingMode === 'night';

  return (
    <section
      id="format-visualizer"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Interactive Cabin Preview"
          title="Inside the passenger's direct line of sight"
          highlightedText="direct line of sight"
          description="Toggle between daytime transit and evening illuminated rides, and switch creative placements to see how Samne frames command attention inside the cabin."
        />

        {/* Lighting Mode Toggle */}
        <div
          className="inline-flex p-1 rounded-lg bg-samne-dark border border-samne-border self-start lg:self-end"
          role="group"
          aria-label="Cabin lighting simulation mode"
        >
          <button
            type="button"
            onClick={() => setLightingMode('day')}
            aria-pressed={!isNight}
            className={cn(
              'min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
              !isNight
                ? 'bg-samne-yellow text-samne-bg shadow-glow-sm'
                : 'text-samne-muted hover:text-samne-white'
            )}
          >
            <Sun className="w-4 h-4" aria-hidden="true" />
            <span>Daytime Ride</span>
          </button>
          <button
            type="button"
            onClick={() => setLightingMode('night')}
            aria-pressed={isNight}
            className={cn(
              'min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
              isNight
                ? 'bg-samne-yellow text-samne-bg shadow-glow-sm'
                : 'text-samne-muted hover:text-samne-white'
            )}
          >
            <Moon className="w-4 h-4" aria-hidden="true" />
            <span>Night Illuminated</span>
          </button>
        </div>
      </div>

      {/* Main Split Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Auto-Rickshaw Cabin Mockup Stage (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-samne-border bg-samne-dark p-5 sm:p-8 relative overflow-hidden">
          {/* Simulated Cabin Roof Canopy & Ambient Environment */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-samne-border/70">
            <div className="flex items-center gap-2">
              <Badge variant="yellow" size="sm" dot>
                {isNight ? '7 PM – 11 PM Peak Glow' : 'Daylight High-Contrast Print'}
              </Badge>
              <span className="text-body-xs text-samne-muted hidden sm:inline">
                Viewing distance: ~0.5 meters
              </span>
            </div>

            {/* Creative Switcher */}
            <div className="flex items-center gap-2" role="group" aria-label="Sample ad creative selector">
              {(Object.keys(CREATIVE_SAMPLES) as SampleCreativeId[]).map((key) => {
                const sample = CREATIVE_SAMPLES[key];
                const active = selectedSample === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSample(key)}
                    aria-pressed={active}
                    className={cn(
                      'min-h-[44px] px-3 py-1.5 rounded-md text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                      active
                        ? 'border-samne-yellow bg-samne-yellowLight text-samne-yellow'
                        : 'border-samne-border bg-samne-card text-samne-muted hover:text-samne-white hover:border-samne-borderLight'
                    )}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cabin Interior Viewport */}
          <div
            className={cn(
              'my-6 rounded-xl border p-5 sm:p-8 transition-colors duration-500 relative overflow-hidden flex flex-col items-center justify-center min-h-[380px]',
              isNight
                ? 'bg-samne-bg border-samne-border'
                : 'bg-samne-card border-samne-borderLight'
            )}
          >
            {/* Subtle Rickshaw Canopy Bars */}
            <div
              className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/80 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="w-full max-w-sm flex items-center justify-between text-[11px] uppercase tracking-widest text-samne-muted mb-4 px-1"
              aria-hidden="true"
            >
              <span>Driver Partition</span>
              <span>Passenger Eye-Level</span>
            </div>

            {/* Illuminated In-Cabin Frame */}
            <div
              className={cn(
                'relative w-full max-w-sm rounded-xl p-2 transition-all duration-500',
                isNight
                  ? 'bg-samne-bg border-2 border-samne-yellow shadow-glow-lg'
                  : 'bg-samne-card border-2 border-samne-borderLight shadow-card'
              )}
            >
              {/* Frame Inner Poster Surface */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedSample}-${lightingMode}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    'rounded-lg p-6 sm:p-7 flex flex-col justify-between min-h-[270px] transition-colors duration-300',
                    isNight
                      ? 'bg-samne-dark text-samne-white'
                      : 'bg-samne-offwhite text-samne-bg'
                  )}
                >
                  {/* Top Brand Tag */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded',
                        isNight
                          ? 'bg-samne-yellow text-samne-bg'
                          : 'bg-samne-bg text-samne-yellow'
                      )}
                    >
                      {activeCreative.brandTag}
                    </span>
                    <span
                      className={cn(
                        'text-[11px] font-semibold',
                        isNight ? 'text-samne-yellow' : 'text-samne-bg/80'
                      )}
                    >
                      {activeCreative.proofBadge}
                    </span>
                  </div>

                  {/* Poster Main Copy */}
                  <div className="my-5 space-y-2.5">
                    <h3
                      className={cn(
                        'text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight',
                        isNight ? 'text-samne-white' : 'text-samne-bg'
                      )}
                    >
                      {activeCreative.headline}
                    </h3>
                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        isNight ? 'text-samne-muted' : 'text-samne-dark/80 font-medium'
                      )}
                    >
                      {activeCreative.subline}
                    </p>
                  </div>

                  {/* Bottom QR Action Box */}
                  <div
                    className={cn(
                      'pt-4 border-t flex items-center justify-between gap-3',
                      isNight ? 'border-samne-border' : 'border-samne-bg/15'
                    )}
                  >
                    <div className="space-y-0.5">
                      <span
                        className={cn(
                          'block text-xs font-extrabold tracking-wide',
                          isNight ? 'text-samne-yellow' : 'text-samne-bg'
                        )}
                      >
                        {activeCreative.ctaLabel}
                      </span>
                      <span
                        className={cn(
                          'block text-[11px]',
                          isNight ? 'text-samne-muted' : 'text-samne-bg/70'
                        )}
                      >
                        {activeCreative.corridorNote}
                      </span>
                    </div>

                    {/* Stylized QR Square */}
                    <div
                      className={cn(
                        'w-12 h-12 rounded-md p-1.5 shrink-0 flex items-center justify-center border',
                        isNight
                          ? 'bg-samne-white text-samne-bg border-samne-yellow'
                          : 'bg-samne-bg text-samne-yellow border-samne-bg'
                      )}
                      aria-hidden="true"
                    >
                      <QrCode className="w-8 h-8" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Caption Footer inside Stage */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-body-xs text-samne-muted">
            <span>
              Interactive cabin representation based on Samne’s Mumbai backlit frame deployments.
            </span>
            <LinkInlineToFormat />
          </div>

          {/* Authentic In-Auto Cabin Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-samne-border bg-samne-bg overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-samne-bg">
                <Image
                  src="/images/stuck-in-traffic-cabin.jpg"
                  alt="Inside Mumbai auto-rickshaw cabin displaying illuminated Stuck in traffic? ad frame and QR code"
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-contain"
                />
              </div>
              <p className="px-3 py-2 text-[11px] text-samne-muted border-t border-samne-border/60">
                50-auto Mumbai pilot deployment (passenger view)
              </p>
            </div>
            <div className="rounded-xl border border-samne-border bg-samne-bg overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-samne-bg">
                <Image
                  src="/images/your-ad-here-cabin.jpg"
                  alt="Passenger-facing Samne backlit frame mounted behind the rickshaw driver seat"
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-contain"
                />
              </div>
              <p className="px-3 py-2 text-[11px] text-samne-muted border-t border-samne-border/60">
                Standard eye-level mount inside open Mumbai rickshaws
              </p>
            </div>
          </div>
        </div>

        {/* Right: Practical Placement & Hardware Specs (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {CABIN_SPECS.map((spec) => {
            const Icon = spec.icon;
            return (
              <Card key={spec.title} variant="feature" className="p-5 sm:p-6 flex items-start gap-4">
                <IconBox size="md" variant="yellow">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </IconBox>
                <div className="space-y-1.5">
                  <h3 className="text-heading-h4 font-bold text-samne-white group-hover:text-samne-yellow transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-body-sm text-samne-muted leading-relaxed">
                    {spec.description}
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

function LinkInlineToFormat() {
  return (
    <Button
      href="/format"
      variant="link"
      size="md"
      className="self-start sm:self-auto shrink-0 min-h-[44px] px-1"
      iconRight={<ArrowRight className="w-3.5 h-3.5" />}
    >
      Full format specs
    </Button>
  );
}
