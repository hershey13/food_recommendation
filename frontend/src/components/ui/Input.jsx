import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';

/**
 * Premium custom Input component supporting prefixes (e.g. search icon), suffixes,
 * rounded corners, and focus glows. Accessible with standard form states.
 */
export const Input = forwardRef(({
  className,
  type = 'text',
  error,
  icon: Icon,
  prefix,
  suffix,
  disabled,
  id,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      <div 
        className={cn(
          "relative flex items-center w-full rounded-xl border border-neutral-200/80 bg-white transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary shadow-sm focus-within:shadow-[0_0_12px_rgba(16,185,129,0.12)]",
          disabled && "bg-neutral-50 cursor-not-allowed opacity-60",
          error && "border-red-500 focus-within:ring-red-200 focus-within:border-red-500 focus-within:shadow-[0_0_12px_rgba(239,68,68,0.15)]",
          className
        )}
      >
        {/* Pre-input Icon element */}
        {Icon && (
          <div className="pl-3.5 flex items-center justify-center pointer-events-none text-neutral-400 shrink-0">
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}

        {/* Pre-input Text prefix */}
        {prefix && (
          <div className="pl-3.5 flex items-center justify-center text-sm font-medium text-neutral-500 select-none shrink-0">
            {prefix}
          </div>
        )}

        {/* Core Input Element */}
        <input
          ref={ref}
          type={type}
          disabled={disabled}
          id={id}
          className={cn(
            "w-full bg-transparent px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none disabled:cursor-not-allowed",
            (Icon || prefix) && "pl-2",
            suffix && "pr-2"
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />

        {/* Post-input Text/Node suffix */}
        {suffix && (
          <div className="pr-3.5 flex items-center justify-center text-sm font-medium text-neutral-500 select-none shrink-0">
            {suffix}
          </div>
        )}
      </div>

      {/* Error message indicator */}
      {error && (
        <p className="mt-1 text-xs text-red-500 pl-1" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
