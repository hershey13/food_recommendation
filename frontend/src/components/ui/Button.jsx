import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Reusable Button component powered by Framer Motion.
 * Supports:
 * - Variants: primary, secondary, outline, ghost
 * - Sizes: sm, md, lg
 * - Loading states (with animated spinner)
 * - Disabled state (correct cursor and opacity behavior)
 * - Accessible keyboard focus states
 * - Fluid hover lift (scale 1.02) and tap compression
 */
export default function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  children,
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 select-none cursor-pointer disabled:cursor-not-allowed transition-[shadow]";

  const variants = {
    primary: "bg-primary text-white shadow-premium hover:bg-emerald-500 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none border border-transparent",
    secondary: "bg-secondary text-white shadow-premium hover:bg-teal-500 disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none border border-transparent",
    outline: "border border-neutral-200/80 bg-white text-neutral-700 shadow-sm hover:bg-neutral-50 hover:text-neutral-900 disabled:bg-neutral-50 disabled:text-neutral-300",
    ghost: "text-neutral-600 hover:bg-neutral-100/70 hover:text-neutral-900 active:bg-neutral-100 disabled:bg-transparent disabled:text-neutral-300",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs font-semibold tracking-tight",
    md: "px-4.5 py-2 text-sm font-semibold tracking-tight",
    lg: "px-6 py-2.5 text-base font-semibold tracking-tight",
  };

  const buttonDisabled = isDisabled || isLoading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={buttonDisabled}
      whileHover={buttonDisabled ? {} : { scale: 1.02 }}
      whileTap={buttonDisabled ? {} : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        buttonDisabled && "opacity-60",
        className
      )}
      aria-busy={isLoading}
      aria-disabled={buttonDisabled}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-current shrink-0" />
          <span className="truncate">{children}</span>
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}
