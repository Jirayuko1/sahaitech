import React from 'react';
import { ExternalLink, Clock, FileUp, ArrowRight } from 'lucide-react';
import { CLIENT_PORTAL_SHOWCASE_MEDIA } from '../data/portfolioData';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-12 sm:py-16 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop: 5/7 Asymmetric Split mirroring Hero | Mobile: Header -> Visual -> Benefits & CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Copy Block */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <p className="font-mono text-xs text-[#8A909B]">03 — ระบบติดตามงานลูกค้า</p>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.24] text-[#F7F8F8]">
              เช็กความคืบหน้าโปรเจกต์ได้ตลอด 24 ชม.{' '}
              <span className="text-[#9DA3AE]">ผ่านห้องติดตามงานส่วนตัว</span>
            </h2>

            <p className="text-[#9DA3AE] text-sm sm:text-[15px] leading-[1.7]">
              ลูกค้าทุกโปรเจกต์จะได้รับลิงก์ส่วนตัว (
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] text-[#D0D6E0]">
                /track
              </code>
              ) พร้อมรหัส PIN 4 หลัก สำหรับตรวจสอบเปอร์เซ็นต์แต่ละเฟส ทดลองใช้งานระบบจริงบน Staging Link และฝากไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ทันที
            </p>

            {/* Mobile-only inline visual preview so users see the portal before the benefits */}
            <figure className="lg:hidden space-y-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="ทดลองเข้าดูระบบติดตามงาน Client Portal"
                className="block w-full rounded-xl bg-[#0D0F12] border border-white/[0.1] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.65)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#08090A]">
                  <img
                    src={CLIENT_PORTAL_SHOWCASE_MEDIA.image}
                    alt={CLIENT_PORTAL_SHOWCASE_MEDIA.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </button>
              <figcaption className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#8A909B] px-0.5">
                <span className="truncate">sahaitech.co.th/track · v0.8.4-rc</span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="font-sans text-[#F7F8F8] font-medium shrink-0"
                >
                  เปิดดูระบบ
                </button>
              </figcaption>
            </figure>

            {/* 3 Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-5 border-t border-white/[0.08]">
              <div className="flex sm:block items-start gap-3">
                <Clock className="w-4 h-4 text-[#9DA3AE] shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-[#F7F8F8]">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-[#8A909B] mt-0.5 sm:mt-1">ไทม์ไลน์ส่งมอบชัดเจน</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <ExternalLink className="w-4 h-4 text-[#9DA3AE] shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-[#F7F8F8]">Staging Link จริง</p>
                  <p className="text-[11px] text-[#8A909B] mt-0.5 sm:mt-1">คลิกตรวจงานได้ก่อนส่ง</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <FileUp className="w-4 h-4 text-[#9DA3AE] shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-[#F7F8F8]">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-[#8A909B] mt-0.5 sm:mt-1">ส่งบรีฟรวมไว้ในที่เดียว</p>
                </div>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] sm:h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
              >
                <span>ทดลองเข้าดูระบบติดตามงาน (Demo)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-[#8A909B] text-center sm:text-left">
                ID: <strong className="text-[#D0D6E0]">SHT-2026</strong> · PIN:{' '}
                <strong className="text-[#D0D6E0]">1234</strong>
              </span>
            </div>
          </div>

          {/* Desktop 7-Col Large Visual Stage */}
          <div className="hidden lg:block lg:col-span-7">
            <figure className="space-y-3">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="ทดลองเข้าดูระบบติดตามงาน Client Portal"
                className="group block w-full rounded-xl bg-[#0D0F12] border border-white/[0.1] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.7)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#08090A]">
                  <img
                    src={CLIENT_PORTAL_SHOWCASE_MEDIA.image}
                    alt={CLIENT_PORTAL_SHOWCASE_MEDIA.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </button>

              <figcaption className="flex items-center justify-between gap-3 text-xs text-[#8A909B] px-0.5">
                <span className="font-mono text-[11px] truncate">
                  sahaitech.co.th/track · Staging v0.8.4-rc
                </span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="text-[#F7F8F8] hover:underline underline-offset-4 font-medium shrink-0"
                >
                  เปิดดูระบบจำลอง
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
