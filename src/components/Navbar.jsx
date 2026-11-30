import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight, Phone, ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Navbar({ onOpenPortal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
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
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#08090A]/90 backdrop-blur-xl border-white/[0.08]'
          : 'bg-[#08090A]/75 backdrop-blur-md border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 focus-ring rounded-md shrink-0">
            <BrandMark size={28} />
            <span className="font-semibold text-[15px] sm:text-base tracking-tight text-[#F7F8F8]">
              SahaiTech
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-normal text-[#9DA3AE] hover:text-[#F7F8F8] transition-colors focus-ring rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePortalClick}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/[0.1] hover:border-white/[0.2] bg-transparent hover:bg-white/[0.04] text-[#D0D6E0] hover:text-[#F7F8F8] text-xs font-medium transition-colors focus-ring"
            >
              <Lock className="w-3.5 h-3.5 text-[#8A909B]" />
              <span>ติดตามสถานะงาน</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] text-xs font-semibold transition-colors focus-ring"
            >
              <span>ปรึกษาฟรี</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0B0E] border-t border-white/[0.08] px-4 pt-3 pb-5 space-y-1.5 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3.5 min-h-[44px] rounded-lg text-sm font-medium text-[#D0D6E0] hover:text-[#F7F8F8] hover:bg-white/[0.05] transition-colors"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8A909B]" />
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-white/[0.08] space-y-2">
            <button
              type="button"
              onClick={handlePortalClick}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F8F8] text-sm font-medium transition-colors"
            >
              <Lock className="w-4 h-4 text-[#9DA3AE]" />
              <span>ติดตามสถานะงาน (Client Portal)</span>
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${BRAND_CONFIG.mobile.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[#D0D6E0] text-xs font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#8A909B]" />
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
