import React from 'react';
import { ExternalLink, Clock, FileUp, ArrowRight, Lock } from 'lucide-react';
import { CLIENT_PORTAL_SHOWCASE_MEDIA } from '../data/portfolioData';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-16 sm:py-22 lg:py-28 bg-[#1F1F1F] text-white border-t border-white/[0.1] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs font-medium text-blue-400 tracking-[0.04em]">
                03 / CLIENT PORTAL
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-[11px] font-medium">
                <Lock className="w-3 h-3" />
                24 ชม. เรียลไทม์
              </span>
            </div>

            <h2 className="text-[26px] sm:text-4xl lg:text-[40px] tracking-[-0.025em] leading-[1.2] text-white">
              <span className="font-normal text-white/80">เช็กความคืบหน้าโปรเจกต์ได้ตลอด 24 ชม.</span>{' '}
              <strong className="font-bold text-white">ผ่านห้องติดตามงานส่วนตัว</strong>
            </h2>

            <p className="text-[#B9B9B9] text-sm sm:text-[15px] leading-[1.72]">
              ลูกค้าทุกโปรเจกต์จะได้รับลิงก์ส่วนตัว (
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/[0.08] border border-white/[0.14] text-white">
                /track
              </code>
              ) พร้อมรหัส PIN 4 หลัก สำหรับตรวจสอบเปอร์เซ็นต์แต่ละเฟส ทดสอบระบบจริงบน Staging Link และฝากไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ทันที
            </p>

            {/* Mobile-only inline visual */}
            <figure className="lg:hidden space-y-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="เปิดดูตัวอย่างระบบติดตามโครงการ Client Portal"
                className="block w-full rounded-xl bg-[#222222] border border-white/[0.12] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.5)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#161616]">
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
              <figcaption className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#878787] px-0.5">
                <span className="truncate">sahaitech.co.th/track · v0.8.4-rc</span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="font-sans text-white font-semibold shrink-0"
                >
                  เข้าสู่ระบบ →
                </button>
              </figcaption>
            </figure>

            {/* 3 Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-6 border-t border-white/[0.12]">
              <div className="flex sm:block items-start gap-3">
                <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2.5" />
                <div>
                  <p className="text-xs font-semibold text-white">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-[#B9B9B9] mt-0.5 sm:mt-1">ไทม์ไลน์ส่งมอบชัดเจน</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <ExternalLink className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2.5" />
                <div>
                  <p className="text-xs font-semibold text-white">Staging Link จริง</p>
                  <p className="text-[11px] text-[#B9B9B9] mt-0.5 sm:mt-1">คลิกตรวจงานได้ก่อนส่ง</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <FileUp className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2.5" />
                <div>
                  <p className="text-xs font-semibold text-white">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-[#B9B9B9] mt-0.5 sm:mt-1">ส่งบรีฟรวมไว้ในที่เดียว</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:h-12 px-6 rounded-md bg-white hover:bg-[#2563EB] text-[#161616] hover:text-white font-semibold text-sm transition-colors focus-ring"
              >
                <span>ดูตัวอย่างระบบติดตามโครงการ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-[#B9B9B9] text-center sm:text-left">
                รหัสตัวอย่าง: <strong className="text-white">SHT-2026</strong> · PIN:{' '}
                <strong className="text-white">1234</strong>
              </span>
            </div>
          </div>

          {/* Desktop 7-Col Large Visual Stage */}
          <div className="hidden lg:block lg:col-span-7">
            <figure className="space-y-3">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="เปิดดูตัวอย่างระบบติดตามโครงการ Client Portal"
                className="group block w-full rounded-xl bg-[#222222] border border-white/[0.12] overflow-hidden shadow-[0_28px_72px_rgba(0,0,0,0.65)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#161616]">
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

              <figcaption className="flex items-center justify-between gap-3 text-xs text-[#B9B9B9] px-1">
                <span className="font-mono text-[11px] truncate">
                  sahaitech.co.th/track · Staging v0.8.4-rc
                </span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="text-white hover:text-blue-400 hover:underline underline-offset-4 font-semibold shrink-0 transition-colors"
                >
                  เข้าสู่ระบบติดตามโครงการ →
                </button>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
