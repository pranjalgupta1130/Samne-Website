'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { Badge, Button, Card, SectionHeading } from '@/components/ui';
import { CAMPAIGNS, type Campaign } from '@/data/campaigns';
import { staggerContainer, staggerItem } from '@/lib/animations';

interface FeaturedCampaignsProps {
  campaigns?: Campaign[];
}

export function FeaturedCampaigns({ campaigns = CAMPAIGNS }: FeaturedCampaignsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Verified Field Execution"
          title="Live Mumbai pilot case studies"
          highlightedText="pilot case studies"
          description="Real physical deployments inside Mumbai auto-rickshaws, demonstrating both curiosity-driven QR engagement and high-detail luxury retail branding."
        />

        <Button
          href="/campaigns"
          variant="outline"
          size="md"
          className="self-start md:self-end shrink-0"
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          View All Campaigns
        </Button>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {campaigns.map((campaign) => (
          <motion.div key={campaign.slug} variants={shouldReduceMotion ? undefined : staggerItem}>
            <Card variant="interactive" className="h-full flex flex-col">
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-samne-bg border-b border-samne-border">
                <Image
                  src={campaign.heroImage}
                  alt={`${campaign.title} illuminated inside-cabin Mumbai auto-rickshaw display`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={
                    campaign.heroImage.startsWith('/images/')
                      ? 'object-contain transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]'
                      : 'object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105'
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-samne-card via-samne-card/20 to-transparent" />

                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                  <Badge variant="yellow" size="sm" dot>
                    {campaign.industry}
                  </Badge>
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 text-body-xs text-samne-offwhite">
                  <span className="inline-flex items-center gap-1.5 bg-samne-bg/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-samne-border/70">
                    <MapPin className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
                    {campaign.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-samne-bg/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-samne-border/70">
                    <Clock className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
                    {campaign.duration}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                    {campaign.client} • {campaign.vehicleCount}
                  </p>
                  <h3 className="text-heading-h3 font-bold text-samne-white group-hover:text-samne-yellow transition-colors">
                    {campaign.title}
                  </h3>
                  <p className="text-body-sm text-samne-muted leading-relaxed">
                    {campaign.summary}
                  </p>
                </div>

                {/* Verified Takeaways */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-samne-border/70">
                    {campaign.metrics.slice(0, 2).map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg bg-samne-dark/80 border border-samne-border/60 p-3"
                      >
                        <span className="block text-body-xs text-samne-muted">{metric.label}</span>
                        <span className="block text-heading-h4 font-extrabold text-samne-yellow mt-0.5">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {campaign.learnings.length > 0 && (
                    <div className="flex items-start gap-2.5 text-body-xs text-samne-muted bg-samne-dark/50 rounded-lg p-3 border border-samne-border/50">
                      <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{campaign.learnings[0]}</span>
                    </div>
                  )}

                  <Link
                    href="/campaigns"
                    className="inline-flex items-center justify-between w-full min-h-[44px] pt-2 text-body-sm font-semibold text-samne-offwhite hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded-md"
                  >
                    <span>Explore Campaign Breakdown</span>
                    <ArrowUpRight className="w-4 h-4 text-samne-yellow transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
