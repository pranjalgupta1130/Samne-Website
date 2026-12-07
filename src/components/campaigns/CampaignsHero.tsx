'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, QrCode, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function CampaignsHero() {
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
              Verified Mumbai Deployments
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Real campaigns inside{' '}
            <span className="text-samne-yellow">Mumbai&apos;s daily commute.</span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Every case study below documents inside-cabin illuminated auto-rickshaw pilots (not exterior wraps) across Bandra, Khar, Santacruz, and Andheri, detailing route execution, live tracking, geotagged installation proof, and QR scan engagement.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-samne-border/60"
          >
            {[
              { icon: MapPin, label: 'Mumbai Western Suburbs' },
              { icon: QrCode, label: 'Direct QR & Brand Recall Pilots' },
              { icon: ShieldCheck, label: 'Honest, Verified Outcomes Only' },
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
