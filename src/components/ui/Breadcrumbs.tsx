import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getBreadcrumbJsonLd(items)),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-body-xs text-samne-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-samne-muted/70 shrink-0" aria-hidden="true" />
                )}
                {isLast ? (
                  <span aria-current="page" className="text-samne-offwhite font-semibold truncate min-w-0 max-w-full sm:max-w-md">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="min-h-[44px] inline-flex items-center hover:text-samne-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow rounded px-1"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
