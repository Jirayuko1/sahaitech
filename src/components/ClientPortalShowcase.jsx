import React from 'react';
import { Lock, ExternalLink, Clock, FileUp, ArrowRight } from 'lucide-react';
import { CLIENT_PORTAL_SHOWCASE_MEDIA } from '../data/portfolioData';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl linear-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#8C929C]">03 / ระบบติดตามงานลูกค้า</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-medium">
                  <Lock className="w-3 h-3" />
                  <span>24 ชม. เรียลไทม์</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#F7F8F8]">
                เช็กความคืบหน้าโปรเจกต์ได้ตลอดเวลาผ่าน{' '}
                <span className="text-emerald-400">ห้องติดตามงานส่วนตัว</span>
              </h2>

              <p className="text-[#9DA3AE] text-sm sm:text-[15px] leading-[1.7]">
                ลูกค้าทุกโปรเจกต์จะได้รับลิงก์ส่วนตัว (
                <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] text-[#D0D6E0]">
                  /track
                </code>
                ) พร้อมรหัส PIN 4 หลัก เพื่อตรวจสอบเปอร์เซ็นต์แต่ละเฟส ทดลองใช้งานระบบจริงบน Staging Link และอัปโหลดไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ทันที
              </p>

              {/* 3 Compact Hairline Feature Cells */}
              <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-white/[0.07] bg-[#08090A] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
                <div className="p-3.5">
                  <Clock className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ไทม์ไลน์ส่งมอบชัดเจน</p>
                </div>
                <div className="p-3.5">
                  <ExternalLink className="w-4 h-4 text-[#8A94FF] mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">Staging Link จริง</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ลองคลิกตรวจงานได้ก่อนส่ง</p>
                </div>
                <div className="p-3.5">
                  <FileUp className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ส่งบรีฟรวมไว้ในที่เดียว</p>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
                >
                  <span>ทดลองเข้าดูระบบติดตามงาน (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-[#8C929C]">
                  Demo: <strong className="text-[#D0D6E0]">SHT-2026</strong> / PIN{' '}
                  <strong className="text-[#D0D6E0]">1234</strong>
                </span>
              </div>
            </div>

            {/* Right Visual: Real Studio Hardware Image of Client Portal */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#08090A] border border-white/[0.1] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* Subtle Portal Bar */}
                <div className="px-4 py-2.5 bg-[#0B0C0E] border-b border-white/[0.07] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-mono text-[#8C929C]">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>sahaitech.co.th/track</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#5E6AD2]/15 border border-[#5E6AD2]/35 text-[#9FA8FF] font-mono text-[10px]">
                    #SHT-2026 · 75%
                  </span>
                </div>

                {/* Real Laptop Photograph of Client Portal */}
                <button
                  type="button"
                  onClick={onOpenPortal}
                  aria-label="ทดลองเข้าดูระบบติดตามงาน Client Portal"
                  className="group block relative w-full aspect-[16/9] bg-[#08090A] overflow-hidden focus-ring"
                >
                  <img
                    src={CLIENT_PORTAL_SHOWCASE_MEDIA.image}
                    alt={CLIENT_PORTAL_SHOWCASE_MEDIA.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </button>

                {/* Interactive Staging Footer Bar */}
                <div className="px-4 py-3 bg-[#0B0C0E] border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#F7F8F8] truncate">
                      Staging Build v0.8.4-rc พร้อมทดสอบ
                    </p>
                    <p className="text-[11px] font-mono text-[#8C929C] truncate mt-0.5">
                      staging-oms.sahaitech-preview.app
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="px-3 py-1.5 rounded-md bg-white/[0.06] hover:bg-[#5E6AD2] border border-white/[0.1] hover:border-[#5E6AD2] text-[#F7F8F8] text-xs font-medium transition-colors shrink-0"
                  >
                    เปิดดูจริง
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
