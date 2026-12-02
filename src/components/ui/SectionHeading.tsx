import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  className,
  eyebrow,
  title,
  highlightedText,
  description,
  align = 'left',
  as = 'h2',
  ...props
}) => {
  const HeadingTag = as;

  // If highlightedText is provided, split the title and emphasize that phrase with brand yellow
  let renderedTitle: React.ReactNode = title;
  if (highlightedText && title.includes(highlightedText)) {
    const parts = title.split(highlightedText);
    renderedTitle = (
      <>
        {parts[0]}
        <span className="text-samne-yellow">{highlightedText}</span>
        {parts.slice(1).join(highlightedText)}
      </>
    );
  }

  const headingClasses = {
    h1: 'text-display-xl md:text-display-2xl text-samne-white font-bold tracking-[-0.025em]',
    h2: 'text-heading-h1 md:text-display-lg text-samne-white font-bold tracking-[-0.02em]',
    h3: 'text-heading-h2 md:text-heading-h1 text-samne-white font-bold tracking-[-0.015em]',
  };

  return (
    <div
      className={cn(
        'max-w-3xl space-y-3',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
      {...props}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2 text-body-xs font-semibold uppercase tracking-wider text-samne-yellow',
            align === 'center' ? 'justify-center' : 'justify-start'
          )}
        >
          <span className="w-2 h-2 rounded-full bg-samne-yellow shrink-0" />
          <span>{eyebrow}</span>
        </div>
      )}

      <HeadingTag className={headingClasses[as]}>{renderedTitle}</HeadingTag>

      {description && (
        <p className="text-body-md md:text-body-lg text-samne-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
