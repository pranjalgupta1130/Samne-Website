'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function ContactHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl space-y-5"
        >
          <motion.div variants={shouldReduceMotion ? undefined : staggerItem}>
            <Badge variant="yellow" size="md" dot>
              Mumbai Pilot & B2B Inquiries
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Plan your Mumbai{' '}
            <span className="text-samne-yellow">in-auto campaign.</span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Samne provides inside-cabin illuminated auto-rickshaw advertising (not exterior transit wraps) across Bandra, Khar, Santacruz, and Andheri in Mumbai&apos;s Western Suburbs. Standard 50 and 100 auto pilots include frame installation, illumination, live tracking, geotagged proof, and QR scan tracking; custom fleet sizes or multi-month schedules are scoped directly with Dillan Kacheria (Founder, Samne).
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-samne-border/60"
          >
            {[
              { icon: MapPin, label: 'Mumbai Western Suburbs' },
              { icon: ShieldCheck, label: 'Geotagged Photo Proof + QR Telemetry' },
              { icon: MessageCircle, label: 'Dillan Kacheria, Founder, Samne' },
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
