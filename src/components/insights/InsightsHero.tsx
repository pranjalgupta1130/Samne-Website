'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Compass, QrCode } from 'lucide-react';
import { Badge } from '@/components/ui';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function InsightsHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl space-y-6"
        >
          <motion.div variants={shouldReduceMotion ? undefined : staggerItem}>
            <Badge variant="yellow" size="md" dot>
              Samne Field Notes & Insights
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Practical notes on{' '}
            <span className="text-samne-yellow">Mumbai transit & attention.</span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Field observations from running in-cabin auto-rickshaw pilots across Mumbai Western Suburbs, covering passenger dwell psychology, route reach, geotagged proof, and 50–100 auto campaigns.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-samne-border/60"
          >
            {[
              { icon: BookOpen, label: 'Grounded Field Observations' },
              { icon: Compass, label: 'Mumbai Corridor Strategy' },
              { icon: QrCode, label: 'Honest Attribution & Pilot Guides' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5 text-body-xs font-semibold text-samne-offwhite">
                  <Icon className="w-4 h-4 text-samne-yellow shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
