import React from 'react';
import Button from './Button';
import { cn } from '../../lib/utils';

/**
 * Reusable EmptyState panel for tables, search filter cleanouts, failed recommendations.
 * Contains:
 * - Illustration placeholder / Icon container
 * - Large title
 * - Description text
 * - Action CTA button using our standard Button component
 */
export default function EmptyState({
  className,
  icon: Icon,
  title = 'No recommendations found',
  description = 'Modify your filter criteria or adjust your preference vector settings to recalculate recommendations.',
  actionLabel,
  onActionClick,
  isLoading = false,
  ...props
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-2xl border border-dashed border-neutral-200 bg-white/40 backdrop-blur-sm max-w-md mx-auto shadow-sm",
        className
      )}
      {...props}
    >
      {/* Icon Circle */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-4 border border-emerald-100/50 shrink-0">
        {Icon ? (
          <Icon className="h-5 w-5" />
        ) : (
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M9.813 15.904L9 21l8.904-4.473L21 9l-3.375-3.375-7.812 10.279zM9 21l3.375-3.375" 
            />
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M9.813 15.904L9 21" 
            />
          </svg>
        )}
      </div>

      {/* Title & Description */}
      <h3 className="text-base font-semibold text-neutral-900 tracking-tight mb-1">{title}</h3>
      <p className="text-sm text-neutral-500 mb-6 max-w-[280px] leading-relaxed">{description}</p>

      {/* Optional CTA Button */}
      {actionLabel && (
        <Button
          variant="primary"
          size="sm"
          onClick={onActionClick}
          isLoading={isLoading}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
