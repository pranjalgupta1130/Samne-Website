import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Campaign } from '@/data/campaigns';
import { Badge } from './Badge';

export interface CampaignCardProps {
  campaign: Campaign;
  className?: string;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, className }) => {
  return (
    <Link
      href={`/campaigns/${campaign.slug}`}
      className="group block bg-samne-card border border-samne-border rounded-xl overflow-hidden hover:border-samne-yellow/80 hover:shadow-card-hover transition-all duration-300"
    >
      {/* Thumbnail with overlay */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-samne-dark">
        <Image
          src={campaign.heroImage}
          alt={campaign.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-samne-card via-transparent to-transparent opacity-90" />
        
        {/* Industry Pill */}
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="yellow" size="sm" dot>
            {campaign.industry}
          </Badge>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 space-y-4">
        <div>
          <p className="text-body-xs font-semibold uppercase tracking-wider text-samne-muted">
            {campaign.client}
          </p>
          <h3 className="text-heading-h3 text-samne-white font-bold group-hover:text-samne-yellow transition-colors mt-1 line-clamp-1">
            {campaign.title}
          </h3>
          <p className="text-body-sm text-samne-muted mt-2 line-clamp-2 leading-relaxed">
            {campaign.summary}
          </p>
        </div>

        {/* Verified Metric Highlights */}
        {campaign.metrics && campaign.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-samne-border/60">
            {campaign.metrics.slice(0, 2).map((metric, idx) => (
              <div key={idx} className="bg-samne-dark/60 rounded-md p-2.5 border border-samne-border/40">
                <span className="block text-body-xs text-samne-muted">{metric.label}</span>
                <span className="block text-heading-h4 text-samne-yellow font-bold mt-0.5">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA Indicator */}
        <div className="pt-2 flex items-center justify-between text-body-sm font-semibold text-samne-offwhite group-hover:text-samne-yellow transition-colors">
          <span>Read Case Study</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-samne-yellow" />
        </div>
      </div>
    </Link>
  );
};
