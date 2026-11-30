import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Navbar({ onOpenPortal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePortalClick = () => {
    setMobileOpen(false);
    onOpenPortal();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/90'
          : 'bg-slate-950 border-b border-slate-800/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 focus-ring rounded-lg">
            <BrandMark size={36} />
            <div className="leading-none">
              <span className="font-bold text-lg tracking-tight text-white">
                Sahai<span className="text-indigo-400">Tech</span>
              </span>
              <span className="hidden sm:block text-[11px] font-mono text-slate-400 mt-0.5 tracking-tight">
                {BRAND_CONFIG.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors focus-ring rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop & Mobile Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePortalClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-emerald-500/60 bg-slate-900/60 hover:bg-slate-900 text-slate-200 hover:text-emerald-300 text-xs sm:text-sm font-medium transition-colors focus-ring"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>ติดตามสถานะงาน</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors focus-ring"
            >
              <span>ปรึกษาฟรี</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-slate-800 px-4 pt-3 pb-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              type="button"
              onClick={handlePortalClick}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 text-emerald-300 bg-slate-900 text-sm font-medium"
            >
              <Lock className="w-4 h-4" />
              <span>ติดตามสถานะงาน (Client Portal)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
