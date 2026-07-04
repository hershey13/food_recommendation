import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Container is a standard layout wrapper that constrains horizontal width and matches brand spacing.
 */
export default function Container({ className, children, ...props }) {
  return (
    <div 
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    >
      {children}
    </div>
  );
}
