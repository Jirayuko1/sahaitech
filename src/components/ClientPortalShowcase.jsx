import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  FolderOpen,
  PlayCircle,
  Check,
  Circle,
  Home,
  FolderKanban,
  FileText,
  Bell,
  Settings,
  User,
  X,
  Lock,
} from 'lucide-react';

const PORTAL_HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'อัปเดตงานแบบเรียลไทม์',
    description: 'ติดตามความคืบหน้าและไทม์ไลน์ได้ตลอด 24 ชม.',
  },
  {
    icon: ShieldCheck,
    title: 'ปลอดภัยด้วยรหัส PIN 4 หลัก',
    description: 'เข้าถึงเฉพาะผู้เกี่ยวข้อง พร้อมลิงก์ตรวจงานจริง',
  },
  {
    icon: FolderOpen,
    title: 'รวมไฟล์และบรีฟในที่เดียว',
    description: 'แนบเอกสารและส่งฟีดแบ็กถึงทีมวิศวกรได้ทันที',
  },
];

const MOCK_PHASES = [
  { num: '01', name: 'Discovery & Architecture', state: 'done' },
  { num: '02', name: 'Core Backend & API', state: 'done' },
  { num: '03', name: 'Client Portal UI', state: 'active' },
  { num: '04', name: 'Production Launch', state: 'pending' },
];

const GUIDE_STEPS = [
  {
    step: '01',
    title: 'รับรหัสโครงการและรหัส PIN 4 หลัก',
    detail: 'ลูกค้าทุกโครงการจะได้รับลิงก์ส่วนตัว (/track) พร้อมรหัสผ่านเฉพาะตั้งแต่วันแรกที่เริ่มพัฒนา',
  },
  {
    step: '02',
    title: 'ตรวจความคืบหน้าและทดสอบระบบบน Staging Link',
    detail: 'เช็กเปอร์เซ็นต์การทำงานครบทั้ง 4 เฟส และคลิกเปิดระบบจริงรุ่นทดสอบได้ทุกสัปดาห์ก่อนส่งมอบ',
  },
  {
    step: '03',
    title: 'แนบไฟล์และฝากคอมเมนต์ถึงทีมวิศวกรโดยตรง',
    detail: 'รวบรวมเอกสารบรีฟ รูปภาพ และประวัติการอัปเดตทั้งหมดไว้ในไทม์ไลน์เดียว ไม่ตกหล่นในแชท',
  },
];

