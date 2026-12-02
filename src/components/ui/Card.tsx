import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'feature' | 'dark' | 'interactive';
  glowing?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'default',
  glowing = false,
  children,
  ...props
}) => {
  const baseStyles =
    'rounded-xl border transition-all duration-300 relative overflow-hidden';

  const variantStyles = {
    default:
      'bg-samne-card border-samne-border text-samne-offwhite shadow-card hover:border-samne-borderLight',
    feature:
      'bg-samne-card border-samne-border p-6 md:p-8 hover:border-samne-yellow/60 hover:shadow-card-hover group',
    dark:
      'bg-samne-dark border-samne-border text-samne-offwhite',
    interactive:
      'bg-samne-card border-samne-border hover:border-samne-yellow/80 hover:bg-samne-cardHover hover:shadow-card-hover cursor-pointer group',
  };

  const glowStyle = glowing ? 'border-glow-yellow' : '';

  return (
    <div
      className={cn(baseStyles, variantStyles[variant], glowStyle, className)}
      {...props}
    >
      {children}
    </div>
  );
};
