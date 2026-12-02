'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function FormatHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(249, 212, 71, 0.25) 0%, rgba(5, 5, 5, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl space-y-6"
        >
          <motion.div variants={shouldReduceMotion ? undefined : staggerItem}>
            <Badge variant="yellow" size="md" dot>
              In-Cabin Illuminated Medium
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Built for the{' '}
            <span className="text-samne-yellow">inside of the ride,</span> not passing traffic.
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Unlike exterior auto-rickshaw hoods and rear stickers that fade in monsoon weather and compete with street clutter, Samne installs protected, edge-lit advertising frames directly inside the cabin at passenger eye level for the entire commute.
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
              Start a 50-Auto Pilot
            </Button>
            <Button href="/campaigns" variant="outline" size="lg">
              See Real Mumbai Pilots
            </Button>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-6 border-t border-samne-border/60 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {[
              { icon: Layers, text: 'Interior Partition Mount (Not Exterior Wrap)' },
              { icon: Sparkles, text: '24/7 Backlit Edge Illumination' },
              { icon: ShieldCheck, text: 'Geotagged Deployment Photo Audits' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-2.5 text-body-xs font-semibold text-samne-offwhite">
                  <Icon className="w-4 h-4 text-samne-yellow shrink-0" aria-hidden="true" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
