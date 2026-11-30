import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS } from '../data/portfolioData';

export function Navbar({ onOpenPortal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePortalClick = () => {
    setMobileOpen(false);
    onOpenPortal();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#08090A]/85 backdrop-blur-xl border-white/[0.08]'
          : 'bg-[#08090A]/75 backdrop-blur-md border-white/[0.06]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 focus-ring rounded-md">
            <BrandMark size={26} />
            <span className="font-semibold text-[15px] tracking-tight text-[#F7F8F8]">
              SahaiTech
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <nav aria-label="เมนูหลัก" className="hidden md:flex items-center gap-7">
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
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-white/[0.1] hover:border-white/[0.2] bg-transparent hover:bg-white/[0.04] text-[#D0D6E0] hover:text-[#F7F8F8] text-xs font-medium transition-colors focus-ring"
            >
              <Lock className="w-3 h-3 text-[#8A909B]" />
              <span>ติดตามสถานะงาน</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] text-xs font-semibold transition-colors focus-ring"
            >
              <span>ปรึกษาฟรี</span>
              <ArrowRight className="w-3 h-3 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={mobileOpen}
              className="md:hidden p-1.5 rounded-lg text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B0C0E] border-t border-white/[0.08] px-4 pt-2 pb-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.04] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2.5 mt-2 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={handlePortalClick}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#F7F8F8] text-sm font-medium"
            >
              <Lock className="w-4 h-4 text-[#9DA3AE]" />
              <span>ติดตามสถานะงาน (Client Portal)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
