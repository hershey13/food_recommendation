import React, { useEffect, useRef } from 'react';

/**
 * AnimatedBackground renders a premium, GPU-accelerated background containing:
 * - Slowly floating mesh blobs (with blur and scale)
 * - A faint interactive dot grid overlay
 * - A mouse-tracking radial glow light effect
 * It serves as a container that does not interfere with readability or keyboard navigation.
 */
export default function AnimatedBackground({ children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      
      // Calculate coordinates relative to container (which is full-screen and fixed/absolute)
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      containerRef.current.style.setProperty('--mouse-x', `${x}px`);
      containerRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative min-h-screen w-full overflow-hidden bg-bg-brand transition-colors duration-300"
    >
      {/* Ambient Blob Backdrops (Mesh Gradients) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20 select-none">
        {/* Blob 1: Soft Emerald */}
        <div 
          className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-emerald-200/20 blur-[100px] md:blur-[140px] animate-blob-1" 
          aria-hidden="true"
        />
        {/* Blob 2: Soft Teal */}
        <div 
          className="absolute bottom-[-10%] right-[-5%] w-[70vw] h-[70vw] max-w-[700px] max-h-[700px] rounded-full bg-teal-200/15 blur-[120px] md:blur-[160px] animate-blob-2" 
          aria-hidden="true"
        />
        {/* Blob 3: Faint Mint Glow */}
        <div 
          className="absolute top-[35%] right-[20%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-emerald-100/15 blur-[90px] md:blur-[120px] animate-blob-3" 
          aria-hidden="true"
        />
      </div>

      {/* Faint Dot Grid Pattern */}
      <div 
        className="absolute inset-0 bg-dot-grid pointer-events-none -z-10 opacity-70" 
        aria-hidden="true"
      />

      {/* Mouse Radial Glow Light Overlay */}
      <div 
        className="absolute inset-0 mouse-glow-overlay pointer-events-none -z-10 mix-blend-multiply" 
        aria-hidden="true"
      />

      {/* Content Layer */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
}
