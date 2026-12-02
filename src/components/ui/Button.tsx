'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { buttonTapHover } from '@/lib/animations';

const MotionLink = motion.create(Link);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary' | 'ghost' | 'link' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  external?: boolean;
}

export const Button = React.forwardRef<any, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      href,
      iconLeft,
      iconRight,
      isLoading = false,
      fullWidth = false,
      external = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold rounded-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-samne-yellow focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

    // Accessible touch targets: sm min-h 36px, md min-h 44px, lg min-h 48px
    const sizeStyles = {
      sm: 'text-xs px-3.5 py-2 min-h-[36px] gap-1.5',
      md: 'text-sm px-5 py-2.5 min-h-[44px] gap-2',
      lg: 'text-base px-7 py-3.5 min-h-[48px] gap-2.5',
    };

    const variantStyles = {
      primary:
        'bg-samne-yellow text-samne-bg hover:bg-samne-yellowHover shadow-glow-sm hover:shadow-glow font-bold border border-samne-yellow',
      outline:
        'bg-transparent border border-samne-border text-samne-white hover:border-samne-yellow hover:text-samne-yellow hover:bg-samne-dark',
      secondary:
        'bg-samne-dark border border-samne-border text-samne-offwhite hover:bg-samne-card hover:border-samne-borderLight',
      dark:
        'bg-samne-card text-samne-white hover:bg-samne-cardHover border border-samne-border hover:border-samne-yellow',
      ghost:
        'bg-transparent text-samne-muted hover:text-samne-white hover:bg-samne-dark',
      link:
        'bg-transparent text-samne-yellow hover:text-samne-yellowHover underline-offset-4 hover:underline p-0 h-auto font-medium min-h-0',
    };

    const widthStyle = fullWidth ? 'w-full' : '';

    const content = (
      <>
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
        <span>{children}</span>
        {!isLoading && iconRight && <span className="inline-flex shrink-0">{iconRight}</span>}
      </>
    );

    const shouldReduceMotion = useReducedMotion();

    const commonMotionProps = {
      variants: buttonTapHover,
      initial: 'rest',
      whileHover: disabled || shouldReduceMotion ? undefined : 'hover',
      whileTap: disabled || shouldReduceMotion ? undefined : 'tap',
      className: cn(baseStyles, sizeStyles[size], variantStyles[variant], widthStyle, className),
    };

    if (href) {
      if (external) {
        return (
          <motion.a
            ref={ref}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
            {...commonMotionProps}
          >
            {content}
          </motion.a>
        );
      }
      return (
        <MotionLink
          ref={ref}
          href={href}
          onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          {...commonMotionProps}
        >
          {content}
        </MotionLink>
      );
    }

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        {...commonMotionProps}
        {...(props as any)}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
