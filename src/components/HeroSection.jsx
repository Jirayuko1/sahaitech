import React from 'react';
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Check,
  Code2,
  CalendarCheck,
  ShieldCheck,
  Package,
  TrendingUp,
  Bell,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

const REVENUE_BARS = [42, 56, 48, 72, 64, 86, 94];

const MOCK_ORDERS = [
  { id: 'ORD-4092', client: 'บจก. สหพัฒน์ การค้า', items: '12 รายการ', amount: '฿24,800', status: 'ตัดสต็อกแล้ว', tone: 'emerald' },
  { id: 'ORD-4091', client: 'หจก. เจริญกิจ ฮาร์ดแวร์', items: '8 รายการ', amount: '฿16,450', status: 'ออกใบกำกับแล้ว', tone: 'indigo' },
  { id: 'ORD-4090', client: 'คุณพิมพ์ชนก (สาขา 2)', items: '5 รายการ', amount: '฿9,200', status: 'กำลังจัดส่ง', tone: 'emerald' },
];

export function HeroSection() {
  const trustIcons = [Code2, CalendarCheck, ShieldCheck];

  return (
    <section className="relative bg-slate-950 text-white border-b border-slate-800/80 surface-architectural overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Clear 3-Second Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900 border border-slate-700/90 text-xs sm:text-[13px] font-medium text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.24] text-white">
              {HERO_CONTENT.headlineLead}{' '}
              <span className="text-indigo-400">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-slate-300 text-[15px] sm:text-base lg:text-[17px] leading-[1.7] max-w-xl">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-[15px] transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm sm:text-[15px] transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>

            {/* Micro-qualifier row for B2B Paid Ads traffic */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                ประเมินราคาและวางโครงสร้างเบื้องต้นฟรี
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                ออกใบเสนอราคาในนามบริษัท / แบ่งชำระตามงวดงาน
              </span>
            </div>
          </div>

          {/* Right Side: Clean Layered Visual Mockup (Desktop Backoffice + Mobile App) */}
          <div className="lg:col-span-6">
            {/* Explicit Mockup Identification Bar */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                <span className="w-2 h-2 rounded-sm bg-indigo-500" />
                {HERO_CONTENT.mockupCaption}
              </span>
              <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                Web Backoffice + Mobile App
              </span>
            </div>

            {/* Layered Hardware Frames (Strictly Scannable, Non-Interactive Showcase) */}
            <div className="relative pb-0 sm:pb-10 sm:pr-4">
              {/* Layer 1: Desktop Monitor / Browser Frame */}
              <div className="rounded-2xl bg-slate-900 border border-slate-700/90 shadow-2xl overflow-hidden">
                {/* Browser Chrome */}
                <div className="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    </div>
                    <div className="ml-1.5 px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400 truncate">
                      ops.sahaitech-client.co.th/dashboard
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-mono font-medium shrink-0">
                    <Monitor className="w-3 h-3" />
                    Web Backoffice
                  </span>
                </div>

                {/* Dashboard Screen Interior */}
                <div className="p-3.5 sm:p-5 bg-slate-925 space-y-3.5 sm:space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-slate-400">ระบบจัดการคลังสินค้าและออเดอร์กลาง</p>
                      <p className="text-sm font-semibold text-white">ภาพรวมการดำเนินงานวันนี้</p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-[11px] text-emerald-300 shrink-0">
                      <Bell className="w-3 h-3" />
                      <span>LINE Sync ปกติ</span>
                    </div>
                  </div>

                  {/* 3 KPI Tiles */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-slate-800">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="truncate">ยอดขายวันนี้</span>
                        <TrendingUp className="w-3 h-3 text-emerald-400 shrink-0 hidden sm:block" />
                      </div>
                      <p className="font-mono text-xs sm:text-base font-semibold text-white mt-1">
                        ฿184,250
                      </p>
                      <p className="text-[10px] text-emerald-400 mt-0.5 truncate">+18.4% วันนี้</p>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-slate-800">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="truncate">ออเดอร์รวม</span>
                        <Package className="w-3 h-3 text-indigo-400 shrink-0 hidden sm:block" />
                      </div>
                      <p className="font-mono text-xs sm:text-base font-semibold text-white mt-1">
                        68 บิล
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">ตัดสต็อกครบ</p>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-slate-800">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="truncate">สถานะคลัง</span>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 hidden sm:block" />
                      </div>
                      <p className="font-mono text-xs sm:text-base font-semibold text-emerald-400 mt-1">
                        98.4%
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">พร้อมส่ง 3 สาขา</p>
                    </div>
                  </div>

                  {/* Recent Orders + Subtle 7-Day Bar Chart (calculated clearance for Mobile Frame on sm+) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start pb-0 sm:pb-5">
                    <div className="sm:col-span-7 rounded-xl bg-slate-950/85 border border-slate-800 p-3">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2 mb-2 border-b border-slate-800/90">
                        <span>รายการออเดอร์ล่าสุด</span>
                        <span>สถานะ</span>
                      </div>
                      <div className="space-y-2">
                        {MOCK_ORDERS.map((row) => (
                          <div
                            key={row.id}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="min-w-0 truncate">
                              <span className="font-mono text-slate-400 mr-1">{row.id}</span>
                              <span className="text-slate-200">{row.client}</span>
                            </div>
                            <span
                              className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                                row.tone === 'emerald'
                                  ? 'bg-emerald-500/15 text-emerald-300'
                                  : 'bg-indigo-500/15 text-indigo-300'
                              }`}
                            >
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Subtle 7-day volume bar visualization */}
                    <div className="hidden sm:flex sm:col-span-5 flex-col justify-between rounded-xl bg-slate-950/60 border border-slate-800/70 p-3 h-[116px]">
                      <span className="text-[10px] text-slate-500">ยอดย้อนหลัง 7 วัน</span>
                      <div className="flex items-end gap-1.5 h-14 pt-2">
                        {REVENUE_BARS.map((height, idx) => (
                          <div
                            key={idx}
                            className={`flex-1 rounded-t ${
                              idx === REVENUE_BARS.length - 1 ? 'bg-emerald-400/80' : 'bg-indigo-500/45'
                            }`}
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 2: Overlapping Mobile Phone Frame */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 w-full sm:w-[196px] xl:w-[216px] rounded-[22px] bg-slate-950 border-2 border-slate-700 p-3 shadow-2xl">
                <div className="flex items-center justify-between mb-2.5 px-0.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-mono font-medium">
                    <Smartphone className="w-3 h-3" />
                    Mobile App
                  </span>
                  <div className="w-8 h-1 rounded-full bg-slate-800" />
                </div>

                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0">
                      <QrCode className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">สแกนรับสินค้า / คิวงาน</p>
                      <p className="text-[10px] text-slate-400">iOS & Android (Flutter)</p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400">สถานะล่าสุด</span>
                      <span className="font-mono font-semibold text-emerald-400">#ORD-4092</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className="w-4/5 h-full rounded-full bg-emerald-400" />
                    </div>
                    <p className="text-[10px] text-slate-300">
                      อัปเดตเข้าหลังบ้านและแจ้งเตือน LINE แล้ว
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Concise Trust Highlights Underneath Mockup */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
              {HERO_CONTENT.trustHighlights.map((item, idx) => {
                const Icon = trustIcons[idx];
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800"
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        idx === 1 ? 'text-emerald-400' : 'text-indigo-400'
                      }`}
                    />
                    <span className="text-xs font-medium text-slate-200 leading-snug">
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