function PortalLaptopMockup({ onOpenPortal }) {
  return (
    <button
      type="button"
      onClick={onOpenPortal}
      aria-label="คลิกเพื่อเปิดห้องติดตามงาน Client Portal"
      className="group block w-full text-left focus-ring rounded-2xl"
    >
      <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
        {/* Sleek MacBook Lid Bezel */}
        <div className="relative mx-auto w-[96%] rounded-t-[18px] sm:rounded-t-[22px] bg-[#0B0C0E] p-2 sm:p-2.5 pb-2.5 border-[2px] border-[#3A3C42] shadow-[0_28px_64px_rgba(0,0,0,0.28)]">
          {/* Subtle Top Camera Notch */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-3 bg-[#0B0C0E] rounded-b-lg z-20 flex items-center justify-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#252830]" />
          </div>

          {/* Crisp Dark-Mode Client Portal Screen */}
          <div className="rounded-[10px] sm:rounded-[12px] bg-[#141518] text-white overflow-hidden border border-white/[0.06]">
            {/* Screen Top Bar */}
            <div className="px-3.5 sm:px-4 py-2.5 bg-[#191B1F] border-b border-white/[0.07] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-white/[0.1] border border-white/[0.14] inline-flex items-center justify-center font-mono text-[9px] font-bold text-white">
                  ST
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-white tracking-tight">
                  Client Portal
                </span>
              </div>
              <div className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center text-white/80">
                <User className="w-3 h-3" />
              </div>
            </div>

            {/* 2-Pane Dashboard Layout */}
            <div className="flex min-h-[215px] sm:min-h-[255px]">
              {/* Left Sidebar */}
              <div className="hidden sm:flex w-[128px] md:w-[144px] bg-[#191B1F]/70 border-r border-white/[0.06] p-2.5 flex-col gap-1 shrink-0 text-[11px]">
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-md bg-white/[0.1] text-white font-medium">
                  <Home className="w-3.5 h-3.5 shrink-0" />
                  <span>หน้าหลัก</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#9CA3AF]">
                  <FolderKanban className="w-3.5 h-3.5 shrink-0" />
                  <span>โปรเจกต์ของฉัน</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#9CA3AF]">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>ไฟล์ที่เกี่ยวข้อง</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#9CA3AF]">
                  <Bell className="w-3.5 h-3.5 shrink-0" />
                  <span>การแจ้งเตือน</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-md text-[#9CA3AF] mt-auto">
                  <Settings className="w-3.5 h-3.5 shrink-0" />
                  <span>ตั้งค่า</span>
                </div>
              </div>

              {/* Right Progress Overview Panel */}
              <div className="flex-1 p-3.5 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                  <span className="text-[#D4D4D4] font-medium">ความคืบหน้าโปรเจกต์ของคุณ</span>
                  <span className="inline-flex items-center gap-1.5 text-[#9CA3AF] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    อัปเดตล่าสุด · 24 ชม.
                  </span>
                </div>

                {/* Big 75% Progress Bar */}
                <div className="flex items-center gap-3.5">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                    75%
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-white/[0.12] overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-white" />
                  </div>
                </div>

                {/* 4 Project Phases */}
                <div className="space-y-1.5 pt-0.5">
                  {MOCK_PHASES.map((phase) => {
                    const isDone = phase.state === 'done';
                    const isActive = phase.state === 'active';

                    return (
                      <div
                        key={phase.num}
                        className={`px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-[11px] sm:text-xs border ${
                          isActive
                            ? 'bg-white/[0.1] border-white/[0.16] text-white'
                            : isDone
                            ? 'bg-white/[0.04] border-white/[0.06] text-[#E5E5E5]'
                            : 'bg-white/[0.02] border-white/[0.04] text-[#737373]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`font-mono text-[10px] font-semibold shrink-0 ${
                              isDone
                                ? 'text-emerald-400'
                                : isActive
                                ? 'text-white'
                                : 'text-[#666666]'
                            }`}
                          >
                            {phase.num}
                          </span>
                          <span className="truncate font-medium">{phase.name}</span>
                        </div>

                        {isDone ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : isActive ? (
                          <Circle className="w-3.5 h-3.5 text-white shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-white/20 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metallic Silver MacBook Base */}
        <div
          aria-hidden="true"
          className="relative mx-auto w-full h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-[#EAECEF] via-[#D1D5DB] to-[#9CA3AF] shadow-[0_18px_36px_rgba(22,22,22,0.22)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-24 h-1.5 rounded-b-md bg-[#9CA3AF]/70" />
        </div>
      </div>
    </button>
  );
}

export function ClientPortalShowcase({ onOpenPortal }) {
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    if (!guideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setGuideOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [guideOpen]);

  return (
    <section
      id="client-portal"
      className="relative py-16 sm:py-22 lg:py-26 bg-white text-[#161616] border-b border-[#EBEBEB] overflow-hidden"
    >
      {/* Sculptural Monochrome Ribbon Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/client-portal-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft left readability veil so dark typography stays razor sharp */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Crisp Concise Copy + Pill CTAs */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-medium text-[#505050]">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#161616]" />
              <span>03 / Client Portal</span>
            </div>

            <h2 className="font-hero-thai text-[28px] sm:text-4xl lg:text-[42px] tracking-[-0.025em] leading-[1.2] text-[#161616]">
              <span className="font-normal">เช็ก</span>
              <strong className="font-bold">ความคืบหน้าโปรเจกต์</strong>
              <span className="font-normal">ได้</span>
              <br />
              <span className="font-normal">ตลอด 24 ชม.</span>{' '}
              <strong className="font-bold">ผ่านห้องติดตามงานส่วนตัว</strong>
            </h2>

            <p className="text-[#505050] text-sm sm:text-[15px] leading-[1.7] max-w-md">
              รับลิงก์ส่วนตัวพร้อมรหัส PIN 4 หลัก เพื่อดูเปอร์เซ็นต์งานจริง ทดสอบระบบบน Staging และส่งไฟล์ถึงทีมวิศวกรได้ในที่เดียว
            </p>

            {/* Dual Pill CTA Buttons (Reference Design) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#161616] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors shadow-[0_10px_24px_rgba(22,22,22,0.16)] focus-ring"
              >
                <span>เข้าสู่ห้องติดตามงาน</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-white/85 hover:bg-[#161616] text-[#161616] hover:text-white border-[1.5px] border-[#161616] font-semibold text-sm transition-colors focus-ring"
              >
                <PlayCircle className="w-4 h-4" />
                <span>ดูวิธีการใช้งาน</span>
              </button>
            </div>

            <p className="text-xs font-mono text-[#505050]">
              รหัสตัวอย่าง: <strong className="text-[#161616]">SHT-2026</strong> · PIN:{' '}
              <strong className="text-[#161616]">1234</strong>
            </p>
          </div>

          {/* Right 7 Columns: Sharp Retina MacBook Showcase */}
          <div className="lg:col-span-7">
            <PortalLaptopMockup onOpenPortal={onOpenPortal} />
          </div>
        </div>

        {/* Bottom Row: 3 Crisp White Feature Cards */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {PORTAL_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E5E5E5] px-5 py-5 flex items-center gap-4 shadow-[0_8px_24px_rgba(22,22,22,0.06)]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] text-[#161616] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#161616] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Usage Guide Modal (Option A) */}
      {guideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-guide-title"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="bg-white text-[#161616] rounded-t-xl sm:rounded-xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EBEBEB] max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#161616] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-md bg-white/[0.08] border border-white/[0.14] text-blue-400 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 id="portal-guide-title" className="font-semibold text-sm text-white truncate">
                    วิธีใช้งานห้องติดตามงาน (Client Portal)
                  </h3>
                  <p className="text-[11px] text-[#B9B9B9] truncate">
                    3 ขั้นตอนง่ายๆ ในการตรวจสอบความคืบหน้าโครงการ
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="ปิดหน้าต่างวิธีใช้งาน"
                className="p-1.5 rounded-md text-[#B9B9B9] hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto thin-scroll">
              <div className="space-y-4">
                {GUIDE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-4"
                  >
                    <span className="w-8 h-8 rounded-md bg-[#161616] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#161616]">{item.title}</h4>
                      <p className="text-xs text-[#505050] leading-relaxed mt-1">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#505050]">รหัสทดลองเข้าใช้งานระบบตัวอย่าง:</span>
                <span className="font-mono font-semibold text-[#161616]">
                  ID: SHT-2026 · PIN: 1234
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setGuideOpen(false);
                    onOpenPortal();
                  }}
                  className="flex-1 min-h-[44px] px-5 rounded-full bg-[#161616] hover:bg-[#2563EB] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-ring"
                >
                  <span>ทดลองเข้าห้องติดตามงานเลย</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  className="min-h-[44px] px-5 rounded-full bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#161616] text-xs font-semibold transition-colors"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
