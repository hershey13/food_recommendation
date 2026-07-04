import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Reusable LoadingSkeleton component with a subtle shimmer/pulse animation.
 * Supports:
 * - Card (pre-configured skeleton card layout)
 * - Text (single line or paragraph block via lines prop)
 * - Avatar (circular)
 * - Button (rounded actions)
 * - Image (ratio block container)
 */
export default function LoadingSkeleton({
  className,
  variant = 'text', // 'text' | 'avatar' | 'button' | 'image' | 'card'
  lines = 1,
  ...props
}) {
  // If rendering a full card wrapper skeleton
  if (variant === 'card') {
    return (
      <div 
        className={cn(
          "rounded-2xl border border-neutral-100/80 bg-white p-6 shadow-premium space-y-4", 
          className
        )} 
        {...props}
      >
        <div className="flex items-center gap-3">
          <LoadingSkeleton variant="avatar" className="h-10 w-10" />
          <div className="space-y-1.5 flex-1">
            <LoadingSkeleton variant="text" className="w-1/3 h-4" />
            <LoadingSkeleton variant="text" className="w-1/5 h-3" />
          </div>
        </div>
        <div className="space-y-2">
          <LoadingSkeleton variant="text" className="w-full h-3" />
          <LoadingSkeleton variant="text" className="w-[90%] h-3" />
        </div>
        <LoadingSkeleton variant="image" className="h-32 w-full" />
        <div className="flex justify-between items-center pt-2">
          <LoadingSkeleton variant="button" className="w-20 h-8" />
          <LoadingSkeleton variant="text" className="w-12 h-4" />
        </div>
      </div>
    );
  }

  // If rendering a multi-line paragraph block
  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn("space-y-2.5 w-full", className)} {...props}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "h-3 bg-neutral-200/60 rounded-full animate-pulse",
              index === lines - 1 && lines > 2 ? "w-3/5" : "w-full"
            )}
          />
        ))}
      </div>
    );
  }

  const variants = {
    text: "h-3 bg-neutral-200/60 rounded-full w-full",
    avatar: "rounded-full bg-neutral-200/60 shrink-0",
    button: "rounded-xl bg-neutral-200/60",
    image: "rounded-xl bg-neutral-200/60 w-full aspect-video",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-neutral-200/60",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
