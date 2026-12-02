'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { Badge, Card, SectionHeading } from '@/components/ui';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { cn } from '@/lib/utils';

const VERIFIED_METRICS = [
  {
    value: '800+',
    label: 'Organic QR Scans',
    detail: 'Recorded during the initial Stuck in Traffic commuter pilot',
  },
  {
    value: '18–24 Min',
    label: 'Captive Dwell Time',
    detail: 'Unbroken passenger attention inside a typical Mumbai ride',
  },
  {
    value: '50 Autos',
    label: 'Pilot Fleet Tested',
    detail: 'Active hyperlocal cluster validation across suburban corridors',
  },
  {
    value: '100%',
    label: 'Sole Cabin Share of Voice',
    detail: 'Zero competing banners inside the passenger cabin during the ride',
  },
];

const COMPARISON_COLUMNS = [
  {
    format: 'Roadside Hoardings',
    tag: 'Traditional Outdoor',
    highlighted: false,
    dwellTime: '2–3 Seconds',
    viewingDistance: '30–80 Meters (Passing Traffic)',
    clutter: 'High (surrounded by signage & buildings)',
    attribution: 'Estimated traffic counts only',
    bullets: [
      { ok: false, text: 'Fleeting glance at traffic speed' },
      { ok: false, text: 'High citywide spend & spill' },
      { ok: false, text: 'No direct QR scan feasibility' },
    ],
  },
  {
    format: 'Digital & Social Feeds',
    tag: 'Mobile Screens',
    highlighted: false,
    dwellTime: '< 1.5 Seconds',
    viewingDistance: 'Hand-held (High Scroll Speed)',
    clutter: 'Extreme (ad fatigue & skip buttons)',
    attribution: 'Clicks & impressions (often bot-prone)',
    bullets: [
      { ok: false, text: 'Instant skip & ad-blocker attrition' },
      { ok: false, text: 'Rising CPMs across urban audiences' },
      { ok: false, text: 'Weak physical local memory' },
    ],
  },
  {
    format: 'Samne In-Auto Frame',
    tag: 'Recommended Medium',
    highlighted: true,
    dwellTime: '18–24 Minutes',
    viewingDistance: '~0.5 Meters (Eye-Level Cabin)',
    clutter: 'Zero (sole ad inside passenger cabin)',
    attribution: 'Geotagged proof + UTM QR scan telemetry',
    bullets: [
      { ok: true, text: 'Uninterrupted captive ride attention' },
      { ok: true, text: 'Hyperlocal Mumbai corridor precision' },
      { ok: true, text: 'Illuminated clarity day and night' },
    ],
  },
];

export function DwellTimeMetrics() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 bg-samne-dark/50 border-y border-samne-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Verified Key Metrics Strip */}
        <div className="space-y-8">
          <SectionHeading
            align="center"
            eyebrow="Verified Ground Metrics"
            title="Real attention, not inflated impressions"
            highlightedText="Real attention"
            description="Every figure reflects verified Mumbai pilot operations, with no fabricated reach multipliers or proxy vanity metrics."
          />

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {VERIFIED_METRICS.map((metric) => (
              <motion.div key={metric.label} variants={shouldReduceMotion ? undefined : staggerItem}>
                <Card variant="default" className="p-6 h-full flex flex-col justify-between space-y-3">
                  <div>
                    <span className="block text-display-lg font-bold text-samne-yellow tracking-tight">
                      {metric.value}
                    </span>
                    <span className="block text-heading-h4 font-bold text-samne-white mt-1">
                      {metric.label}
                    </span>
                  </div>
                  <p className="text-body-xs text-samne-muted leading-relaxed">
                    {metric.detail}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Part 2: Captive Dwell-Time Comparison */}
        <div className="space-y-8">
          <SectionHeading
            align="center"
            eyebrow="Attention Economics"
            title="Why inside the rickshaw beats roadside clutter"
            highlightedText="beats roadside clutter"
            description="Compare Samne's 18–24 minute captive commute window against fleeting outdoor billboards and skipped digital feeds."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {COMPARISON_COLUMNS.map((col) => (
              <Card
                key={col.format}
                variant={col.highlighted ? 'feature' : 'dark'}
                glowing={col.highlighted}
                className={cn(
                  'p-6 sm:p-8 flex flex-col justify-between space-y-6',
                  col.highlighted ? 'bg-samne-card' : 'bg-samne-dark/90'
                )}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={col.highlighted ? 'yellow' : 'outline'} size="sm" dot={col.highlighted}>
                      {col.tag}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-heading-h3 font-bold text-samne-white">
                      {col.format}
                    </h3>
                    <div className="mt-3 pt-3 border-t border-samne-border/70">
                      <span className="text-body-xs uppercase tracking-wider text-samne-muted font-semibold">
                        Typical Attention Window
                      </span>
                      <p
                        className={cn(
                          'text-heading-h2 font-bold mt-0.5',
                          col.highlighted ? 'text-samne-yellow' : 'text-samne-offwhite'
                        )}
                      >
                        {col.dwellTime}
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-3 text-body-xs border-t border-samne-border/60 pt-4">
                    <div>
                      <dt className="text-samne-muted font-medium">Viewing Distance</dt>
                      <dd className="text-samne-offwhite font-semibold mt-0.5">{col.viewingDistance}</dd>
                    </div>
                    <div>
                      <dt className="text-samne-muted font-medium">Ad Environment</dt>
                      <dd className="text-samne-offwhite font-semibold mt-0.5">{col.clutter}</dd>
                    </div>
                    <div>
                      <dt className="text-samne-muted font-medium">Verification</dt>
                      <dd className="text-samne-offwhite font-semibold mt-0.5">{col.attribution}</dd>
                    </div>
                  </dl>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-samne-border/70">
                  {col.bullets.map((item) => (
                    <li key={item.text} className="flex items-start gap-2.5 text-body-xs">
                      {item.ok ? (
                        <Check className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Minus className="w-4 h-4 text-samne-muted shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className={item.ok ? 'text-samne-offwhite font-medium' : 'text-samne-muted'}>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
