import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import Link from 'next/link';
import { getCampaignBySlug } from '@/lib/campaigns-store';
import { INSIGHTS } from '@/data/insights';
import { Badge, Breadcrumbs, Button, Card } from '@/components/ui';

import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const campaign = await getCampaignBySlug(params.slug);
  if (!campaign) {
    return { title: 'Campaign Not Found | Samne' };
  }
  return buildPageMetadata({
    title: `${campaign.title} | Samne`,
    description: campaign.summary.slice(0, 155),
    path: `/campaigns/${campaign.slug}`,
    absoluteTitle: true,
    image: campaign.heroImage,
  });
}

export default async function CampaignDetailPage({ params }: { params: { slug: string } }) {
  const campaign = await getCampaignBySlug(params.slug);

  if (!campaign) {
    notFound();
  }

  const contactUrl = `/contact?corridors=${encodeURIComponent(campaign.corridorTag)}&campaign=${encodeURIComponent(campaign.slug)}`;
  const relatedInsights = INSIGHTS.slice(0, 2);

  return (
    <div className="bg-samne-bg text-samne-offwhite py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Breadcrumbs & Back Link */}
      <div className="flex flex-col gap-3">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Campaigns', path: '/campaigns' },
            { name: campaign.title, path: `/campaigns/${campaign.slug}` },
          ]}
        />
        <div>
          <Button href="/campaigns" variant="ghost" size="md" iconLeft={<ArrowLeft className="w-4 h-4" />}>
            Back to All Campaigns
          </Button>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="yellow" size="md" dot>
            {campaign.status}
          </Badge>
          <Badge variant="outline" size="md">
            {campaign.industry}
          </Badge>
        </div>

        <h1 className="text-display-xl font-extrabold tracking-tight text-samne-white">
          {campaign.title}
        </h1>

        <p className="text-body-lg text-samne-muted leading-relaxed">
          {campaign.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2 text-body-xs text-samne-offwhite">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-samne-dark border border-samne-border">
            <MapPin className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
            {campaign.location}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-samne-dark border border-samne-border">
            <Clock className="w-4 h-4 text-samne-yellow" aria-hidden="true" />
            {campaign.vehicleCount} • {campaign.duration}
          </span>
        </div>
      </div>

      {/* Direct Campaign Summary */}
      <Card variant="dark" className="p-5 sm:p-6 border-samne-border/80 bg-samne-dark/70 space-y-1.5">
        <h2 className="text-body-xs font-bold uppercase tracking-wider text-samne-yellow">
          Campaign Summary
        </h2>
        <p className="text-body-sm text-samne-offwhite leading-relaxed">
          {campaign.client} deployed {campaign.vehicleCount} across {campaign.location} for {campaign.duration} using Samne inside-cabin illuminated frames (not exterior wraps). {campaign.summary}
        </p>
      </Card>

      {/* Hero Visual */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-samne-border bg-samne-bg">
        <Image
          src={campaign.heroImage}
          alt={`${campaign.title} inside Mumbai auto-rickshaw illuminated frame`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className={campaign.heroImage.startsWith('/images/') ? 'object-contain' : 'object-cover'}
        />
        {!campaign.heroImage.startsWith('/images/') && (
          <div className="absolute inset-0 bg-gradient-to-t from-samne-bg/70 via-transparent to-transparent" />
        )}
      </div>

      {/* Verified Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {campaign.metrics.map((metric) => (
          <Card key={metric.label} variant="dark" className="p-5 space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="block text-body-xs text-samne-muted">{metric.label}</span>
              <span className="block text-heading-h3 font-extrabold text-samne-yellow">
                {metric.value}
              </span>
              <p className="text-[11px] text-samne-muted leading-snug pt-1">
                {metric.description}
              </p>
            </div>
            {metric.href && (
              <a
                href={metric.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-2 text-body-xs font-bold text-samne-yellow hover:underline min-h-[36px]"
              >
                <span>{metric.linkLabel || 'View Post'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </Card>
        ))}
      </div>

      {/* Structured Case Study Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="feature" className="space-y-3">
          <h2 className="text-heading-h3 font-bold text-samne-white">Campaign Context & Audience</h2>
          <p className="text-body-sm text-samne-muted leading-relaxed">{campaign.challenge}</p>
          <div className="pt-2 border-t border-samne-border/60 flex items-start gap-2 text-body-xs text-samne-offwhite">
            <Users className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
            <span>{campaign.targetAudience}</span>
          </div>
        </Card>

        <Card variant="feature" className="space-y-3">
          <h2 className="text-heading-h3 font-bold text-samne-white">Execution & Proof Mechanics</h2>
          <p className="text-body-sm text-samne-muted leading-relaxed">{campaign.execution}</p>
          <div className="pt-2 border-t border-samne-border/60 flex items-start gap-2 text-body-xs text-samne-offwhite">
            <ShieldCheck className="w-4 h-4 text-samne-yellow shrink-0 mt-0.5" aria-hidden="true" />
            <span>{campaign.objective}</span>
          </div>
        </Card>
      </div>

      {/* Key Learnings */}
      <Card variant="dark" className="p-6 sm:p-8 space-y-4">
        <h2 className="text-heading-h3 font-bold text-samne-white">Observed Outcomes & Key Learnings</h2>
        <ul className="space-y-3">
          {campaign.learnings.map((item) => (
            <li key={item} className="flex items-start gap-3 text-body-sm text-samne-offwhite leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-1" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Related Insights & Format Links */}
      <Card variant="dark" className="p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h2 className="text-heading-h3 font-bold text-samne-white">Explore Format & Related Field Notes</h2>
          <p className="text-body-xs text-samne-muted">
            Learn how Samne pairs inside-cabin illuminated hardware with QR code transit advertising tracking across Mumbai Western Suburbs.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="/format" variant="outline" size="md">
            Inside-Cabin Format Specs
          </Button>
          <Button href="/brands" variant="outline" size="md">
            Brand Pilot Packages
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-samne-border/60">
          {relatedInsights.map((insight) => (
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}`}
              className="rounded-xl border border-samne-border bg-samne-card p-4 hover:border-samne-yellow/70 transition-colors space-y-1.5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-samne-yellow">
                {insight.category}
              </span>
              <h3 className="text-body-sm font-bold text-samne-white leading-snug">
                {insight.title}
              </h3>
            </Link>
          ))}
        </div>
      </Card>

      {/* Bottom CTA */}
      <Card variant="dark" glowing className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="text-heading-h3 font-bold text-samne-white">
            Want to launch a similar pilot in Mumbai?
          </h3>
          <p className="text-body-sm text-samne-muted">
            Deploy illuminated frames across Mumbai Western Suburbs with geotagged proof and QR tracking.
          </p>
        </div>
        <Button href={contactUrl} variant="primary" size="lg" iconRight={<ArrowRight className="w-4 h-4" />}>
          Plan a Similar Pilot
        </Button>
      </Card>
    </div>
  );
}
