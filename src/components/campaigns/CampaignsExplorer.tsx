'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CAMPAIGNS, Campaign } from '@/data/campaigns';
import { Badge, Button, Card } from '@/components/ui';
import { cn } from '@/lib/utils';

interface CampaignsExplorerProps {
  campaigns?: Campaign[];
}

export function CampaignsExplorer({ campaigns = CAMPAIGNS }: CampaignsExplorerProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(campaigns[0]?.slug ?? null);

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {campaigns.length === 0 ? (
        <Card variant="dark" className="p-8 text-center space-y-2">
          <p className="text-heading-h4 font-bold text-samne-white">No active case studies</p>
          <p className="text-body-sm text-samne-muted">
            Publish a campaign case study from the Samne official portal to feature it here.
          </p>
        </Card>
      ) : (
        <div className="space-y-8">
          {campaigns.map((campaign) => (
            <CaseStudyItem
              key={campaign.slug}
              campaign={campaign}
              isExpanded={expandedSlug === campaign.slug}
              onToggle={() =>
                setExpandedSlug((prev) => (prev === campaign.slug ? null : campaign.slug))
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

interface CaseStudyItemProps {
  campaign: Campaign;
  isExpanded: boolean;
  onToggle: () => void;
}

function CaseStudyItem({ campaign, isExpanded, onToggle }: CaseStudyItemProps) {
  const contactUrl = `/contact?campaign=${encodeURIComponent(campaign.slug)}`;

  return (
    <Card variant="default" className="overflow-hidden border-samne-border">
      {/* Top Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-samne-bg border-b lg:border-b-0 lg:border-r border-samne-border">
          <Image
            src={campaign.heroImage}
            alt={`${campaign.title} inside Mumbai auto-rickshaw illuminated frame`}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className={campaign.heroImage.startsWith('/images/') ? 'object-contain' : 'object-cover'}
          />
          {!campaign.heroImage.startsWith('/images/') && (
            <div className="absolute inset-0 bg-gradient-to-t from-samne-bg via-samne-bg/30 to-transparent" />
          )}

          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <Badge variant="yellow" size="sm" dot>
              {campaign.status}
            </Badge>
            <Badge variant="dark" size="sm">
              {campaign.formatTag}
            </Badge>
          </div>

          <div className="absolute bottom-4 left-4 right-4 space-y-1.5 text-body-xs text-samne-offwhite">
            <div className="inline-flex items-center gap-1.5 bg-samne-bg/90 px-2.5 py-1 rounded border border-samne-border/70">
              <MapPin className="w-3.5 h-3.5 text-samne-yellow shrink-0" aria-hidden="true" />
              <span>{campaign.location}</span>
            </div>
          </div>
        </div>

        {/* Summary & Key Metrics */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
              <span>{campaign.client}</span>
              <span className="inline-flex items-center gap-1 text-samne-muted">
                <Clock className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
                {campaign.vehicleCount} • {campaign.duration}
              </span>
            </div>

            <h2 className="text-heading-h2 font-bold text-samne-white">
              {campaign.title}
            </h2>

            <p className="text-body-sm text-samne-muted leading-relaxed">
              {campaign.summary}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {campaign.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg bg-samne-dark border border-samne-border/80 p-3.5 flex flex-col justify-between"
              >
                <div>
                  <span className="block text-body-xs text-samne-muted">{metric.label}</span>
                  <span className="block text-heading-h4 font-extrabold text-samne-yellow mt-0.5">
                    {metric.value}
                  </span>
                  <span className="block text-[11px] text-samne-muted mt-1 leading-snug">
                    {metric.description}
                  </span>
                </div>
                {metric.href && (
                  <a
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-2 text-body-xs font-bold text-samne-yellow hover:underline min-h-[36px]"
                  >
                    <span>{metric.linkLabel || 'View Post'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Action Controls */}
          <div className="pt-4 border-t border-samne-border/70 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2 rounded-lg bg-samne-dark border border-samne-border hover:border-samne-yellow text-body-sm font-semibold text-samne-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
            >
              <span>{isExpanded ? 'Hide Full Breakdown' : 'Expand Full Breakdown'}</span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-samne-yellow transition-transform duration-200',
                  isExpanded && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button href={`/campaigns/${campaign.slug}`} variant="outline" size="md" iconRight={<ArrowUpRight className="w-4 h-4" />}>
                Dedicated Page
              </Button>
              <Button href={contactUrl} variant="primary" size="md" iconRight={<ArrowRight className="w-4 h-4" />}>
                Launch Similar Pilot
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Structured Breakdown (kept in SSR DOM for search & AI extraction) */}
      <div
        aria-hidden={!isExpanded}
        className={cn(
          'border-t border-samne-border bg-samne-dark/70 p-6 sm:p-8 space-y-6',
          !isExpanded && 'hidden'
        )}
      >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                Campaign Context & Target Audience
              </h3>
              <p className="text-body-sm text-samne-offwhite font-medium leading-relaxed">
                {campaign.objective}
              </p>
              <p className="text-body-xs text-samne-muted leading-relaxed flex items-start gap-2 pt-1">
                <Users className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                <span>{campaign.targetAudience}</span>
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                In-Cabin Execution & Verification
              </h3>
              <p className="text-body-sm text-samne-muted leading-relaxed">
                {campaign.execution}
              </p>
              <p className="text-body-xs text-samne-offwhite leading-relaxed flex items-start gap-2 pt-1">
                <ShieldCheck className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                <span>{campaign.challenge}</span>
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-samne-border/60">
            <h3 className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow mb-3">
              Key Campaign Learnings
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {campaign.learnings.map((learning) => (
                <li key={learning} className="flex items-start gap-2.5 text-body-xs text-samne-offwhite leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
      </div>
    </Card>
  );
}
