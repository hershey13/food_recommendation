import React from 'react';
import AnimatedBackground from '../ui/AnimatedBackground';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Layout wraps pages to provide a consistent structure, including:
 * - AnimatedBackground layer
 * - Sticky responsive Navbar
 * - Main viewport container (with responsive sizing)
 * - Sticky bottom Footer
 */
export default function Layout({ 
  children, 
  activeTab, 
  onTabChange 
}) {
  return (
    <AnimatedBackground>
      {/* Sticky top navbar navigation */}
      <Navbar activeTab={activeTab} onTabChange={onTabChange} />

      {/* Main layout content wrapper */}
      <main className="flex-grow w-full flex flex-col justify-start relative z-10">
        {children}
      </main>

      {/* Bottom information footer */}
      <Footer onTabChange={onTabChange} />
    </AnimatedBackground>
  );
}
