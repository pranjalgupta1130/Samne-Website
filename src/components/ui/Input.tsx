import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || props.name || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperId = helperText ? `${inputId}-helper` : undefined;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-body-xs font-semibold uppercase tracking-wider text-samne-muted"
          >
            {label}
            {props.required && <span className="text-samne-yellow ml-1">*</span>}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'w-full bg-samne-dark border text-samne-white text-body-sm rounded-md px-4 py-3 placeholder:text-samne-muted/70 transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
            error
              ? 'border-samne-yellow focus:border-samne-yellow focus:ring-1 focus:ring-samne-yellow shadow-glow-sm'
              : 'border-samne-border focus:border-samne-yellow focus:ring-1 focus:ring-samne-yellow',
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <p id={helperId} className="text-body-xs text-samne-muted">
            {helperText}
          </p>
        )}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-body-xs text-samne-yellow font-medium flex items-center gap-1.5 mt-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-samne-yellow shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, rows = 4, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || props.name || generatedId;
    const errorId = error ? `${textareaId}-error` : undefined;
    const helperId = helperText ? `${textareaId}-helper` : undefined;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-body-xs font-semibold uppercase tracking-wider text-samne-muted"
          >
            {label}
            {props.required && <span className="text-samne-yellow ml-1">*</span>}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          rows={rows}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'w-full bg-samne-dark border text-samne-white text-body-sm rounded-md px-4 py-3 placeholder:text-samne-muted/70 transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed resize-y',
            error
              ? 'border-samne-yellow focus:border-samne-yellow focus:ring-1 focus:ring-samne-yellow shadow-glow-sm'
              : 'border-samne-border focus:border-samne-yellow focus:ring-1 focus:ring-samne-yellow',
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <p id={helperId} className="text-body-xs text-samne-muted">
            {helperText}
          </p>
        )}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-body-xs text-samne-yellow font-medium flex items-center gap-1.5 mt-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-samne-yellow shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
