import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';
import { INSIGHTS } from '@/data/insights';
import { getAllInsights, getInsightBySlug } from '@/lib/insights-store';
import { buildPageMetadata, getArticleJsonLd, serializeJsonLd } from '@/lib/seo';
import { Badge, Breadcrumbs, Button, Card } from '@/components/ui';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = await getInsightBySlug(params.slug);
  if (!article) {
    return { title: 'Insight Not Found | Samne' };
  }
  return buildPageMetadata({
    title: `${article.title} | Samne`,
    description: article.excerpt.slice(0, 155),
    path: `/insights/${article.slug}`,
    absoluteTitle: true,
    image: article.coverImage,
    type: 'article',
  });
}

export default async function InsightDetailPage({ params }: { params: { slug: string } }) {
  const article = await getInsightBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const allInsights = await getAllInsights();
  const relatedInsights = allInsights.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-samne-bg text-samne-offwhite py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getArticleJsonLd(article)),
        }}
      />
      {/* Breadcrumbs & Back Link */}
      <div className="flex flex-col gap-3">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
            { name: article.title, path: `/insights/${article.slug}` },
          ]}
        />
        <div>
          <Button href="/insights" variant="ghost" size="md" iconLeft={<ArrowLeft className="w-4 h-4" />}>
            Back to All Insights
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="yellow" size="md" dot>
            {article.category}
          </Badge>
          <span className="inline-flex items-center gap-1.5 text-body-xs text-samne-muted">
            <Calendar className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
            {article.updatedLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-body-xs text-samne-muted">
            <Clock className="w-3.5 h-3.5 text-samne-yellow" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>

        <h1 className="text-display-xl font-extrabold tracking-tight text-samne-white leading-tight">
          {article.title}
        </h1>

        <p className="text-body-lg text-samne-muted leading-relaxed">
          {article.excerpt}
        </p>

        {/* Author Bio */}
        <div className="pt-4 border-t border-samne-border/70 space-y-1">
          <p className="text-body-sm font-bold text-samne-white">
            {article.author.name} <span className="font-normal text-samne-muted">({article.author.role})</span>
          </p>
          <p className="text-body-xs text-samne-muted">
            Field research and campaign attribution notes from Samne&apos;s Mumbai Western Suburbs transit network (Bandra, Khar, Santacruz, and Andheri).
          </p>
        </div>
      </div>

      {/* Direct Answer Summary */}
      <Card variant="dark" className="p-5 sm:p-6 border-samne-border/80 bg-samne-dark/70 space-y-1.5">
        <h2 className="text-body-xs font-bold uppercase tracking-wider text-samne-yellow">
          Quick Summary
        </h2>
        <p className="text-body-sm text-samne-offwhite leading-relaxed">
          {article.excerpt} {article.content[0] || ''}
        </p>
      </Card>

      {/* Cover Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-samne-border bg-samne-bg">
        <Image
          src={article.coverImage}
          alt={`${article.title} inside Mumbai auto-rickshaw cabin`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className={article.coverImage.startsWith('/images/') ? 'object-contain' : 'object-cover'}
        />
        {!article.coverImage.startsWith('/images/') && (
          <div className="absolute inset-0 bg-gradient-to-t from-samne-bg/60 via-transparent to-transparent" />
        )}
      </div>

      {/* Key Takeaways Highlight Box */}
      <Card variant="dark" className="p-6 sm:p-8 border-samne-yellow/40 space-y-4">
        <h2 className="text-body-xs font-bold uppercase tracking-wider text-samne-yellow">
          Key Takeaways
        </h2>
        <ul className="space-y-3">
          {article.keyTakeaways.map((takeaway) => (
            <li key={takeaway} className="flex items-start gap-3 text-body-sm text-samne-offwhite leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-samne-yellow shrink-0 mt-1" aria-hidden="true" />
              <span>{takeaway}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Long-Form Body Sections */}
      <div className="space-y-8 pt-2">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="text-heading-h2 font-bold text-samne-white">
              {section.heading}
            </h2>
            <div className="space-y-4">
              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-body-md text-samne-offwhite/90 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Related Destinations */}
      <Card variant="dark" className="p-6 sm:p-8 space-y-5 border-samne-border">
        <div className="space-y-1">
          <h2 className="text-heading-h3 font-bold text-samne-white">Explore Further</h2>
          <p className="text-body-xs text-samne-muted">
            See how Samne applies these insights across real Mumbai auto-rickshaw deployments.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="/format" variant="outline" size="md">
            In-Cabin Format Specs
          </Button>
          <Button href="/campaigns" variant="outline" size="md">
            Verified Case Studies
          </Button>
          <Button href="/brands" variant="outline" size="md">
            For Brand Advertisers
          </Button>
          <Button href="/contact" variant="outline" size="md">
            Book a Pilot
          </Button>
        </div>

        {relatedInsights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-samne-border/60">
            {relatedInsights.map((rel) => (
              <Link
                key={rel.slug}
                href={`/insights/${rel.slug}`}
                className="rounded-xl border border-samne-border bg-samne-card p-4 hover:border-samne-yellow/70 transition-colors space-y-1.5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-samne-yellow">
                  {rel.category}
                </span>
                <h3 className="text-body-sm font-bold text-samne-white leading-snug">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        )}
      </Card>

      {/* Direct Pilot CTA */}
      <Card variant="dark" glowing className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="text-heading-h3 font-bold text-samne-white">
            Ready to test an in-auto pilot in Mumbai?
          </h3>
          <p className="text-body-sm text-samne-muted">
            Launch 50 or 100 illuminated frames across Mumbai Western Suburbs with geotagged proof.
          </p>
        </div>
        <Button
          href={`/contact?source=insights&article=${encodeURIComponent(article.slug)}`}
          variant="primary"
          size="lg"
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          Plan a Pilot
        </Button>
      </Card>
    </article>
  );
}
