'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sun, Moon, QrCode, CheckCircle2 } from 'lucide-react';
import { Badge, Card, SectionHeading } from '@/components/ui';
import { cn } from '@/lib/utils';

type VisibilityState = 'day' | 'night';

const MODE_DETAILS: Record<
  VisibilityState,
  {
    badge: string;
    title: string;
    summary: string;
    observations: string[];
    ambientNote: string;
  }
> = {
  day: {
    badge: 'Daytime Commutes (8 AM – 6 PM)',
    title: 'Glare-balanced print legibility in harsh sunlight',
    summary:
      'Mumbai auto-rickshaws have open sides, exposing standard glossy posters to direct reflections. Samne pairs diffused backlit film with balanced contrast so brand colors and QR codes remain crisp without washout.',
    observations: [
      'Matte-diffused protective cover prevents direct sunlight glare.',
      'Reaches office commuters, college students, and daytime retail shoppers.',
      'High-contrast typography remains scannable from any passenger seat position.',
    ],
    ambientNote: 'Natural daylight cabin environment • Crisp print contrast',
  },
  night: {
    badge: 'Evening & Night Rides (7 PM – 11 PM)',
    title: 'Warm edge-lit prominence when street light drops',
    summary:
      'Conventional outdoor hoardings without dedicated floodlights disappear after sundown. Inside a dim evening rickshaw cabin, Samne’s edge-lit frame illuminates softly, creating an unmistakable focal anchor without blinding the passenger.',
    observations: [
      'In the Stuck in Traffic pilot, over 52% of QR scans occurred between 7 PM and 11 PM.',
      'Even illumination preserves fine artwork detail, critical for luxury categories like M K Ghare Jewellers.',
      'Turns evening gridlock across Mumbai Western Suburbs into active brand engagement.',
    ],
    ambientNote: 'Backlit edge illumination active • Verified evening peak scan window',
  },
};

export function DayNightVisibilitySection() {
  const [mode, setMode] = useState<VisibilityState>('night');
  const shouldReduceMotion = useReducedMotion();
  const active = MODE_DETAILS[mode];
  const isNight = mode === 'night';

  return (
    <section className="py-16 sm:py-24 bg-samne-dark/50 border-y border-samne-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="24/7 Legibility"
            title="Daylight contrast meets nighttime glow"
            highlightedText="nighttime glow"
            description="Switch between daytime and evening transit conditions to inspect how the frame maintains constant visual clarity."
          />

          <div
            className="inline-flex p-1 rounded-lg bg-samne-bg border border-samne-border self-start lg:self-end"
            role="group"
            aria-label="Day and Night visibility simulator"
          >
            <button
              type="button"
              onClick={() => setMode('day')}
              aria-pressed={!isNight}
              className={cn(
                'min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                !isNight
                  ? 'bg-samne-yellow text-samne-bg shadow-glow-sm'
                  : 'text-samne-muted hover:text-samne-white'
              )}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Daytime Mode</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('night')}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Simulated Frame Stage */}
          <div className="lg:col-span-6">
            <div
              className={cn(
                'rounded-2xl border p-6 sm:p-10 transition-colors duration-500 flex flex-col items-center justify-center min-h-[360px]',
                isNight ? 'bg-samne-bg border-samne-border' : 'bg-samne-card border-samne-borderLight'
              )}
            >
              <div
                className={cn(
                  'w-full max-w-sm rounded-xl p-2 transition-all duration-500',
                  isNight
                    ? 'bg-samne-bg border-2 border-samne-yellow shadow-glow-lg'
                    : 'bg-samne-dark border-2 border-samne-borderLight shadow-card'
                )}
              >
                <div
                  className={cn(
                    'rounded-lg p-6 space-y-5 transition-colors duration-300',
                    isNight ? 'bg-samne-dark text-samne-white' : 'bg-samne-offwhite text-samne-bg'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded',
                        isNight ? 'bg-samne-yellow text-samne-bg' : 'bg-samne-bg text-samne-yellow'
                      )}
                    >
                      {isNight ? 'BACKLIT ACTIVE' : 'DAYLIGHT DIFFUSED'}
                    </span>
                    <span className={cn('text-xs font-bold', isNight ? 'text-samne-yellow' : 'text-samne-bg')}>
                      0.5m Sightline
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p
                      className={cn(
                        'text-2xl font-extrabold tracking-tight',
                        isNight ? 'text-samne-white' : 'text-samne-bg'
                      )}
                    >
                      Your Brand Here.
                    </p>
                    <p className={cn('text-sm leading-relaxed', isNight ? 'text-samne-muted' : 'text-samne-dark/80')}>
                      Clear headline, crisp product visual, and a scannable call-to-action built for captive transit rides.
                    </p>
                  </div>

                  <div
                    className={cn(
                      'pt-4 border-t flex items-center justify-between gap-3',
                      isNight ? 'border-samne-border' : 'border-samne-bg/15'
                    )}
                  >
                    <span className={cn('text-xs font-extrabold', isNight ? 'text-samne-yellow' : 'text-samne-bg')}>
                      SCAN FOR OFFER • UTM TRACKED
                    </span>
                    <div
                      className={cn(
                        'w-11 h-11 rounded flex items-center justify-center border',
                        isNight ? 'bg-samne-white text-samne-bg border-samne-yellow' : 'bg-samne-bg text-samne-yellow border-samne-bg'
                      )}
                      aria-hidden="true"
                    >
                      <QrCode className="w-7 h-7" />
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-body-xs text-samne-muted text-center">{active.ambientNote}</p>
            </div>
          </div>

          {/* Mode Explanation */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <Card variant="feature" className="space-y-6">
                  <Badge variant="yellow" size="sm" dot>
                    {active.badge}
                  </Badge>

                  <div className="space-y-3">
                    <h3 className="text-heading-h2 font-bold text-samne-white">
                      {active.title}
                    </h3>
                    <p className="text-body-md text-samne-muted leading-relaxed">
                      {active.summary}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-4 border-t border-samne-border/70">
                    {active.observations.map((obs) => (
                      <li key={obs} className="flex items-start gap-3 text-body-sm text-samne-offwhite">
                        <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-1" aria-hidden="true" />
                        <span>{obs}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Authentic Side-by-Side Field Comparison */}
        <div className="mt-10 rounded-2xl border border-samne-border bg-samne-bg p-3 sm:p-5">
          <div className="relative w-full overflow-hidden rounded-xl bg-samne-bg">
            <Image
              src="/images/day-night-coverage.jpg"
              alt="Side-by-side in-rickshaw photo comparison showing Samne's yellow backlit frame visibility during daylight rides and illuminated nighttime rides"
              width={1024}
              height={467}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
          <p className="mt-3 text-body-xs text-samne-muted text-center">
            Actual Mumbai rickshaw cabin lighting test contrasting daytime diffusion and backlit evening illumination.
          </p>
        </div>
      </div>
    </section>
  );
}
