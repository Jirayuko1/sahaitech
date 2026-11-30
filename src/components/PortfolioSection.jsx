import React, { useState } from 'react';
import { Play, ArrowUpRight, Clock } from 'lucide-react';
import { CASE_STUDIES, CASE_STUDY_FILTERS } from '../data/portfolioData';

export function PortfolioSection({ onOpenDemo }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.demoType === activeFilter);

  const isSingleResult = filteredStudies.length === 1;

  return (
    <section
      id="portfolio"
      className="py-14 sm:py-18 lg:py-24 bg-slate-50 text-slate-900 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 mb-2">
              02 — ตัวอย่างผลงานจริง
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-slate-950 tracking-[-0.02em] leading-[1.24]">
              ตัวอย่างผลงานจริงที่ออกแบบจากปัญหาหน้างานธุรกิจ
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            เลือกดูตามหมวดหมู่ธุรกิจของคุณ แล้วกด{' '}
            <span className="text-slate-950 font-semibold">“ทดลองใช้งานระบบตัวอย่าง”</span>{' '}
            เพื่อตรวจสอบรูปแบบหน้าจอและขั้นตอนการทำงานจริงได้ทันที
          </p>
        </div>

        {/* Interactive Business Category Filter Bar */}
        <div
          role="tablist"
          aria-label="กรองตัวอย่างผลงานตามหมวดหมู่ธุรกิจ"
          className="flex items-center gap-2 overflow-x-auto thin-scroll pb-4 mb-4 sm:mb-6 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {CASE_STUDY_FILTERS.map((filter) => {
            const selected = activeFilter === filter.key;
            const count =
              filter.key === 'all'
                ? CASE_STUDIES.length
                : CASE_STUDIES.filter((s) => s.demoType === filter.key).length;

            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl text-xs sm:text-[13px] font-medium border transition-all focus-ring ${
                  selected
                    ? 'bg-slate-950 border-slate-950 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    selected ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Case Studies Grid */}
        <div
          className={`grid gap-6 ${
            isSingleResult
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Full-bleed Studio Product Photograph with Interactive System Preview Pill */}
                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  aria-label={`เปิดดูตัวอย่างระบบของ ${study.title}`}
                  className="block relative w-full aspect-[16/9] bg-slate-950 overflow-hidden text-left focus-ring"
                >
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/[0.14] font-mono text-[10px] font-semibold text-white">
                    {study.code}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 group-hover:bg-blue-600 text-slate-950 group-hover:text-white text-xs font-semibold shadow-md transition-colors">
                    <Play className="w-3 h-3 fill-current" />
                    <span>ดูตัวอย่างระบบจริง</span>
                  </span>
                </button>

                {/* Prominent KPI Strip Immediately Below Photo (1-Second ROI Scan) */}
                <div className="px-5 sm:px-6 py-3.5 bg-slate-50/90 border-b border-slate-200/80 grid grid-cols-2 gap-4">
                  {study.metrics.map((m) => (
                    <div key={m.label} className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-mono text-base sm:text-lg font-bold text-emerald-700 tracking-tight">
                        {m.value}
                      </span>
                      <span className="text-[11px] sm:text-xs text-slate-600">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Narrative Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-md">
                      {study.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <Clock className="w-3 h-3" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  <h3 className="text-[17px] sm:text-lg font-semibold text-slate-950 leading-snug">
                    {study.title}
                  </h3>

                  {/* Problem -> Solution side-by-side on md+ */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500">ปัญหาเดิมของลูกค้า</p>
                      <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed mt-1">
                        {study.painPoint}
                      </p>
                    </div>

                    <div className="md:pl-4 md:border-l md:border-slate-200">
                      <p className="text-[11px] font-semibold text-blue-700">สิ่งที่พัฒนาให้</p>
                      <p className="text-[13px] sm:text-sm text-slate-700 leading-relaxed mt-1">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Business Result Sentence */}
                  <div className="pt-3.5 border-t border-slate-100">
                    <p className="text-[11px] font-semibold text-emerald-700">ผลลัพธ์ที่ได้</p>
                    <p className="text-[13px] sm:text-sm font-semibold text-slate-900 leading-relaxed mt-1">
                      {study.result}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Tech Tags + Primary Live Demo Button */}
              <div className="px-5 sm:px-6 py-4 bg-slate-50/70 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-0 sm:h-9 px-4 rounded-lg bg-slate-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors shrink-0 focus-ring"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>ทดลองใช้งานระบบตัวอย่าง</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
