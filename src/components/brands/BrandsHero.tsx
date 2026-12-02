'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, Eye, QrCode, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

const VALUE_PILLARS = [
  {
    icon: Clock,
    metric: '18–24 Min',
    label: 'Captive Ride Dwell Time',
    detail: 'Unbroken passenger attention inside the auto cabin, far longer than a 2–3 second highway billboard glance.',
  },
  {
    icon: Eye,
    metric: 'Eye-Level',
    label: 'Inside-Cabin Placement',
    detail: 'Mounted directly facing seated passengers at roughly 0.5m reading distance, not exterior auto wraps or rear stickers.',
  },
  {
    icon: ShieldCheck,
    metric: 'Geotagged',
    label: 'Verified Photo Proof',
    detail: 'Timestamped, geotagged deployment photos plus transparent UTM QR scan counts across your active cluster.',
  },
  {
    icon: QrCode,
    metric: 'QR Telemetry',
    label: 'Direct Scan Attribution',
    detail: 'Measure real commuter engagement with UTM-tagged QR codes across Mumbai Western Suburbs.',
  },
];

export function BrandsHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[700px] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(249, 212, 71, 0.25) 0%, rgba(5, 5, 5, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 space-y-12">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl space-y-6"
        >
          <motion.div variants={shouldReduceMotion ? undefined : staggerItem}>
            <Badge variant="yellow" size="md" dot>
              For Brand Marketers & Media Buyers
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            High-dwell hyperlocal reach{' '}
            <span className="text-samne-yellow">inside Mumbai’s daily commute.</span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Stop paying for 2-second roadside glances or skipped mobile feeds. Samne places illuminated, passenger-facing frames directly inside Mumbai auto-rickshaws, combining intimate storytelling, QR attribution, and geotagged proof starting around{' '}
            <span className="font-semibold text-samne-offwhite">{SITE_CONFIG.pilotHighlight.price}</span>.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Plan a Pilot Campaign
            </Button>
            <Button href="/campaigns" variant="outline" size="lg">
              Inspect Verified Case Studies
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-samne-border/60">
          {VALUE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} variant="dark" className="p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-heading-h3 font-bold text-samne-yellow">
                    {item.metric}
                  </span>
                  <Icon className="w-5 h-5 text-samne-yellow shrink-0" aria-hidden="true" />
                </div>
                <h2 className="text-body-sm font-bold text-samne-white">{item.label}</h2>
                <p className="text-body-xs text-samne-muted leading-relaxed">{item.detail}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
