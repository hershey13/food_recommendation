import React from 'react';
import { Compass } from 'lucide-react';
import Container from '../ui/Container';

/**
 * Minimalist, modern Footer component.
 * Includes: Logo, Navigation links, Social placeholders (GitHub, LinkedIn), and copyright text.
 */
export default function Footer({ onTabChange }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-200/30 bg-white/30 backdrop-blur-md mt-auto py-8">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          {/* Logo Brand Section */}
          <div className="flex items-center gap-2 select-none justify-center">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-500/10">
              <Compass className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold tracking-tight text-neutral-900">
              Epicure<span className="text-primary font-medium">.AI</span>
            </span>
          </div>

          {/* Minimal Navigation links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-neutral-500">
            <button 
              onClick={() => onTabChange?.('restaurants')}
              className="hover:text-neutral-900 transition-colors cursor-pointer outline-none focus-visible:underline"
            >
              Restaurants
            </button>
            <button 
              onClick={() => onTabChange?.('recommendations')}
              className="hover:text-neutral-900 transition-colors cursor-pointer outline-none focus-visible:underline"
            >
              Recommendations
            </button>
            <button 
              onClick={() => onTabChange?.('about')}
              className="hover:text-neutral-900 transition-colors cursor-pointer outline-none focus-visible:underline"
            >
              About
            </button>
          </nav>

          {/* Socials & Copyright Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-neutral-400">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-1 text-neutral-400 hover:text-neutral-900 transition-all rounded-md outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-pointer"
                aria-label="GitHub Repository"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-1 text-neutral-400 hover:text-neutral-900 transition-all rounded-md outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-pointer"
                aria-label="LinkedIn Profile"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
            
            <div className="hidden sm:block w-[1px] h-3 bg-neutral-200" />
            
            <span className="text-xs text-neutral-400 font-medium">
              &copy; {currentYear} Epicure.AI. All rights reserved.
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
