import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Reusable Badge component for categorizations, weights, confidence scores, etc.
 * Supports:
 * - Variants: primary (emerald), secondary (teal), neutral (gray), accent (cyan)
 * - Sizes: sm (micro), md (standard)
 * - Pill shape styling with soft, low-contrast text and border fills.
 */
export default function Badge({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full select-none shrink-0";

  const variants = {
    primary: "bg-emerald-50 text-emerald-700 border border-emerald-200/40",
    secondary: "bg-teal-50 text-teal-700 border border-teal-200/40",
    neutral: "bg-neutral-100/80 text-neutral-600 border border-neutral-200/30",
    accent: "bg-cyan-50 text-cyan-700 border border-cyan-200/40",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px] tracking-wider uppercase",
    md: "px-2.5 py-1 text-xs tracking-tight",
  };

  return (
    <span
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
