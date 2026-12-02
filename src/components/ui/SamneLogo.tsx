import React from 'react';
import { cn } from '@/lib/utils';

interface SamneLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function SamneLogo({ className, size = 'md' }: SamneLogoProps) {
  const iconClass = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const textClass = size === 'sm' ? 'text-[1.25rem]' : 'text-[1.4rem]';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className={cn(iconClass, 'shrink-0')}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="6" fill="#F9D447" />
        <path
          d="M0 16H20.5M14.5 9.5L21.5 16L14.5 22.5"
          fill="none"
          stroke="#050505"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          textClass,
          'font-bold tracking-[-0.025em] text-samne-yellow font-display leading-none'
        )}
      >
        Samne
      </span>
    </span>
  );
}
