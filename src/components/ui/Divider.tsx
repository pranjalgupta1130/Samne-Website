import React from 'react';
import { cn } from '@/lib/utils';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  withDot?: boolean;
}

export const Divider: React.FC<DividerProps> = ({
  className,
  orientation = 'horizontal',
  withDot = false,
  ...props
}) => {
  if (orientation === 'vertical') {
    return (
      <div
        className={cn('w-px h-full bg-samne-border self-stretch', className)}
        {...props}
      />
    );
  }

  return (
    <div
      className={cn('relative w-full flex items-center justify-center my-8', className)}
      {...props}
    >
      <div className="w-full h-px bg-samne-border" />
      {withDot && (
        <div className="absolute w-2 h-2 rounded-full bg-samne-yellow ring-4 ring-samne-bg" />
      )}
    </div>
  );
};
