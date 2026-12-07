'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[660px] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(249, 212, 71, 0.24) 0%, rgba(5, 5, 5, 0) 70%)',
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
              About Samne • Mumbai
            </Badge>
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-xl sm:text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Built on Mumbai streets to earn{' '}
            <span className="text-samne-yellow">real passenger attention.</span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="max-w-2xl text-body-lg text-samne-muted leading-relaxed"
          >
            Samne is a Mumbai transit media company focused on inside-cabin illuminated auto-rickshaw advertising (not exterior transit wraps) across Bandra, Khar, Santacruz, and Andheri. Instead of selling vague roadside impression estimates, we run 50 and 100 auto pilots backed by live tracking, geotagged installation proof, and QR scan engagement.
          </motion.p>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <Button
              href="/campaigns"
              variant="primary"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              See Live Pilot Results
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Talk to Our Team
            </Button>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-6 border-t border-samne-border/60 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {[
              { icon: MapPin, label: 'Bootstrapped in Mumbai Western Suburbs' },
              { icon: ShieldCheck, label: 'Geotagged Proof & Honest Reporting' },
              { icon: Users, label: 'Driver-First Revenue Sharing Model' },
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
