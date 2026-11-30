import React from 'react';
import { ExternalLink, Clock, FileUp, ArrowRight } from 'lucide-react';
import { CLIENT_PORTAL_SHOWCASE_MEDIA } from '../data/portfolioData';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      {/* Open-canvas Linear split — zero outer box wrapping the entire section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs text-[#8A909B]">03 — ระบบติดตามงานลูกค้า</p>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.24] text-[#F7F8F8]">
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

            {/* Clean borderless 3-column feature row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-white/[0.08]">
              <div>
                <Clock className="w-4 h-4 text-[#9DA3AE] mb-2" />
                <p className="text-xs font-semibold text-[#F7F8F8]">อัปเดตรายสัปดาห์</p>
                <p className="text-[11px] text-[#8A909B] mt-1">ไทม์ไลน์ส่งมอบชัดเจน</p>
              </div>
              <div>
                <ExternalLink className="w-4 h-4 text-[#9DA3AE] mb-2" />
                <p className="text-xs font-semibold text-[#F7F8F8]">Staging Link จริง</p>
                <p className="text-[11px] text-[#8A909B] mt-1">คลิกตรวจงานได้ก่อนส่ง</p>
              </div>
              <div>
                <FileUp className="w-4 h-4 text-[#9DA3AE] mb-2" />
                <p className="text-xs font-semibold text-[#F7F8F8]">คอมเมนต์ &amp; แนบไฟล์</p>
                <p className="text-[11px] text-[#8A909B] mt-1">ส่งบรีฟรวมไว้ในที่เดียว</p>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
              >
                <span>ทดลองเข้าดูระบบติดตามงาน (Demo)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-[#8A909B]">
                ID: <strong className="text-[#D0D6E0]">SHT-2026</strong> · PIN:{' '}
                <strong className="text-[#D0D6E0]">1234</strong>
              </span>
            </div>
          </div>

          {/* Right Visual: Frameless Obsidian Hardware Photo (no redundant browser chrome) */}
          <div className="lg:col-span-6">
            <figure className="space-y-3">
              <button
                type="button"
                onClick={onOpenPortal}
                aria-label="ทดลองเข้าดูระบบติดตามงาน Client Portal"
                className="group block w-full rounded-xl bg-[#0D0F12] border border-white/[0.1] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] focus-ring"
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
