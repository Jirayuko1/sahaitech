import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, Lock, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND_CONFIG, NAV_LINKS } from '../data/portfolioData';

export function Footer({ onOpenPrivacy, onOpenPortal }) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-14 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandMark size={34} />
              <div>
                <span className="font-bold text-lg text-white">
                  Sahai<span className="text-indigo-400">Tech</span>
                </span>
                <p className="text-[11px] font-mono text-slate-400">{BRAND_CONFIG.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              ทีมวิศวกรซอฟต์แวร์รับพัฒนาเว็บไซต์ ระบบจัดการหลังบ้าน แอปพลิเคชันมือถือ และระบบเชื่อมต่อฮาร์ดแวร์ตามสั่งสำหรับธุรกิจ SME และองค์กร
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>ส่งมอบ Source Code 100% • ประกันแก้บั๊กฟรี 90 วัน</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h4 className="font-semibold text-white">เมนูลัด</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>ห้องติดตามสถานะงาน (/track)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h4 className="font-semibold text-white">ช่องทางติดต่อ</h4>
            <ul className="space-y-2.5 text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">
                  {BRAND_CONFIG.phone} / {BRAND_CONFIG.mobile}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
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
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white transition-colors">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span className="text-slate-400">{BRAND_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. สงวนลิขสิทธิ์ทั้งหมด
          </p>
          <div className="flex flex-wrap items-center gap-5">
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
              className="hover:text-emerald-400 transition-colors"
            >
              Client Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
