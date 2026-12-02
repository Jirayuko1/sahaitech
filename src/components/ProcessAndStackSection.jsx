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
import { Reveal } from './Reveal';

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
      <div className="relative">
        {/* Top Lid / Screen */}
        <div className="relative mx-auto w-[92%] rounded-t-[16px] sm:rounded-t-[18px] bg-[#0B0C0E] p-2 border-[2px] border-[#4A4A52] shadow-[0_28px_64px_rgba(0,0,0,0.55)]">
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
                  <stop offset="0%" stopColor="#2A2B30" />
                  <stop offset="55%" stopColor="#141518" />
                  <stop offset="100%" stopColor="#090A0C" />
                </linearGradient>
                <linearGradient id="screenCurve1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#A1A1AA" stopOpacity="0.38" />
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
          className="relative mx-auto w-full h-3 rounded-b-xl bg-gradient-to-b from-[#ECEEF1] via-[#D1D5DB] to-[#9CA3AF] shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-b-md bg-[#9CA3AF]/75" />
        </div>

        {/* Floating White Status Pill (Bottom-Left on Mobile so Laptop Screen Stays Clear) */}
        <div className="absolute left-2 bottom-4 sm:bottom-auto sm:-left-6 sm:top-1/2 sm:-translate-y-1/2 z-20 rounded-xl bg-white/95 backdrop-blur-md border border-white shadow-[0_18px_40px_rgba(0,0,0,0.38)] px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3">
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#161616] text-white flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
          </span>
          <div className="text-left leading-tight">
            <p className="text-[11px] sm:text-[13px] font-bold text-[#161616]">
              อัปเดตความคืบหน้า
            </p>
            <p className="text-[10px] sm:text-xs font-medium text-[#505050] mt-0.5">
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
      className="relative bg-[#161616] text-white border-b border-white/[0.08] overflow-hidden"
    >
      {/* Top Portion: Header + Sleek Laptop + 4 White Cards on Solid #161616 */}
      <div className="pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Row 1: Editorial Header Left + Sleek Laptop Visual Right */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.15] font-mono text-[11px] font-medium text-[#D4D4D4] tracking-[0.06em]">
                  <span>OUR PROCESS</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>
                <span aria-hidden="true" className="w-16 sm:w-24 h-px bg-white/25" />
              </div>

              <h2 className="font-hero-thai text-[30px] sm:text-4xl lg:text-[48px] tracking-[-0.025em] leading-[1.16] text-white">
                <span className="font-normal text-white/85">ขั้นตอนการทำงาน 4 ขั้นตอน</span>
                <br />
                <strong className="font-bold text-white">ที่ตรวจสอบได้จริง</strong>
              </h2>

              <p className="text-[#B9B9B9] text-sm sm:text-[15px] max-w-lg leading-[1.72]">
                วางแผนและส่งมอบงานเป็นระยะ พร้อมอัปเดตความคืบหน้าอย่างต่อเนื่อง มั่นใจได้ว่างานของคุณจะเสร็จตรงตามขอบเขตและเวลา
              </p>
            </div>

            <div className="lg:col-span-6">
              <ProcessLaptopVisual />
            </div>
            </div>
          </Reveal>

          {/* Row 2: 4 Crisp White Cards with Connected Black Circles 01-04 */}
          <div className="relative pt-5">
            {/* Horizontal Connecting Line Through the 4 Circles */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-white/25 z-0"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-6">
              {WORK_PROCESS_STEPS.map((item, index) => {
                const Icon = STEP_ICONS[index] || ShieldCheck;

                return (
                  <Reveal key={item.step} delay={index * 75} className="flex">
                    <div className="relative w-full bg-white text-[#161616] rounded-2xl border border-white/15 shadow-[0_20px_48px_rgba(0,0,0,0.35)] pt-10 pb-6 px-5 sm:px-6 text-center flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
                      {/* Solid Black Circle Number with Crisp White Rim */}
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#161616] text-white font-mono text-sm font-bold flex items-center justify-center border-2 border-white shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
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

                      {/* Full Un-Truncated Dark Deliverable Pill */}
                      <div className="mt-6 pt-1">
                        <div className="w-full rounded-xl bg-[#161616] text-white px-3 py-2.5 text-[11px] font-medium inline-flex items-center justify-center gap-1.5 leading-snug">
                          <FileCheck2 className="w-3.5 h-3.5 text-white/80 shrink-0" />
                          <span>ส่งมอบ: {item.deliverable}</span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Full-Width "WHY CHOOSE US / ทำไมต้องเลือกเรา?" Band on #161616 */}
      <div className="bg-[#161616] border-t border-white/[0.1] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Col 1: WHY CHOOSE US */}
            <div className="lg:col-span-3 lg:pr-7 space-y-2">
              <p className="font-mono text-[11px] font-medium text-[#878787] tracking-[0.08em] uppercase">
                WHY CHOOSE US
              </p>
              <h3 className="font-hero-thai text-2xl sm:text-[26px] font-bold text-white tracking-[-0.02em] leading-tight">
                ทำไมต้องเลือกเรา?
              </h3>
              <p className="text-xs sm:text-[13px] text-[#B9B9B9] leading-relaxed">
                มาตรฐานการทำงานระดับบริษัทที่ดูแลทุกโครงการอย่างใกล้ชิดและตรวจสอบได้จริง
              </p>
            </div>

            {/* Cols 2–4: 3 Core Guarantees Separated by Subtle White Hairlines */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.12] lg:border-x lg:border-white/[0.12]">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-4 sm:py-1 sm:px-5 lg:px-6 flex sm:flex-col items-start sm:items-center sm:text-center gap-3.5 sm:gap-2.5"
                  >
                    <Icon className="w-7 h-7 text-white stroke-[1.6] shrink-0 mt-0.5 sm:mt-0" />
                    <div>
                      <p className="text-sm font-bold text-white leading-snug">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#B9B9B9] leading-relaxed mt-1">
                        {item.line1}
                        <br className="hidden sm:inline" /> {item.line2}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Col 5: Direct Consultation CTA (Crisp White Pill) */}
            <div className="lg:col-span-3 lg:pl-7 flex flex-col items-stretch sm:items-start lg:items-center">
              <a
                href="#contact"
                className="w-full min-h-[46px] px-5 rounded-full bg-white hover:bg-[#E5E5E5] text-[#161616] text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-ring"
              >
                <span>ปรึกษาโปรเจกต์ของคุณวันนี้</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#A3A3A3] mt-2.5 w-full text-center">
                <Calendar className="w-3.5 h-3.5 text-[#878787] shrink-0" />
                <span>หรือนัดหมายคุยรายละเอียดได้ฟรี</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
