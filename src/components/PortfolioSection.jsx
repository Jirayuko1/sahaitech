import React from 'react';
import { Play, ArrowUpRight, Clock } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

export function PortfolioSection({ onOpenDemo }) {
  return (
    <section
      id="portfolio"
      className="py-12 sm:py-16 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#8A909B] mb-2">02 — ตัวอย่างผลงานจริง</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#F7F8F8] tracking-[-0.02em] leading-[1.24]">
              ตัวอย่างผลงานจริงที่ออกแบบจากปัญหาหน้างานธุรกิจ
            </h2>
          </div>
          <p className="text-[13px] sm:text-sm text-[#9DA3AE] max-w-md leading-relaxed">
            ทุกโปรเจกต์ระบุปัญหาเดิม สิ่งที่พัฒนา และผลลัพธ์วัดผลได้ชัดเจน กด{' '}
            <span className="text-[#F7F8F8] font-medium">“ทดลองเล่น Live Demo”</span>{' '}
            เพื่อลองโต้ตอบกับหน้าจอระบบจำลองได้ทันที
          </p>
        </div>

        {/* 2x2 Desktop Bento Grid with Side-by-Side Problem/Solution inside each card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="group linear-card linear-card-hover rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Full-bleed Studio Product Photograph */}
                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  aria-label={`เปิดดู Live Demo ของ ${study.title}`}
                  className="block relative w-full aspect-[16/9] bg-[#0B0C0E] border-b border-white/[0.07] overflow-hidden text-left focus-ring"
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
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/25 to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#08090A]/80 backdrop-blur-md border border-white/[0.12] font-mono text-[10px] font-medium text-[#D0D6E0]">
                    {study.code}
                  </span>
                </button>

                <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
                  {/* Category & Duration */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#9DA3AE] font-medium">{study.category}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8A909B]">
                      <Clock className="w-3 h-3" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[17px] sm:text-lg font-semibold text-[#F7F8F8] leading-snug">
                    {study.title}
                  </h3>

                  {/* Problem -> Solution side-by-side on md+ (compact vertical rhythm on desktop) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div>
                      <p className="text-[11px] font-medium text-[#8A909B]">ปัญหาเดิมของลูกค้า</p>
                      <p className="text-[13px] text-[#9DA3AE] leading-relaxed mt-1">
                        {study.painPoint}
                      </p>
                    </div>

                    <div className="md:pl-4 md:border-l md:border-white/[0.07]">
                      <p className="text-[11px] font-medium text-[#D0D6E0]">สิ่งที่พัฒนาให้</p>
                      <p className="text-[13px] text-[#D0D6E0] leading-relaxed mt-1">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Horizontal Result + KPI Bar */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="sm:max-w-[58%]">
                      <p className="text-[11px] font-medium text-[#8A909B]">ผลลัพธ์ที่ได้</p>
                      <p className="text-[13px] font-medium text-[#F7F8F8] leading-relaxed mt-1">
                        {study.result}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:gap-5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[0.06]">
                      {study.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono text-base sm:text-lg font-semibold text-[#F7F8F8] tracking-tight">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#8A909B] mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Tags + Thumb-friendly Live Demo CTA */}
              <div className="px-5 sm:px-6 py-4 bg-[#0A0B0E] border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-[10px] font-mono text-[#9DA3AE]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-0 sm:h-9 px-4 rounded-lg bg-white/[0.06] hover:bg-[#F7F8F8] text-[#F7F8F8] hover:text-[#08090A] border border-white/[0.1] text-xs font-semibold transition-colors shrink-0 focus-ring"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>ทดลองเล่น Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
