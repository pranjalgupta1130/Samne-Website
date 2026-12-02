import React from 'react';
import { cn } from '@/lib/utils';

export interface IconBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'yellow' | 'dark' | 'outline';
}

export const IconBox: React.FC<IconBoxProps> = ({
  className,
  size = 'md',
  variant = 'yellow',
  children,
  ...props
}) => {
  const sizeStyles = {
    sm: 'w-8 h-8 rounded-md text-sm',
    md: 'w-11 h-11 rounded-lg text-lg',
    lg: 'w-14 h-14 rounded-xl text-xl',
    xl: 'w-16 h-16 rounded-2xl text-2xl',
  };

  const variantStyles = {
    yellow:
      'bg-samne-yellowLight text-samne-yellow border border-samne-yellow/30 shadow-glow-sm',
    dark:
      'bg-samne-dark text-samne-white border border-samne-border',
    outline:
      'bg-transparent text-samne-yellow border border-samne-border hover:border-samne-yellow/60 transition-colors',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105',
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
