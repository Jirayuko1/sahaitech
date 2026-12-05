import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ArrowRight, Phone, ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS } from '../data/portfolioData';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { StyledText } from './StyledText';

export function Navbar({ onOpenPortal }) {
  const { brandConfig, pageCopy } = useSiteSettings();
  const navCopy = pageCopy.navbar;
  const navItems = [
    { href: '#services', label: navCopy.linkServices, styleKey: 'navbar.linkServices' },
    { href: '#portfolio', label: navCopy.linkPortfolio, styleKey: 'navbar.linkPortfolio' },
    { href: '#process', label: navCopy.linkProcess, styleKey: 'navbar.linkProcess' },
    { href: '#contact', label: navCopy.linkContact, styleKey: 'navbar.linkContact' },
  ];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const handlePortalClick = () => {
    setMobileOpen(false);
    onOpenPortal();
  };

  // Netguru adaptive navbar: transparent over dark video hero -> crisp solid white on scroll
  const isLightMode = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isLightMode
          ? 'bg-white/96 backdrop-blur-md border-b border-[#EBEBEB] shadow-[0_1px_12px_rgba(22,22,22,0.06)]'
          : 'bg-transparent border-b border-white/[0.08]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 focus-ring rounded-md shrink-0">
            <BrandMark size={28} />
            <span
              className={`font-bold text-[16px] sm:text-[17px] tracking-[-0.02em] transition-colors ${
                isLightMode ? 'text-[#161616]' : 'text-white'
              }`}
            >
              Sahai
              <span className={isLightMode ? 'text-[#2563EB]' : 'text-blue-400'}>Tech</span>
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-1">
            {navItems.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-[14px] font-medium transition-colors focus-ring rounded-md ${
                    isLightMode
                      ? isActive
                        ? 'text-[#161616] font-semibold'
                        : 'text-[#505050] hover:text-[#161616]'
                      : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <StyledText text={link.label} styleKey={link.styleKey} />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 -bottom-0.5 h-[2px] ${
                        isLightMode ? 'bg-[#2563EB]' : 'bg-white'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePortalClick}
              className={`hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-md text-[13px] font-medium transition-all focus-ring ${
                isLightMode
                  ? 'border border-[#D4D4D4] hover:border-[#161616] text-[#161616] bg-white hover:bg-[#F5F5F5]'
                  : 'border border-white/40 hover:border-white hover:bg-white hover:text-[#161616] text-white bg-transparent'
              }`}
            >
              <Lock
                className={`w-3.5 h-3.5 ${
                  isLightMode ? 'text-emerald-600' : 'text-emerald-400'
                }`}
              />
              <span>
                <StyledText text={navCopy.portalButton} styleKey="navbar.portalButton" />
              </span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold transition-colors focus-ring"
            >
              <span>
                <StyledText text={navCopy.primaryCta} styleKey="navbar.primaryCta" />
              </span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md transition-colors ${
                isLightMode
                  ? 'text-[#161616] hover:bg-[#F5F5F5]'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle 2px Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full overflow-hidden transition-opacity duration-300 ${
          scrolled ? 'opacity-100 bg-transparent' : 'opacity-0'
        }`}
      >
        <div
          className="h-full bg-[#2563EB] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile / Tablet Drawer Menu + Dismissible Backdrop */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-16 bg-black/50 backdrop-blur-[1px] z-[-1]"
          />
          <div className="lg:hidden bg-white border-t border-[#EBEBEB] px-4 pt-3 pb-5 space-y-1 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto thin-scroll">
            {navItems.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3.5 min-h-[46px] rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5F5F5] text-[#161616] font-semibold'
                      : 'text-[#505050] hover:text-[#161616] hover:bg-[#F5F5F5]'
                  }`}
                >
                  <span>
                    <StyledText text={link.label} styleKey={link.styleKey} />
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#878787]" />
                </a>
              );
            })}

            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-3.5 min-h-[46px] rounded-md text-sm font-medium text-[#505050] hover:text-[#161616] hover:bg-[#F5F5F5] transition-colors"
            >
              <span>
                <StyledText text={navCopy.linkFaq} styleKey="navbar.linkFaq" />
              </span>
              <ArrowRight className="w-4 h-4 text-[#878787]" />
            </a>

            <div className="pt-3 mt-2 border-t border-[#EBEBEB] space-y-2.5">
              <button
                type="button"
                onClick={handlePortalClick}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-md border border-[#161616] bg-white hover:bg-[#161616] text-[#161616] hover:text-white text-sm font-semibold transition-colors"
              >
                <Lock className="w-4 h-4 text-emerald-600" />
                <span>
                  <StyledText text={navCopy.mobilePortalButton} styleKey="navbar.mobilePortalButton" />
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${brandConfig.mobile.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-md bg-[#F5F5F5] border border-[#EBEBEB] text-[#161616] text-xs font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#505050]" />
                  <span>
                    <StyledText text={navCopy.mobileCallButton} styleKey="navbar.mobileCallButton" />
                  </span>
                </a>
                <a
                  href={brandConfig.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-md bg-[#06C755] text-white text-xs font-semibold"
                >
                  <span>LINE OA</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
