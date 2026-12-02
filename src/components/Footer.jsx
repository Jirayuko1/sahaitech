import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, Lock } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Footer({ onOpenPrivacy, onOpenPortal, onNavigateSection }) {
  const handleAnchorClick = (e, href) => {
    if (!onNavigateSection) return;
    e.preventDefault();
    onNavigateSection(href.replace(/^#/, ''));
  };

  return (
    <footer className="bg-[#161616] text-[#A3A3A3] border-t border-white/[0.1] pt-12 sm:pt-14 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/[0.1]">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandMark size={28} />
              <span className="font-bold text-base text-white tracking-[-0.02em]">
                Sahai<span className="text-blue-400">Tech</span>
              </span>
            </div>
            <p className="text-[13px] text-[#A3A3A3] leading-[1.7] max-w-sm">
              ทีมวิศวกรซอฟต์แวร์รับพัฒนาเว็บไซต์ ระบบหลังบ้าน แอปมือถือ และระบบเชื่อมต่อฮาร์ดแวร์สำหรับธุรกิจ SME และองค์กร
            </p>
            <p className="text-[11px] font-mono text-[#B9B9B9]">
              Source Code 100% · Weekly Updates · 90-Day Bug Warranty
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3 text-[13px]">
            <h3 className="font-semibold text-white text-sm">เมนูหลัก</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchorClick(e, '#faq')}
                  className="hover:text-white transition-colors"
                >
                  คำถามที่พบบ่อย (FAQ)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
                >
                  <Lock className="w-3 h-3 text-white/75" />
                  <span>ห้องติดตามสถานะงาน (/track)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-3 text-[13px]">
            <h3 className="font-semibold text-white text-sm">ช่องทางติดต่อ</h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5 text-[#D4D4D4]">
                <Phone className="w-3.5 h-3.5 text-white/75 shrink-0" />
                <span className="font-mono text-xs flex flex-wrap items-center gap-1.5">
                  <a
                    href={`tel:${BRAND_CONFIG.phone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-white hover:underline"
                  >
                    {BRAND_CONFIG.phone}
                  </a>
                  <span className="text-white/25">/</span>
                  <a
                    href={`tel:${BRAND_CONFIG.mobile.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-white hover:underline"
                  >
                    {BRAND_CONFIG.mobile}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-[#D4D4D4]">
                <MessageSquare className="w-3.5 h-3.5 text-white/75 shrink-0" />
                <span>
                  LINE Official:{' '}
                  <a
                    href={BRAND_CONFIG.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-white hover:underline"
                  >
                    {BRAND_CONFIG.lineId}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-[#D4D4D4]">
                <Mail className="w-3.5 h-3.5 text-white/75 shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white transition-colors">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#A3A3A3]">
                <MapPin className="w-3.5 h-3.5 text-white/75 shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#878787]">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. สงวนลิขสิทธิ์ทั้งหมด
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#B9B9B9] hover:text-white underline underline-offset-4 transition-colors"
            >
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </button>
            <span aria-hidden="true" className="text-white/20">|</span>
            <button
              type="button"
              onClick={onOpenPortal}
              className="text-[#B9B9B9] hover:text-white transition-colors"
            >
              Client Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
