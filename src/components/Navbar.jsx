import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight, Phone, ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Navbar({ onOpenPortal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      // Lightweight active section tracking
      const sectionIds = ['services', 'portfolio', 'process', 'contact'];
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handlePortalClick = () => {
    setMobileOpen(false);
    onOpenPortal();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#090C12]/95 backdrop-blur-xl border-white/[0.1] shadow-sm'
          : 'bg-[#090C12]/90 backdrop-blur-md border-white/[0.07]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 focus-ring rounded-md shrink-0">
            <BrandMark size={28} />
            <span className="font-semibold text-[15px] sm:text-base tracking-tight text-white">
              Sahai<span className="text-blue-400">Tech</span>
            </span>
          </a>

          {/* Desktop Anchor Links with Active Indicator */}
          <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors focus-ring ${
                    isActive
                      ? 'text-white bg-white/[0.08]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePortalClick}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/[0.14] hover:border-emerald-400/50 bg-white/[0.03] hover:bg-white/[0.07] text-slate-200 hover:text-white text-xs font-medium transition-colors focus-ring"
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>ติดตามสถานะงาน</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors focus-ring"
            >
              <span>ปรึกษาฟรี</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle 2px Reading Progress Hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0F17] border-t border-white/[0.08] px-4 pt-3 pb-5 space-y-1.5 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.08] text-white'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <span>{link.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            );
          })}

          <div className="pt-3 mt-2 border-t border-white/[0.08] space-y-2">
            <button
              type="button"
              onClick={handlePortalClick}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-white/[0.14] bg-white/[0.04] hover:bg-white/[0.08] text-white text-sm font-medium transition-colors"
            >
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>ติดตามสถานะงาน (Client Portal)</span>
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${BRAND_CONFIG.mobile.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-white/[0.04] border border-white/[0.1] text-slate-200 text-xs font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>โทรปรึกษา</span>
              </a>
              <a
                href={BRAND_CONFIG.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-[#06C755] text-white text-xs font-semibold"
              >
                <span>LINE OA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
