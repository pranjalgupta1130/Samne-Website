import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, ArrowRight } from 'lucide-react';
import { Insight } from '@/data/insights';
import { Badge } from './Badge';

export interface ArticleCardProps {
  article: Insight;
  className?: string;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, className }) => {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col bg-samne-card border border-samne-border rounded-xl overflow-hidden hover:border-samne-yellow/80 hover:shadow-card-hover transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-samne-bg">
        <Image
          src={article.coverImage}
          alt={`${article.title} featuring Samne inside-cabin auto-rickshaw advertising`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={
            article.coverImage.startsWith('/images/')
              ? 'object-contain transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]'
              : 'object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105'
          }
        />
        {!article.coverImage.startsWith('/images/') && (
          <div className="absolute inset-0 bg-gradient-to-t from-samne-card via-transparent to-transparent opacity-80" />
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="yellow" size="sm">
            {article.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-body-xs text-samne-muted">
            <span>{article.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-samne-yellow" />
              {article.readTime}
            </span>
          </div>

          <h3 className="text-heading-h3 text-samne-white font-bold group-hover:text-samne-yellow transition-colors line-clamp-2">
            {article.title}
          </h3>

          <p className="text-body-sm text-samne-muted line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        {/* Author & Read Link */}
        <div className="pt-4 border-t border-samne-border/60 flex items-center justify-between">
          <div>
            <p className="text-body-xs font-semibold text-samne-offwhite">
              {article.author.name}
            </p>
            <p className="text-[11px] text-samne-muted leading-none mt-0.5">
              {article.author.role}
            </p>
          </div>

          <span className="inline-flex items-center text-samne-yellow text-body-xs font-semibold group-hover:translate-x-1 transition-transform">
            Read <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </span>
        </div>
      </div>
    </Link>
  );
};
