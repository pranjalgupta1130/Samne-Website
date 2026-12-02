import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Badge } from './Badge';

export interface ImageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'auto';
  isAuthentic?: boolean;
  priority?: boolean;
}

export const ImageContainer: React.FC<ImageContainerProps> = ({
  className,
  src,
  alt,
  aspectRatio = 'video',
  isAuthentic = false,
  priority = false,
  ...props
}) => {
  const aspectStyles = {
    video: 'aspect-[16/9]',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]', // Classic portrait in-cabin frame ratio
    auto: 'h-full w-full',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-samne-border bg-samne-card group shadow-card',
        aspectStyles[aspectRatio],
        className
      )}
      {...props}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
      />

      {/* Subtle bottom gradient to enhance readability of overlapping content */}
      <div className="absolute inset-0 bg-gradient-to-t from-samne-bg/80 via-transparent to-transparent pointer-events-none" />

      {/* Authenticity tag indicator */}
      {isAuthentic && (
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="yellow" size="sm" dot>
            Verified Mumbai Campaign
          </Badge>
        </div>
      )}
    </div>
  );
};
