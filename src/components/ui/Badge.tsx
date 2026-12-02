import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'yellow' | 'outline' | 'dark' | 'muted';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'yellow',
  size = 'md',
  dot = false,
  children,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full select-none';

  const sizeStyles = {
    sm: 'text-body-xs px-2.5 py-0.5 gap-1.5',
    md: 'text-body-xs px-3.5 py-1 gap-2',
  };

  const variantStyles = {
    yellow:
      'bg-samne-yellowLight text-samne-yellow border border-samne-yellow/30 font-semibold',
    outline:
      'bg-transparent text-samne-muted border border-samne-border',
    dark:
      'bg-samne-dark text-samne-offwhite border border-samne-border',
    muted:
      'bg-samne-card text-samne-muted border border-samne-border/60',
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full shrink-0',
            variant === 'yellow' ? 'bg-samne-yellow shadow-glow-sm' : 'bg-samne-muted'
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
