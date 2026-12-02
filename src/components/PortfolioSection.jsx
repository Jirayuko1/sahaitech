import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CASE_STUDY_FILTERS } from '../data/portfolioData';
import { ProjectCardMedia } from './ProjectCardMedia';
import { Reveal } from './Reveal';

function ProjectCard({ study, onOpenCaseStudy, delay = 0 }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={delay}>
      <article className="group">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(study)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          aria-label={`เปิดดูรายละเอียดโปรเจกต์ ${study.title}`}
          className="block w-full text-left focus-ring rounded-lg"
        >
          <ProjectCardMedia
            image={study.image}
            imageAlt={study.imageAlt}
            previewVideo={study.previewVideo}
            isHovered={hovered}
          />

          {/* Single Crisp Meta Row (Wraps Cleanly on Small 360px Screens) */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-4 sm:mt-5 mb-2.5 sm:mb-3">
            <span className="font-mono text-[11px] sm:text-xs font-medium text-white tracking-[0.04em]">
              {study.code}
              <span className="text-white/30 mx-2">·</span>
              <span className="text-[#B9B9B9]">{study.clientLabel}</span>
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] font-medium text-[#878787] uppercase tracking-[0.06em] shrink-0">
              {study.shortBadge}
            </span>
          </div>

          {/* Concise Bold Project Title */}
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors leading-[1.3] tracking-[-0.015em]">
            {study.title}
          </h3>

          {/* Concise 1–2 Line Summary */}
          <p className="text-sm sm:text-[15px] text-[#B9B9B9] leading-[1.68] mt-2.5 line-clamp-2">
            {study.shortSummary}
          </p>

          {/* Clean Minimalist 1-Line KPI Strip */}
          {study.metrics && study.metrics.length > 0 && (
            <div className="mt-4 pt-3.5 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                {study.metrics.map((m) => (
                  <div key={m.label} className="inline-flex items-baseline gap-1.5">
                    <span className="font-mono text-sm sm:text-[15px] font-bold text-white">
                      {m.value}
                    </span>
                    <span className="text-[11px] text-[#878787]">{m.label}</span>
                  </div>
                ))}
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 group-hover:text-blue-400 transition-colors shrink-0">
                <span>ดูรายละเอียด</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          )}
        </button>
      </article>
    </Reveal>
  );
}

export function PortfolioSection({
  onOpenCaseStudy,
  activeFilter: controlledFilter,
  onFilterChange,
}) {
  const [internalFilter, setInternalFilter] = useState('all');
  const activeFilter = controlledFilter ?? internalFilter;
  const setActiveFilter = (next) => {
    if (onFilterChange) onFilterChange(next);
    else setInternalFilter(next);
  };

  const filteredStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.demoType === activeFilter);

  const isSingleResult = filteredStudies.length === 1;

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-22 lg:py-28 bg-[#161616] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Netguru Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-blue-400 tracking-[0.04em] mb-3">
                02 / SELECTED WORK
              </p>
              <h2 className="font-hero-thai text-[28px] sm:text-4xl lg:text-[42px] tracking-[-0.02em] leading-[1.2] text-white">
                <span className="font-normal text-white/75">ตัวอย่างผลงานจริงที่ออกแบบจาก</span>{' '}
                <strong className="font-bold text-white">ปัญหาหน้างานธุรกิจ</strong>
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#B9B9B9] max-w-md leading-[1.7]">
              คลิกที่โปรเจกต์เพื่อดูรายละเอียดการออกแบบ ขั้นตอนการทำงาน และทดลองใช้งานระบบตัวอย่างแบบเต็มหน้าจอ
            </p>
          </div>
        </Reveal>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="กรองตัวอย่างผลงานตามหมวดหมู่ธุรกิจ"
          className="flex items-center gap-2 overflow-x-auto thin-scroll pb-4 mb-6 sm:mb-9 -mx-4 px-4 sm:mx-0 sm:px-0"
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
                    ? 'bg-white border-white text-[#161616]'
                    : 'bg-transparent border-white/[0.16] text-[#B9B9B9] hover:border-white/50 hover:text-white'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    selected ? 'text-[#505050]' : 'text-[#878787]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Minimalist Netguru UBS-Style Project Grid with Clean KPI Strip */}
        <div
          className={`grid gap-x-8 gap-y-12 sm:gap-y-14 ${
            isSingleResult
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredStudies.map((study, idx) => (
            <ProjectCard
              key={study.id}
              study={study}
              onOpenCaseStudy={onOpenCaseStudy}
              delay={(idx % 2) * 90}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
