'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, QrCode, ShieldCheck } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { SITE_CONFIG } from '@/lib/constants';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

const HERO_TRUST_PILLS = [
  { icon: Clock, label: '18–24 Min Captive Dwell' },
  { icon: ShieldCheck, label: 'Geotagged Photo Proof' },
  { icon: QrCode, label: 'Real-Time QR Telemetry' },
  { icon: MapPin, label: 'Mumbai Western Suburbs' },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-samne-border/70 bg-samne-bg bg-noise">
      {/* Subtle radial yellow ambience behind hero content */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(249, 212, 71, 0.22) 0%, rgba(5, 5, 5, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center space-y-8"
        >
          {/* Positioning Eyebrow */}
          <motion.div variants={shouldReduceMotion ? undefined : staggerItem} className="flex justify-center">
            <Badge variant="yellow" size="md" dot>
              Mumbai In-Auto Transit Network
            </Badge>
          </motion.div>

          {/* Core Headline */}
          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeInUp}
            className="text-display-2xl font-bold tracking-[-0.025em] text-samne-white"
          >
            Your brand.{' '}
            <span className="text-samne-yellow text-glow-yellow">
              Inside every rickshaw ride.
            </span>
          </motion.h1>

          {/* Value Proposition */}
          <motion.p
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="mx-auto max-w-2xl text-body-lg text-samne-muted leading-relaxed sm:text-xl"
          >
            Samne turns Mumbai’s daily auto-rickshaw commutes into an unmissable, passenger-facing medium. Launch hyperlocal campaigns with eye-level illuminated frames, geotagged installation proof, and QR scan tracking, starting from{' '}
            <span className="font-semibold text-samne-offwhite">{SITE_CONFIG.pilotHighlight.price}</span> across{' '}
            <span className="font-semibold text-samne-offwhite">25–50 autos</span>.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Button
              href="#corridor-planner"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Plan a Pilot Campaign
            </Button>
            <Button
              href="/format"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore the Format
            </Button>
          </motion.div>

          {/* Grounded Proof Strip */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerItem}
            className="pt-6 border-t border-samne-border/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left sm:text-center"
          >
            {HERO_TRUST_PILLS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center sm:justify-center gap-2.5 rounded-lg border border-samne-border/60 bg-samne-dark/80 px-3.5 py-2.5"
                >
                  <Icon className="w-4 h-4 text-samne-yellow shrink-0" aria-hidden="true" />
                  <span className="text-body-xs font-semibold text-samne-offwhite">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
