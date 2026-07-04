import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/**
 * Premium reusable Card component with subtle border, soft shadows, 16px border-radius,
 * and elegant physics-based hover lift and scale animations.
 */
export default function Card({
  className,
  children,
  onClick,
  isHoverable = true,
  ...props
}) {
  const isClickable = !!onClick;

  return (
    <motion.div
      onClick={onClick}
      whileHover={
        isHoverable
          ? { 
              y: -4, 
              scale: 1.01,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.04), 0 10px 10px -5px rgba(0, 0, 0, 0.02)"
            }
          : {}
      }
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={cn(
        "rounded-2xl border border-neutral-100/80 bg-white p-6 shadow-premium transition-all duration-300",
        isClickable && "cursor-pointer select-none",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
