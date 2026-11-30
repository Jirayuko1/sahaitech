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
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#F7F8F8]" fill="none">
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
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#8A94FF]" fill="none" stroke="currentColor" strokeWidth="1.6">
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
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#8A94FF] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5E6AD2]" />
            <span>WORK PROCESS &amp; ARCHITECTURE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#F7F8F8] tracking-[-0.02em] leading-[1.25]">
            ขั้นตอนการทำงาน 4 ขั้นตอนที่ตรวจสอบได้จริง
          </h2>
          <p className="text-[#8A8F98] text-sm sm:text-base leading-relaxed mt-3">
            กำหนดสิ่งส่งมอบชัดเจนในทุกเฟส ลดความเสี่ยงเรื่องงานไม่ตรงสเปกหรือล่าช้าเกินกำหนด
          </p>
        </div>

        {/* 4-Step Unified Linear Hairline Grid */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0E1013] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] overflow-hidden">
          {WORK_PROCESS_STEPS.map((item, index) => (
            <div key={item.step} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`w-8 h-8 rounded-lg font-mono text-xs font-semibold flex items-center justify-center border ${
                      index === 3
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                        : 'bg-white/[0.04] border-white/[0.1] text-[#F7F8F8]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono text-[10px] text-[#62666D]">PHASE 0{index + 1}</span>
                </div>

                <h3 className="text-base font-semibold text-[#F7F8F8] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#8A8F98] leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <p className="text-[10px] font-mono text-[#62666D] uppercase">DELIVERABLE</p>
                <p className="text-xs font-medium text-[#D0D6E0] mt-1 flex items-start gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item.deliverable}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fair Terms + Tech Stack Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Fair Terms */}
          <div className="lg:col-span-5 linear-card rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>WARRANTY &amp; TERMS</span>
              </div>
              <h3 className="text-lg font-semibold text-[#F7F8F8]">
                เงื่อนไขการทำงานที่โปร่งใสสำหรับเจ้าของธุรกิจ
              </h3>

              <div className="space-y-4 mt-5">
                {FAIR_TERMS.map((term) => (
                  <div key={term.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#F7F8F8]">{term.title}</p>
                      <p className="text-xs text-[#8A8F98] leading-relaxed mt-0.5">
                        {term.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="lg:col-span-7 linear-card rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#8A94FF]">
                    PRODUCTION TECH STACK
                  </p>
                  <h3 className="text-lg font-semibold text-[#F7F8F8] mt-1">
                    เทคโนโลยีมาตรฐานสากลที่รองรับการขยายระยะยาว
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[#62666D]">Clean Architecture</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-lg bg-[#08090A] border border-white/[0.07] hover:border-white/[0.14] p-3.5 space-y-2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                        <TechLogo name={tech.name} />
                      </div>
                      <div>
                        <p className="font-medium text-[13px] text-[#F7F8F8] leading-tight">
                          {tech.name}
                        </p>
                        <p className="font-mono text-[10px] text-[#62666D]">{tech.role}</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-[#8A8F98] leading-relaxed">{tech.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#62666D] mt-5 pt-4 border-t border-white/[0.06]">
              ทุกโปรเจกต์จัดเก็บโค้ดบน Git พร้อมเอกสาร Deployment Docs เพื่อให้ทีมภายในหรือนักพัฒนาในอนาคตรับช่วงต่อได้ทันที
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
