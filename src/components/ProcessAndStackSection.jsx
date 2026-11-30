import React from 'react';
import { CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
import { WORK_PROCESS_STEPS, FAIR_TERMS, TECH_STACK } from '../data/portfolioData';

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
      className="py-14 sm:py-18 lg:py-24 bg-white text-slate-900 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 mb-2">
              04 — ขั้นตอนการทำงานและเทคโนโลยี
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-slate-950 tracking-[-0.02em] leading-[1.24]">
              ขั้นตอนการทำงาน 4 ขั้นตอนที่ตรวจสอบได้จริง
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-[15px] max-w-md leading-relaxed">
            กำหนดสิ่งส่งมอบชัดเจนในทุกเฟส ลดความเสี่ยงเรื่องงานไม่ตรงสเปกหรือล่าช้าเกินกำหนด
          </p>
        </div>

        {/* 4-Step Crisp Light Architectural Hairline Grid */}
        <div className="rounded-2xl border border-slate-200 bg-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden shadow-2xs">
          {WORK_PROCESS_STEPS.map((item, index) => (
            <div
              key={item.step}
              className="bg-white hover:bg-slate-50/80 transition-colors p-5 sm:p-6 lg:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3 sm:mb-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                        index === 3
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-950 text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="sm:hidden text-[15px] font-semibold text-slate-950 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-medium text-slate-400 shrink-0">
                    PHASE 0{index + 1}
                  </span>
                </div>

                <h3 className="hidden sm:block text-base font-semibold text-slate-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed mt-1 sm:mt-2.5">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 sm:mt-6 pt-3.5 sm:pt-4 border-t border-slate-100">
                <p className="text-[10px] font-mono text-slate-400 uppercase">สิ่งส่งมอบ</p>
                <p className="text-xs font-semibold text-slate-800 mt-1 flex items-start gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item.deliverable}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fair Terms (Light) + Tech Stack (Dark Obsidian Accent Panel) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Fair Terms */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 mb-2.5">
                <ShieldCheck className="w-4 h-4" />
                <span>การรับประกันและเงื่อนไข</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-950">
                เงื่อนไขการทำงานที่โปร่งใสสำหรับเจ้าของธุรกิจ
              </h3>

              <div className="space-y-4 mt-5">
                {FAIR_TERMS.map((term) => (
                  <div key={term.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{term.title}</p>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5">
                        {term.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B1120] text-white border border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
                <div>
                  <p className="font-mono text-xs text-blue-300">เทคโนโลยีที่ใช้พัฒนา</p>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mt-1">
                    มาตรฐานสากลที่รองรับการขยายระยะยาว
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  Clean Architecture
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.16] p-3 sm:p-3.5 space-y-2 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#090C12] border border-white/[0.1] flex items-center justify-center shrink-0">
                        <TechLogo name={tech.name} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-xs sm:text-[13px] text-white leading-tight truncate">
                          {tech.name}
                        </p>
                        <p className="font-mono text-[10px] text-slate-400 truncate">{tech.role}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{tech.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-5 pt-4 border-t border-white/[0.08]">
              ทุกโปรเจกต์จัดเก็บโค้ดบน Git พร้อมเอกสาร Deployment Docs เพื่อให้ทีมภายในหรือนักพัฒนาในอนาคตรับช่วงต่อได้ทันที
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
