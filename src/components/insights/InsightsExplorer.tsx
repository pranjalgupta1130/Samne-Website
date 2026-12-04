'use client';

import React, { useState, useMemo } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { INSIGHTS, Insight, InsightCategory } from '@/data/insights';
import { ArticleCard, Badge, Button, Card, Input } from '@/components/ui';
import { cn } from '@/lib/utils';

const CATEGORIES: Array<'All Topics' | InsightCategory> = [
  'All Topics',
  'Commuter Psychology',
  'Hyperlocal Corridors',
  'Proof & Attribution',
  'Pilot Playbooks',
];

export function InsightsExplorer({ articles = INSIGHTS }: { articles?: Insight[] }) {
  const [selectedCategory, setSelectedCategory] = useState<'All Topics' | InsightCategory>('All Topics');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCat = selectedCategory === 'All Topics' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const hasFilters = selectedCategory !== 'All Topics' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('All Topics');
    setSearchQuery('');
  };

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <h2 className="sr-only">Published Field Notes &amp; Insights</h2>
      {/* Filter & Search Bar */}
      <Card variant="dark" className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-body-xs font-semibold uppercase tracking-wider text-samne-yellow">
                Filter by Topic
              </span>
              <Badge variant="outline" size="sm">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'Article' : 'Articles'}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights by topic">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={cn(
                      'min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                      active
                        ? 'bg-samne-yellow text-samne-bg border-samne-yellow shadow-glow-sm'
                        : 'bg-samne-card text-samne-muted border-samne-border hover:text-samne-white hover:border-samne-borderLight'
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-72 shrink-0 flex items-end gap-2">
            <div className="relative flex-1">
              <Input
                label="Search Articles"
                placeholder="e.g. QR, suburbs, pilot..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <Search
                className="w-4 h-4 text-samne-muted absolute left-3.5 bottom-3.5 pointer-events-none"
                aria-hidden="true"
              />
            </div>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset insight filters"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-samne-border bg-samne-card text-samne-yellow hover:border-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Articles Grid or Empty State */}
      {filteredArticles.length === 0 ? (
        <Card variant="dark" className="p-10 sm:p-14 text-center space-y-5">
          <Badge variant="yellow" size="md" dot>
            No Matching Notes
          </Badge>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-heading-h2 font-bold text-samne-white">
              No insights match your current filter
            </h2>
            <p className="text-body-sm text-samne-muted">
              Try clearing your search keyword or switching back to all topics.
            </p>
          </div>
          <Button variant="primary" size="md" onClick={resetFilters} iconLeft={<RotateCcw className="w-4 h-4" />}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      {/* Bottom Pilot CTA */}
      <Card variant="dark" glowing className="p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <Badge variant="yellow" size="sm" dot>
            Put These Playbooks to Work
          </Badge>
          <h2 className="text-heading-h2 font-bold text-samne-white">
            Want corridor-specific advice for your brand?
          </h2>
          <p className="text-body-sm text-samne-muted leading-relaxed">
            Share your Mumbai Western Suburbs campaign goal and we will help structure a focused 50-auto starter pilot or 100-auto cluster.
          </p>
        </div>

        <Button
          href="/contact?source=insights"
          variant="primary"
          size="lg"
          className="w-full lg:w-auto shrink-0"
          iconRight={<ArrowRight className="w-4 h-4" />}
        >
          Plan a Pilot Campaign
        </Button>
      </Card>
    </section>
  );
}
