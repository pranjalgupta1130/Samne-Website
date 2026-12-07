'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { Button, SectionHeading } from '@/components/ui';
import { cn } from '@/lib/utils';

export function HomeFAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const featuredFaqs = FAQS.slice(0, 5);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10 border-t border-samne-border/60">
      <SectionHeading
        align="center"
        eyebrow="Common Questions"
        title="Everything brands ask before launching"
        highlightedText="before launching"
        description="Straight answers on fleet verification, night visibility, minimum pilot sizing, and creative turnaround."
      />

      <div className="space-y-3">
        {featuredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className={cn(
                'rounded-xl border transition-colors duration-200 overflow-hidden',
                isOpen
                  ? 'bg-samne-card border-samne-yellow/60'
                  : 'bg-samne-dark border-samne-border hover:border-samne-borderLight'
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow focus-visible:ring-inset"
              >
                <span className="text-body-md font-semibold text-samne-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-samne-yellow shrink-0 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              <div
                aria-hidden={!isOpen}
                className={cn(
                  'px-5 pb-5 pt-1 text-body-sm text-samne-muted leading-relaxed border-t border-samne-border/40',
                  !isOpen && 'hidden'
                )}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Button href="/format" variant="outline" size="md">
          Explore In-Cabin Format
        </Button>
        <Button href="/brands" variant="outline" size="md">
          Compare Brand Pilot Tiers
        </Button>
        <Button href="/campaigns/stuck-in-traffic" variant="outline" size="md">
          Stuck in Traffic Case Study
        </Button>
        <Button href="/campaigns/mk-ghare-jewellery" variant="outline" size="md">
          M K Ghare Case Study
        </Button>
        <Button href="/contact" variant="secondary" size="md">
          Book a Pilot Campaign
        </Button>
      </div>
    </section>
  );
}
