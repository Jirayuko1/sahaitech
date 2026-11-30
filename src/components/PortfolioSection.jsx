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
      className="py-16 sm:py-22 lg:py-28 bg-[#F5F5F5] text-[#161616] border-b border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Netguru Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#2563EB] tracking-[0.04em] mb-3">
              02 / SELECTED WORK
            </p>
            <h2 className="text-[26px] sm:text-4xl lg:text-[42px] tracking-[-0.025em] leading-[1.2] text-[#161616]">
              <span className="font-normal text-[#505050]">ตัวอย่างผลงานจริงที่ออกแบบจาก</span>{' '}
              <strong className="font-bold text-[#161616]">ปัญหาหน้างานธุรกิจ</strong>
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#505050] max-w-md leading-[1.7]">
            เลือกดูตามหมวดหมู่ธุรกิจของคุณ แล้วกด{' '}
            <span className="text-[#161616] font-semibold">“ทดลองใช้งานระบบตัวอย่าง”</span>{' '}
            เพื่อตรวจสอบรูปแบบหน้าจอและขั้นตอนการทำงานจริงได้ทันที
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="กรองตัวอย่างผลงานตามหมวดหมู่ธุรกิจ"
          className="flex items-center gap-2 overflow-x-auto thin-scroll pb-4 mb-5 sm:mb-7 -mx-4 px-4 sm:mx-0 sm:px-0"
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
                className={`shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-md text-xs sm:text-[13px] font-semibold border transition-all focus-ring ${
                  selected
                    ? 'bg-[#161616] border-[#161616] text-white'
                    : 'bg-white border-[#EBEBEB] text-[#505050] hover:border-[#161616]/40 hover:text-[#161616]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    selected ? 'text-[#B9B9B9]' : 'text-[#878787]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Netguru 2-Column Editorial Case Study Grid */}
        <div
          className={`grid gap-6 lg:gap-8 ${
            isSingleResult
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group bg-white rounded-xl border border-[#EBEBEB] hover:border-[#C8C8C8] hover:shadow-[0_20px_48px_rgba(22,22,22,0.08)] transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Full-Bleed Showcase Media */}
                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  aria-label={`เปิดดูตัวอย่างระบบของ ${study.title}`}
                  className="block relative w-full aspect-[16/9] bg-[#161616] overflow-hidden text-left focus-ring"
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
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161616]/85 via-[#161616]/25 to-transparent"
                  />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#161616]/85 backdrop-blur-sm border border-white/[0.15] font-mono text-[10px] font-medium text-white">
                    {study.code}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white group-hover:bg-[#2563EB] text-[#161616] group-hover:text-white text-xs font-semibold shadow-md transition-colors">
                    <Play className="w-3 h-3 fill-current" />
                    <span>ดูตัวอย่างระบบจริง</span>
                  </span>
                </button>

                {/* Prominent KPI Strip */}
                <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#EBEBEB] grid grid-cols-2 gap-4">
                  {study.metrics.map((m) => (
                    <div key={m.label} className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-mono text-lg sm:text-xl font-bold text-[#161616] tracking-tight">
                        {m.value}
                      </span>
                      <span className="text-[11px] sm:text-xs text-[#878787]">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Narrative Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#2563EB]">
                      {study.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#878787]">
                      <Clock className="w-3 h-3" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-[20px] font-bold text-[#161616] leading-snug tracking-[-0.015em]">
                    {study.title}
                  </h3>

                  {/* Problem -> Solution Editorial Columns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="text-[11px] font-mono font-medium text-[#878787] uppercase tracking-wide">
                        ปัญหาเดิมของลูกค้า
                      </p>
                      <p className="text-[13px] sm:text-sm text-[#505050] leading-relaxed mt-1.5">
                        {study.painPoint}
                      </p>
                    </div>

                    <div className="md:pl-4 md:border-l md:border-[#EBEBEB]">
                      <p className="text-[11px] font-mono font-medium text-[#2563EB] uppercase tracking-wide">
                        สิ่งที่พัฒนาให้
                      </p>
                      <p className="text-[13px] sm:text-sm text-[#333333] leading-relaxed mt-1.5">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Business Result */}
                  <div className="pt-4 border-t border-[#EBEBEB]">
                    <p className="text-[11px] font-mono font-medium text-emerald-700 uppercase tracking-wide">
                      ผลลัพธ์ทางธุรกิจ
                    </p>
                    <p className="text-[13px] sm:text-sm font-semibold text-[#161616] leading-relaxed mt-1">
                      {study.result}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Tech Tags + Interactive Preview CTA */}
              <div className="px-6 py-4 bg-[#FAFAFA] border-t border-[#EBEBEB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white border border-[#EBEBEB] text-[10px] font-mono text-[#505050]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-0 sm:h-10 px-4 rounded-md bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors shrink-0 focus-ring"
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
