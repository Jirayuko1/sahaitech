import React from 'react';
import { ExternalLink, Clock, FileUp, ArrowRight, Lock } from 'lucide-react';
import { CLIENT_PORTAL_SHOWCASE_MEDIA } from '../data/portfolioData';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-14 sm:py-18 lg:py-24 studio-dark-sheen text-white border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-xs text-blue-300">03 — ระบบติดตามงานลูกค้า</p>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-[11px] font-medium">
                <Lock className="w-3 h-3" />
                24 ชม. เรียลไทม์
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.24] text-white">
              เช็กความคืบหน้าโปรเจกต์ได้ตลอด 24 ชม.{' '}
              <span className="text-slate-300">ผ่านห้องติดตามงานส่วนตัว</span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-[15px] leading-[1.7]">
              ลูกค้าทุกโปรเจกต์จะได้รับลิงก์ส่วนตัว (
              <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/[0.08] border border-white/[0.12] text-slate-200">
                /track
              </code>
              ) พร้อมรหัส PIN 4 หลัก สำหรับตรวจสอบเปอร์เซ็นต์แต่ละเฟส ทดลองใช้งานระบบจริงบน Staging Link และฝากไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ทันที
            </p>

            {/* Mobile-only inline visual */}
            <figure className="lg:hidden space-y-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="เปิดดูตัวอย่างระบบติดตามโครงการ Client Portal"
                className="block w-full rounded-xl bg-[#0F141F] border border-white/[0.12] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.6)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#090C12]">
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
              <figcaption className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-0.5">
                <span className="truncate">sahaitech.co.th/track · v0.8.4-rc</span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="font-sans text-white font-medium shrink-0"
                >
                  เข้าสู่ระบบ
                </button>
              </figcaption>
            </figure>

            {/* 3 Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-5 border-t border-white/[0.1]">
              <div className="flex sm:block items-start gap-3">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-white">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 sm:mt-1">ไทม์ไลน์ส่งมอบชัดเจน</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <ExternalLink className="w-4 h-4 text-blue-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-white">Staging Link จริง</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 sm:mt-1">คลิกตรวจงานได้ก่อนส่ง</p>
                </div>
              </div>
              <div className="flex sm:block items-start gap-3">
                <FileUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0 sm:mb-2" />
                <div>
                  <p className="text-xs font-semibold text-white">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 sm:mt-1">ส่งบรีฟรวมไว้ในที่เดียว</p>
                </div>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:h-11 px-5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-semibold text-sm transition-colors focus-ring"
              >
                <span>ดูตัวอย่างระบบติดตามโครงการ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-400 text-center sm:text-left">
                รหัสตัวอย่าง: <strong className="text-slate-200">SHT-2026</strong> · PIN:{' '}
                <strong className="text-slate-200">1234</strong>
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
                className="group block w-full rounded-2xl bg-[#0F141F] border border-white/[0.12] overflow-hidden shadow-[0_28px_72px_rgba(0,0,0,0.68)] focus-ring"
              >
                <div className="relative aspect-[16/9] bg-[#090C12]">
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

              <figcaption className="flex items-center justify-between gap-3 text-xs text-slate-400 px-1">
                <span className="font-mono text-[11px] truncate">
                  sahaitech.co.th/track · Staging v0.8.4-rc
                </span>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="text-white hover:text-blue-300 hover:underline underline-offset-4 font-medium shrink-0 transition-colors"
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
