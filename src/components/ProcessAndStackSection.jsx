import React from 'react';
import {
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  MessageSquare,
  LayoutTemplate,
  Code2,
  ArrowRight,
} from 'lucide-react';
import { WORK_PROCESS_STEPS, FAIR_TERMS, TECH_STACK } from '../data/portfolioData';

const STEP_ICONS = [MessageSquare, LayoutTemplate, Code2, ShieldCheck];

function TechLogo({ name }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 15.5V8.5L16.5 17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.5V13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald-400" fill="currentColor">
          <path d="M13.3 21.2c-.5.6-1.5.2-1.5-.6V13h7.1c.9 0 1.4 1 .8 1.7l-6.4 6.5zM10.7 2.8c.5-.6 1.5-.2 1.5.6V11H5.1c-.9 0-1.4-1-.8-1.7l6.4-6.5z" />
        </svg>
      );
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-sky-400" fill="currentColor">
          <path d="M14.2 2.5L4.5 12.2l3 3L20.2 2.5h-6zM14.2 11.4l-4.8 4.8 4.8 4.8h6l-4.8-4.8 4.8-4.8h-6z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="8.5" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="13" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="8.5" y="6" width="3.5" height="3" rx="0.5" />
          <rect x="13" y="6" width="3.5" height="3" rx="0.5" />
          <path d="M3 14.5H19.5C19.5 17.8 16.5 19.5 11.5 19.5C6.2 19.5 3.5 17.6 3 14.5Z" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function ProcessAndStackSection() {
  return (
    <section
      id="process"
      className="relative py-16 sm:py-22 lg:py-28 bg-white text-[#161616] border-b border-[#EBEBEB] overflow-hidden"
    >
      {/* Subtle Light Architectural Wave Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px] z-0">
        <img
          src="/images/process-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Top Corporate Process Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3.5">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-medium text-[#505050] tracking-[0.06em]">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#161616]" />
              <span>04 / OUR PROCESS</span>
            </div>

            <h2 className="font-hero-thai text-[28px] sm:text-4xl lg:text-[44px] tracking-[-0.025em] leading-[1.18] text-[#161616]">
              <span className="font-normal">ขั้นตอนการทำงาน 4 ขั้นตอน</span>
              <br />
              <strong className="font-bold">ที่ตรวจสอบได้จริง</strong>
            </h2>

            <p className="text-[#505050] text-sm sm:text-[15px] max-w-xl leading-[1.7]">
              วางแผนและส่งมอบงานเป็นระยะ พร้อมเอกสารและระบบให้ตรวจสอบทุกสัปดาห์ เพื่อให้งานเสร็จตรงตามขอบเขตและเวลา
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-[#161616] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors shadow-[0_10px_24px_rgba(22,22,22,0.14)] focus-ring"
            >
              <span>นัดคุยขอบเขตโครงการ</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4 Connected Black-Circle Process Cards (Reference Upper Design) */}
        <div className="relative pt-5">
          {/* Desktop Horizontal Connecting Line Through the 4 Black Circles */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-[#D4D4D4] z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-6">
            {WORK_PROCESS_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[index] || ShieldCheck;

              return (
                <div
                  key={item.step}
                  className="relative bg-white rounded-2xl border border-[#E5E5E5] hover:border-[#C8C8C8] shadow-[0_12px_32px_rgba(22,22,22,0.06)] hover:shadow-[0_18px_42px_rgba(22,22,22,0.09)] transition-all duration-200 pt-10 pb-6 px-5 sm:px-6 text-center flex flex-col justify-between"
                >
                  {/* Solid Black Circle Number Perched on Top Edge */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#161616] text-white font-mono text-sm font-bold flex items-center justify-center shadow-[0_6px_16px_rgba(22,22,22,0.22)] ring-4 ring-white">
                    {item.step}
                  </div>

                  <div>
                    {/* Clean Monochrome Corporate Icon Box */}
                    <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] text-[#161616] flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-[16px] sm:text-[17px] font-bold text-[#161616] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[13px] text-[#505050] leading-[1.68] mt-2.5">
                      {item.description}
                    </p>
                  </div>

                  {/* Crisp Dark Deliverable Pill (No fake chevron, uniform icon) */}
                  <div className="mt-6 pt-1">
                    <div className="w-full rounded-full bg-[#161616] text-white px-3.5 py-2 text-[11px] font-medium inline-flex items-center justify-center gap-1.5 leading-snug">
                      <FileCheck2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span className="truncate">ส่งมอบ: {item.deliverable}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lower Section Preserved in Existing Design: Fair Terms (Left) + Tech Stack (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Fair Terms */}
          <div className="lg:col-span-5 rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>การรับประกันและเงื่อนไข</span>
              </div>
              <h3 className="text-xl font-bold text-[#161616] tracking-[-0.015em]">
                มาตรฐานสัญญาและเงื่อนไขการส่งมอบงาน
              </h3>

              <div className="space-y-5 mt-6">
                {FAIR_TERMS.map((term) => (
                  <div key={term.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-bold text-[#161616]">{term.title}</p>
                      <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed mt-1">
                        {term.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack Logo Wall */}
          <div className="lg:col-span-7 rounded-xl bg-[#161616] text-white border border-[#2E2E2E] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <p className="font-mono text-xs text-blue-400">TECHNOLOGY STACK</p>
                <h3 className="text-xl font-bold text-white mt-1 tracking-[-0.015em]">
                  เทคโนโลยีมาตรฐานสากลสำหรับระบบองค์กร
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-md bg-[#222222] border border-white/[0.08] hover:border-white/[0.2] p-3.5 space-y-2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded bg-[#161616] border border-white/[0.1] flex items-center justify-center shrink-0">
                        <TechLogo name={tech.name} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-xs sm:text-[13px] text-white leading-tight truncate">
                          {tech.name}
                        </p>
                        <p className="font-mono text-[10px] text-[#B9B9B9] truncate">{tech.role}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-[#D4D4D4] leading-relaxed">{tech.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#B9B9B9] mt-6 pt-4 border-t border-white/[0.1]">
              ทุกโครงการจัดเก็บโค้ดบน Git พร้อมเอกสารการติดตั้งระบบ เพื่อให้ทีมภายในหรือนักพัฒนาในอนาคตสามารถดูแลและพัฒนาต่อได้ทันที
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
