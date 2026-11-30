import React from 'react';
import {
  FileCheck2,
  ShieldCheck,
  MessageSquare,
  LayoutTemplate,
  Code2,
  ArrowRight,
  Check,
  FileCode2,
  Headphones,
  Calendar,
} from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../data/portfolioData';

const STEP_ICONS = [MessageSquare, LayoutTemplate, Code2, ShieldCheck];

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'แบ่งชำระตามผลงานจริง',
    line1: '3 งวด (40% / 30% / 30%)',
    line2: 'ตามความคืบหน้าแต่ละเฟส',
  },
  {
    icon: FileCode2,
    title: 'ส่งมอบ Source Code 100%',
    line1: 'เป็นเจ้าของโค้ดเต็มรูปแบบ',
    line2: 'ไม่มีค่าใช้จ่ายผูกมัดรายเดือน',
  },
  {
    icon: Headphones,
    title: 'รับประกันแก้ไขบั๊ก 90 วัน',
    line1: 'ทีมวิศวกรดูแลหลังส่งมอบ',
    line2: 'แก้ไขข้อผิดพลาดภายใน 90 วัน',
  },
];

function ProcessLaptopVisual() {
  return (
    <div className="relative mx-auto max-w-[440px] lg:max-w-none lg:ml-auto lg:w-[92%] pt-2">
      {/* Sleek Monochrome Angled Laptop Frame */}
      <div className="relative">
        {/* Top Lid / Screen */}
        <div className="relative mx-auto w-[92%] rounded-t-[16px] sm:rounded-t-[18px] bg-[#0B0C0E] p-2 border-[2px] border-[#3F3F46] shadow-[0_26px_58px_rgba(22,22,22,0.22)]">
          {/* Subtle Camera Notch */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-2.5 bg-[#0B0C0E] rounded-b-md z-10 flex items-center justify-center"
          >
            <span className="w-1 h-1 rounded-full bg-[#27272A]" />
          </div>

          {/* Abstract Monochrome Sculptural Wallpaper Screen */}
          <div className="relative aspect-[16/10] rounded-[9px] bg-[#141518] overflow-hidden">
            <svg
              viewBox="0 0 640 400"
              className="w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="screenBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#26272B" />
                  <stop offset="55%" stopColor="#121316" />
                  <stop offset="100%" stopColor="#090A0C" />
                </linearGradient>
                <linearGradient id="screenCurve1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.88" />
                  <stop offset="60%" stopColor="#A1A1AA" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#18181B" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="screenCurve2" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#27272A" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <rect width="640" height="400" fill="url(#screenBg)" />
              <path
                d="M-40 310 C120 120, 320 40, 680 120 L680 420 L-40 420 Z"
                fill="#1D1E22"
              />
              <path
                d="M120 -30 C230 140, 380 200, 660 80 L660 240 C420 320, 210 260, 40 420 L-30 420 Z"
                fill="url(#screenCurve1)"
              />
              <path
                d="M280 420 C340 240, 490 170, 660 210 L660 420 Z"
                fill="url(#screenCurve2)"
              />
            </svg>
          </div>
        </div>

        {/* Metallic Silver Laptop Base */}
        <div
          aria-hidden="true"
          className="relative mx-auto w-full h-3 rounded-b-xl bg-gradient-to-b from-[#ECEEF1] via-[#D1D5DB] to-[#9CA3AF] shadow-[0_18px_34px_rgba(22,22,22,0.2)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-b-md bg-[#9CA3AF]/75" />
        </div>

        {/* Crisp Floating Frosted Status Pill (Matches Reference Layout) */}
        <div className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 z-20 rounded-xl bg-white/90 backdrop-blur-md border border-white shadow-[0_16px_38px_rgba(22,22,22,0.16)] px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#161616] text-white flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[2.5]" />
          </span>
          <div className="text-left leading-tight">
            <p className="text-xs sm:text-[13px] font-bold text-[#161616]">
              อัปเดตความคืบหน้า
            </p>
            <p className="text-[11px] sm:text-xs font-medium text-[#505050] mt-0.5">
              ทุกสัปดาห์
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProcessAndStackSection() {
  return (
    <section
      id="process"
      className="relative bg-[#FAFAFA] text-[#161616] border-b border-[#E5E5E5] overflow-hidden"
    >
      {/* Top Portion: Light Wave Background + Dramatic Top-Right Monochrome Arc + Header + 4 Black-Circle Cards */}
      <div className="relative pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20">
        {/* Soft Architectural Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/process-bg.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-85"
          />

          {/* Top-Right Sculptural Monochrome Sweeping Arcs Behind Laptop (Matches Reference) */}
          <svg
            viewBox="0 0 800 500"
            className="hidden lg:block absolute top-0 right-0 w-[58%] h-[420px] object-cover"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="arcDark1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1A1A1D" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#0D0D0F" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="arcSilver" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4D4D8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#52525B" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path d="M180 0 C220 210, 420 340, 800 320 L800 0 Z" fill="url(#arcSilver)" />
            <path d="M310 0 C330 190, 500 290, 800 250 L800 0 Z" fill="url(#arcDark1)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Row 1: Editorial Header Left + Sleek Laptop Visual Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E5E5] font-mono text-[11px] font-medium text-[#505050] tracking-[0.06em] shadow-2xs">
                  <span>OUR PROCESS</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#161616]" />
                </span>
                <span aria-hidden="true" className="w-16 sm:w-24 h-px bg-[#D4D4D4]" />
              </div>

              <h2 className="font-hero-thai text-[30px] sm:text-4xl lg:text-[48px] tracking-[-0.025em] leading-[1.16] text-[#161616]">
                <span className="font-normal">ขั้นตอนการทำงาน 4 ขั้นตอน</span>
                <br />
                <strong className="font-bold">ที่ตรวจสอบได้จริง</strong>
              </h2>

              <p className="text-[#505050] text-sm sm:text-[15px] max-w-lg leading-[1.72]">
                วางแผนและส่งมอบงานเป็นระยะ พร้อมอัปเดตความคืบหน้าอย่างต่อเนื่อง มั่นใจได้ว่างานของคุณจะเสร็จตรงตามขอบเขตและเวลา
              </p>
            </div>

            <div className="lg:col-span-6">
              <ProcessLaptopVisual />
            </div>
          </div>

          {/* Row 2: 4 Elevated White Cards with Connected Black Circles 01-04 */}
          <div className="relative pt-5">
            {/* Horizontal Connecting Line Through the 4 Black Circles */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-[#C8C8C8] z-0"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-6">
              {WORK_PROCESS_STEPS.map((item, index) => {
                const Icon = STEP_ICONS[index] || ShieldCheck;

                return (
                  <div
                    key={item.step}
                    className="relative bg-white/95 backdrop-blur-xs rounded-2xl border border-[#E5E5E5] hover:border-[#C8C8C8] shadow-[0_14px_34px_rgba(22,22,22,0.06)] hover:shadow-[0_20px_44px_rgba(22,22,22,0.1)] transition-all duration-200 pt-10 pb-6 px-5 sm:px-6 text-center flex flex-col justify-between"
                  >
                    {/* Solid Black Circle Number */}
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#161616] text-white font-mono text-sm font-bold flex items-center justify-center shadow-[0_6px_16px_rgba(22,22,22,0.22)] ring-4 ring-[#FAFAFA]">
                      {item.step}
                    </div>

                    <div>
                      <div className="w-13 h-13 rounded-2xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#161616] flex items-center justify-center mx-auto mb-5">
                        <Icon className="w-6 h-6 stroke-[1.75]" />
                      </div>

                      <h3 className="text-[16px] sm:text-[17px] font-bold text-[#161616] leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-[13px] text-[#505050] leading-[1.68] mt-2.5">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-1">
                      <div className="w-full rounded-full bg-[#161616] text-white px-3.5 py-2.5 text-[11px] font-medium inline-flex items-center justify-center gap-1.5 leading-snug">
                        <FileCheck2 className="w-3.5 h-3.5 text-white/80 shrink-0" />
                        <span className="truncate">ส่งมอบ: {item.deliverable}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Full-Width "WHY CHOOSE US / ทำไมต้องเลือกเรา?" Strip (Exact Reference Bottom Band) */}
      <div className="relative bg-[#F3F4F6] border-t border-[#E5E5E5] py-10 sm:py-12 overflow-hidden">
        {/* Subtle Bottom-Right Monochrome Wave Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 160"
          className="pointer-events-none hidden lg:block absolute bottom-0 right-0 w-[300px] h-[140px]"
          preserveAspectRatio="none"
        >
          <path d="M120 160 C180 75, 270 30, 360 15 L360 160 Z" fill="#D4D4D8" fillOpacity="0.45" />
          <path d="M210 160 C255 100, 310 65, 360 55 L360 160 Z" fill="#A1A1AA" fillOpacity="0.35" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Col 1: WHY CHOOSE US */}
            <div className="lg:col-span-3 lg:pr-7 space-y-2">
              <p className="font-mono text-[11px] font-medium text-[#737373] tracking-[0.08em] uppercase">
                WHY CHOOSE US
              </p>
              <h3 className="font-hero-thai text-2xl sm:text-[26px] font-bold text-[#161616] tracking-[-0.02em] leading-tight">
                ทำไมต้องเลือกเรา?
              </h3>
              <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed">
                มาตรฐานการทำงานระดับบริษัทที่ดูแลทุกโครงการอย่างใกล้ชิดและตรวจสอบได้จริง
              </p>
            </div>

            {/* Cols 2–4: 3 Core Guarantees Separated by Vertical Hairlines */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D4D4D4] lg:border-x lg:border-[#D4D4D4]">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-4 sm:py-1 sm:px-5 lg:px-6 flex sm:flex-col items-start sm:items-center sm:text-center gap-3.5 sm:gap-2.5"
                  >
                    <Icon className="w-7 h-7 text-[#161616] stroke-[1.6] shrink-0 mt-0.5 sm:mt-0" />
                    <div>
                      <p className="text-sm font-bold text-[#161616] leading-snug">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#505050] leading-relaxed mt-1">
                        {item.line1}
                        <br className="hidden sm:inline" /> {item.line2}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Col 5: Direct Consultation CTA */}
            <div className="lg:col-span-3 lg:pl-7 flex flex-col items-stretch sm:items-start lg:items-center">
              <a
                href="#contact"
                className="w-full min-h-[46px] px-5 rounded-full bg-[#161616] hover:bg-[#2563EB] text-white text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-[0_8px_20px_rgba(22,22,22,0.16)] focus-ring"
              >
                <span>ปรึกษาโปรเจกต์ของคุณวันนี้</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#505050] mt-2.5 w-full text-center">
                <Calendar className="w-3.5 h-3.5 text-[#737373] shrink-0" />
                <span>หรือนัดหมายคุยรายละเอียดได้ฟรี</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
