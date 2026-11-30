import React from 'react';
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Code2,
  CalendarCheck,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  CircleDot,
  LayoutGrid,
  Package,
  BarChart3,
  Settings,
  ChevronRight,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

const REVENUE_BARS = [38, 52, 46, 70, 62, 84, 96];

const MOCK_ORDERS = [
  { id: 'ORD-4092', client: 'บจก. สหพัฒน์ การค้า', status: 'ตัดสต็อกแล้ว', done: true },
  { id: 'ORD-4091', client: 'หจก. เจริญกิจ', status: 'ออกใบกำกับ', done: false },
  { id: 'ORD-4090', client: 'สาขาลาดพร้าว', status: 'จัดส่งแล้ว', done: true },
];

export function HeroSection() {
  const trustIcons = [Code2, CalendarCheck, ShieldCheck];

  return (
    <section className="relative bg-[#08090A] linear-hero-sheen border-b border-white/[0.07] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Sharp Linear Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-[#D0D6E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1 className="text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.24] text-[#F7F8F8]">
              {HERO_CONTENT.headlineLead}{' '}
              <span className="text-[#8A94FF]">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-[#8A8F98] text-[15px] sm:text-base leading-[1.7] max-w-lg">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white font-medium text-sm transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-[#D0D6E0] hover:text-[#F7F8F8] font-medium text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 text-[#62666D]" />
              </a>
            </div>

            {/* Subtle Linear Metadata Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#62666D]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                ประเมินราคาและวางโครงสร้างเบื้องต้นฟรี
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#5E6AD2]" />
                แบ่งชำระตามงวดงาน • ออกใบเสนอราคาในนามบริษัทได้
              </span>
            </div>
          </div>

          {/* Right Column: Linear-Style Product Window Mockup (Web Backoffice + Mobile App) */}
          <div className="lg:col-span-6">
            {/* Explicit Caption */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#D0D6E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5E6AD2]" />
                {HERO_CONTENT.mockupCaption}
              </span>
              <span className="text-[11px] font-mono text-[#62666D] hidden sm:inline">
                Web Backoffice + Mobile App
              </span>
            </div>

            {/* Layered Hardware Frames (Static, Zero-Overlap Calculated Geometry) */}
            <div className="relative pb-0 sm:pb-10 sm:pr-4">
              {/* Desktop Application Window (Linear Obsidian Aesthetic) */}
              <div className="rounded-xl bg-[#0E1013] border border-white/[0.1] shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden">
                {/* macOS Window Top Bar */}
                <div className="px-3.5 py-2.5 bg-[#0B0C0E] border-b border-white/[0.07] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                    </div>
                    <span className="ml-1.5 text-[11px] font-mono text-[#62666D] truncate">
                      SahaiTech OMS <span className="mx-1 text-white/20">/</span> ภาพรวมวันนี้
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[#D0D6E0] text-[10px] font-mono shrink-0">
                    <Monitor className="w-3 h-3 text-[#8A94FF]" />
                    Web Backoffice
                  </span>
                </div>

                {/* Inner Shell: Mini Sidebar + Workspace Content */}
                <div className="flex">
                  {/* Miniature Linear Sidebar Rail */}
                  <div className="hidden sm:flex flex-col items-center gap-3 py-4 px-2.5 border-r border-white/[0.06] bg-[#0B0C0E]/70 text-[#62666D]">
                    <div className="p-1.5 rounded-md bg-white/[0.07] text-[#F7F8F8]">
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </div>
                    <Package className="w-3.5 h-3.5" />
                    <BarChart3 className="w-3.5 h-3.5" />
                    <Settings className="w-3.5 h-3.5 mt-auto" />
                  </div>

                  {/* Main Dashboard Canvas */}
                  <div className="flex-1 p-3.5 sm:p-4 space-y-3.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-[#62666D]">คลังสินค้าและออเดอร์ 3 สาขา</p>
                        <p className="text-sm font-semibold text-[#F7F8F8]">รายงานระบบอัตโนมัติวันนี้</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        LINE SYNC
                      </span>
                    </div>

                    {/* 3 Tabular KPI Cells */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-2.5 rounded-lg bg-[#08090A] border border-white/[0.07]">
                        <p className="text-[10px] text-[#62666D] truncate">ยอดขายวันนี้</p>
                        <p className="font-mono text-xs sm:text-[15px] font-semibold text-[#F7F8F8] mt-1">
                          ฿184,250
                        </p>
                        <p className="text-[10px] font-mono text-emerald-400 mt-0.5">+18.4%</p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[#08090A] border border-white/[0.07]">
                        <p className="text-[10px] text-[#62666D] truncate">ออเดอร์รวม</p>
                        <p className="font-mono text-xs sm:text-[15px] font-semibold text-[#F7F8F8] mt-1">
                          68 บิล
                        </p>
                        <p className="text-[10px] text-[#8A8F98] mt-0.5 truncate">ตัดสต็อกครบ</p>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[#08090A] border border-white/[0.07]">
                        <p className="text-[10px] text-[#62666D] truncate">สถานะคลัง</p>
                        <p className="font-mono text-xs sm:text-[15px] font-semibold text-emerald-400 mt-1">
                          98.4%
                        </p>
                        <p className="text-[10px] text-[#8A8F98] mt-0.5 truncate">พร้อมส่ง</p>
                      </div>
                    </div>

                    {/* Orders Table (Linear List Row Style) + 7-Day Mini Bars */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start pb-0 sm:pb-5">
                      <div className="sm:col-span-7 rounded-lg bg-[#08090A] border border-white/[0.07] divide-y divide-white/[0.06]">
                        <div className="px-3 py-1.5 flex items-center justify-between text-[10px] font-mono text-[#62666D]">
                          <span>RECENT ORDERS</span>
                          <span>STATUS</span>
                        </div>
                        {MOCK_ORDERS.map((row) => (
                          <div
                            key={row.id}
                            className="px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="flex items-center gap-1.5 min-w-0 truncate">
                              {row.done ? (
                                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                              ) : (
                                <CircleDot className="w-3 h-3 text-[#8A94FF] shrink-0" />
                              )}
                              <span className="font-mono text-[#62666D] text-[10px]">{row.id}</span>
                              <span className="text-[#D0D6E0] truncate">{row.client}</span>
                            </div>
                            <span
                              className={`shrink-0 text-[10px] font-medium ${
                                row.done ? 'text-emerald-400' : 'text-[#8A94FF]'
                              }`}
                            >
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Subtle 7-day volume bars */}
                      <div className="hidden sm:flex sm:col-span-5 flex-col justify-between rounded-lg bg-[#08090A]/80 border border-white/[0.06] p-3 h-[112px]">
                        <span className="text-[10px] font-mono text-[#62666D]">7D VOLUME</span>
                        <div className="flex items-end gap-1.5 h-14 pt-1">
                          {REVENUE_BARS.map((height, idx) => (
                            <div
                              key={idx}
                              className={`flex-1 rounded-[2px] ${
                                idx === REVENUE_BARS.length - 1
                                  ? 'bg-[#5E6AD2]'
                                  : 'bg-white/[0.12]'
                              }`}
                              style={{ height: `${height}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile App Frame */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 w-full sm:w-[192px] xl:w-[210px] rounded-[20px] bg-[#0B0C0E] border border-white/[0.15] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono">
                    <Smartphone className="w-2.5 h-2.5" />
                    Mobile App
                  </span>
                  <div className="w-7 h-1 rounded-full bg-white/[0.12]" />
                </div>

                <div className="rounded-xl bg-[#111317] border border-white/[0.07] p-2.5 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#5E6AD2]/15 border border-[#5E6AD2]/30 text-[#8A94FF] flex items-center justify-center shrink-0">
                      <QrCode className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#F7F8F8] truncate">
                        สแกนรับสินค้า / คิว
                      </p>
                      <p className="text-[10px] font-mono text-[#62666D]">iOS · Android</p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#08090A] border border-white/[0.06] p-2 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#62666D]">อัปเดตล่าสุด</span>
                      <span className="font-mono text-emerald-400">#ORD-4092</span>
                    </div>
                    <div className="w-full h-1 rounded-full bg-white/[0.08] overflow-hidden">
                      <div className="w-4/5 h-full rounded-full bg-emerald-400" />
                    </div>
                    <p className="text-[10px] text-[#8A8F98]">ซิงก์หลังบ้านและแจ้ง LINE แล้ว</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Concise Trust Highlights (Linear Unified Hairline Bar) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-white/[0.08] bg-[#0E1013] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] mt-4 overflow-hidden">
              {HERO_CONTENT.trustHighlights.map((item, idx) => {
                const Icon = trustIcons[idx];
                return (
                  <div key={item.label} className="flex items-center gap-2 px-3.5 py-2.5">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        idx === 1 ? 'text-emerald-400' : 'text-[#8A94FF]'
                      }`}
                    />
                    <span className="text-xs font-medium text-[#D0D6E0] leading-snug">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
