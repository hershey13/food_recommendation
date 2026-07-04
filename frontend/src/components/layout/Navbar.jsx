import React, { useState } from 'react';
import { Menu, X, Search, Compass } from 'lucide-react';
import Container from '../ui/Container';

/**
 * Premium, sticky Navbar with beautiful glassmorphism backdrop blur.
 * Responsive for desktop, tablet, and mobile (collapsible drawer menu).
 * Includes: Logo, Navigation links, search trigger, github reference, and user avatar placeholder.
 */
export default function Navbar({ activeTab = 'restaurants', onTabChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'restaurants', label: 'Restaurants' },
    { id: 'recommendations', label: 'Recommendations' },
    { id: 'about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-effect shadow-glass border-b border-neutral-200/40">
        <Container>
          <div className="flex h-16 items-center justify-between">
            {/* Logo Section */}
            <div 
              onClick={() => onTabChange?.('restaurants')}
              className="flex items-center gap-2.5 cursor-pointer select-none group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                <Compass className="h-5 w-5 animate-[spin_120s_linear_infinite]" />
              </div>
              <span className="text-base font-bold tracking-tight text-neutral-900">
                Epicure<span className="text-primary font-semibold">.AI</span>
              </span>
            </div>

            {/* Desktop Navigation Link Tabs */}
            <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange?.(item.id)}
                    className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-xl cursor-pointer ${
                      isSelected
                        ? 'text-primary bg-emerald-50/70 font-semibold shadow-sm border border-emerald-100/30'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/50 border border-transparent'
                    }`}
                    aria-current={isSelected ? 'page' : undefined}
                  >
                    {item.label}
                    {isSelected && (
                      <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-primary rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop Action Group */}
            <div className="hidden md:flex items-center gap-3">
              {/* Search Toggle */}
              <button 
                className="p-2 text-neutral-400 hover:text-neutral-800 hover:bg-neutral-100/50 rounded-xl transition-all duration-200 cursor-pointer"
                aria-label="Search Recommendations"
              >
                <Search className="h-4.5 w-4.5" />
              </button>

              {/* GitHub Link (Inline SVG) */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-neutral-400 hover:text-neutral-800 hover:bg-neutral-100/50 rounded-xl transition-all duration-200 cursor-pointer"
                aria-label="GitHub Repository"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>

              <div className="w-[1px] h-4 bg-neutral-200" />

              {/* User Avatar Placeholder */}
              <button
                className="h-8 w-8 rounded-full border border-neutral-200/80 bg-white flex items-center justify-center text-[10px] font-semibold text-neutral-600 cursor-pointer overflow-hidden hover:border-primary hover:shadow-sm hover:scale-105 transition-all duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="User Profile Profile"
              >
                EA
              </button>
            </div>

            {/* Mobile/Tablet Controls */}
            <div className="flex md:hidden items-center gap-1.5">
              <button 
                className="p-2 text-neutral-500 hover:text-neutral-800 rounded-xl cursor-pointer"
                aria-label="Search Recommendations"
              >
                <Search className="h-4.5 w-4.5" />
              </button>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100/50 rounded-xl transition-all duration-200 cursor-pointer"
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile Drawer (Transitions on click) */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 glass-effect border-b border-neutral-200/50 shadow-lg animate-in fade-in slide-in-from-top-3 duration-250">
          <nav className="flex flex-col p-4 gap-2">
            {navItems.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange?.(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4.5 py-3 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-primary bg-emerald-50/70'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            <hr className="border-neutral-200/50 my-2" />
            
            <div className="flex items-center justify-between px-4 py-2 text-sm">
              <span className="text-xs text-neutral-400 font-medium">Source Code</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-semibold text-neutral-600 hover:text-neutral-900"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>Github</span>
              </a>
            </div>

            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-xs text-neutral-400 font-medium font-sans">Account Profile</span>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full border border-neutral-200 bg-neutral-100 flex items-center justify-center text-[10px] font-bold text-neutral-600">
                  EA
                </div>
                <span className="text-sm font-bold text-neutral-700">Epicure Agent</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
