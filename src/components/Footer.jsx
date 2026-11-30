import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, Lock } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Footer({ onOpenPrivacy, onOpenPortal }) {
  return (
    <footer className="bg-[#090C12] text-slate-400 border-t border-slate-800 pt-12 sm:pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandMark size={28} />
              <span className="font-semibold text-base text-white">
                Sahai<span className="text-blue-400">Tech</span>
              </span>
            </div>
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-sm">
              ทีมวิศวกรซอฟต์แวร์รับพัฒนาเว็บไซต์ ระบบจัดการหลังบ้าน แอปพลิเคชันมือถือ และระบบเชื่อมต่อฮาร์ดแวร์ตามสั่งสำหรับธุรกิจ SME และองค์กร
            </p>
            <p className="text-[11px] font-mono text-emerald-400">
              Source Code 100% · Weekly Updates · 90-Day Bug Warranty
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3 text-[13px]">
            <h3 className="font-semibold text-white">เมนูลัด</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  คำถามที่พบบ่อย (FAQ)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>ห้องติดตามสถานะงาน (/track)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-3 text-[13px]">
            <h3 className="font-semibold text-white">ช่องทางติดต่อ</h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5 text-slate-200">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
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
              <li className="flex items-center gap-2.5 text-slate-200">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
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
              <li className="flex items-center gap-2.5 text-slate-200">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white transition-colors">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. สงวนลิขสิทธิ์ทั้งหมด
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
            >
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </button>
            <button
              type="button"
              onClick={onOpenPortal}
              className="hover:text-white transition-colors"
            >
              Client Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
