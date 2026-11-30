import React from 'react';
import { CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
import { WORK_PROCESS_STEPS, FAIR_TERMS, TECH_STACK } from '../data/portfolioData';

function TechLogo({ name }) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 15.5V8.5L16.5 17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.5V13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400" fill="currentColor">
          <path d="M13.3 21.2c-.5.6-1.5.2-1.5-.6V13h7.1c.9 0 1.4 1 .8 1.7l-6.4 6.5zM10.7 2.8c.5-.6 1.5-.2 1.5.6V11H5.1c-.9 0-1.4-1-.8-1.7l6.4-6.5z" />
        </svg>
      );
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400" fill="currentColor">
          <path d="M14.2 2.5L4.5 12.2l3 3L20.2 2.5h-6zM14.2 11.4l-4.8 4.8 4.8 4.8h6l-4.8-4.8 4.8-4.8h-6z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="1.6">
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
    <section id="process" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Work Process &amp; Architecture
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 tracking-tight leading-[1.25] mt-2">
            ขั้นตอนการทำงาน 4 ขั้นตอนที่ตรวจสอบได้จริง
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
            กำหนดสิ่งส่งมอบชัดเจนในทุกเฟส ลดความเสี่ยงเรื่องงานไม่ตรงสเปกหรือล่าช้าเกินกำหนด
          </p>
        </div>

        {/* 4-Step Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {WORK_PROCESS_STEPS.map((item, index) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`w-10 h-10 rounded-xl font-mono text-sm font-bold flex items-center justify-center ${
                      index === 3
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-950 text-white'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    PHASE {index + 1}/4
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-[11px] font-mono text-slate-400 uppercase">สิ่งส่งมอบในขั้นตอนนี้</p>
                <p className="text-xs font-semibold text-slate-800 mt-1 flex items-start gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item.deliverable}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fair Terms + Tech Stack Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Fair Terms & Guarantee */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>มาตรฐานสัญญาและการรับประกัน</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                เงื่อนไขการทำงานที่ชัดเจนและแฟร์กับเจ้าของธุรกิจ
              </h3>

              <div className="space-y-4 mt-5">
                {FAIR_TERMS.map((term) => (
                  <div key={term.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{term.title}</p>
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
          <div className="lg:col-span-7 bg-slate-950 text-white rounded-2xl border border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-400">
                    Production Tech Stack
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                    เทคโนโลยีมาตรฐานสากลที่รองรับการเติบโตระยะยาว
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Clean Code • Maintainable
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {TECH_STACK.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                          <TechLogo name={tech.name} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-white leading-tight">{tech.name}</p>
                          <p className="font-mono text-[10px] text-slate-400">{tech.role}</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{tech.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-5 pt-4 border-t border-slate-800">
              ทุกโปรเจกต์จัดเก็บโค้ดบน Git พร้อมเอกสารการติดตั้ง (Deployment Docs) เพื่อให้ทีมภายในของคุณหรือนักพัฒนาในอนาคตรับช่วงต่อได้ทันที
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
