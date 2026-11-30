import React from 'react';
import { Play, ArrowUpRight, Clock } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

/**
 * Bespoke schematic mini-preview per case study so every card looks like
 * real shipped software instead of decorative stock gradients.
 */
function CaseSchematicPreview({ demoType }) {
  if (demoType === 'stock') {
    return (
      <div className="bg-slate-950 border-b border-slate-800 px-5 py-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>STOCK-OMS // REALTIME</span>
            <span className="text-emerald-400">AUTO-DEDUCT ON</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-2">
              <div className="text-[10px] text-slate-400">SKU ปกติ</div>
              <div className="font-mono text-xs font-semibold text-white mt-0.5">142 รายการ</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-2">
              <div className="text-[10px] text-slate-400">ใกล้หมด</div>
              <div className="font-mono text-xs font-semibold text-amber-400 mt-0.5">3 รายการ</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-2">
              <div className="text-[10px] text-slate-400">แจ้ง LINE</div>
              <div className="font-mono text-xs font-semibold text-emerald-400 mt-0.5">ส่งแล้ว</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'kiosk') {
    return (
      <div className="bg-slate-950 border-b border-slate-800 px-5 py-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="text-[10px] font-mono text-slate-400">KIOSK TERMINAL #04</div>
            <div className="flex gap-1.5">
              <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-200">
                อเมริกาโน่ ฿65
              </span>
              <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-200">
                มัทฉะ ฿85
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-emerald-500/15 border border-emerald-500/35 px-3 py-2 text-right shrink-0">
            <div className="text-[10px] font-mono text-emerald-300">NFC TAP</div>
            <div className="text-xs font-semibold text-white">12 วิ / รายการ</div>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'clinic') {
    return (
      <div className="bg-slate-950 border-b border-slate-800 px-5 py-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>LINE LIFF // CLINIC QUEUE</span>
            <span className="text-indigo-300">REMINDER -24H</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-2">
              <div className="font-mono text-emerald-400">10:00</div>
              <div className="text-slate-300 mt-0.5 truncate">กำลังตรวจ</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-indigo-500/40 px-2.5 py-2">
              <div className="font-mono text-indigo-300">10:30</div>
              <div className="text-white mt-0.5 truncate">คิวถัดไป</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-2">
              <div className="font-mono text-slate-400">11:00</div>
              <div className="text-slate-400 mt-0.5 truncate">ว่างจองได้</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 border-b border-slate-800 px-5 py-4">
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>CLASSROOM ENGINE // WS</span>
          <span className="text-emerald-400">32 ONLINE</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-[11px]">
          <span className="text-slate-300">สุ่มผู้เรียนไม่ซ้ำ + แบ่ง 4 กลุ่มอัตโนมัติ</span>
          <span className="font-mono text-indigo-300 shrink-0">SYNC 40ms</span>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onOpenDemo }) {
  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Selected Case Studies
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 tracking-tight leading-[1.25] mt-2">
              ตัวอย่างผลงานจริงที่ออกแบบจากปัญหาหน้างานธุรกิจ
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            ทุกโปรเจกต์ระบุปัญหาเดิม สิ่งที่พัฒนา และผลลัพธ์วัดผลได้ชัดเจน กดปุ่ม{' '}
            <span className="font-semibold text-slate-900">“ทดลองเล่น Live Demo”</span>{' '}
            เพื่อลองโต้ตอบกับหน้าจอระบบจำลองได้ทันที
          </p>
        </div>

        {/* 2x2 Architectural Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-slate-300 hover:shadow-lg transition-all"
            >
              <div>
                {/* Top Bespoke Software Schematic */}
                <CaseSchematicPreview demoType={study.demoType} />

                {/* Card Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-md">
                      <span className="font-mono font-semibold text-indigo-500">{study.code}</span>
                      <span>{study.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                    {study.title}
                  </h3>

                  {/* Structured Dossier: Pain Point -> Solution -> Result */}
                  <div className="space-y-3.5 pt-1">
                    <div className="pl-3.5 border-l-2 border-slate-300">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        ปัญหาเดิมของลูกค้า (Pain Point)
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed mt-1">
                        {study.painPoint}
                      </p>
                    </div>

                    <div className="pl-3.5 border-l-2 border-indigo-500">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
                        สิ่งที่พัฒนาให้ (Solution)
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed mt-1">
                        {study.solution}
                      </p>
                    </div>

                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/90 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                        ผลลัพธ์ที่ได้ (Business Result)
                      </p>
                      <p className="text-sm font-semibold text-slate-900 leading-relaxed mt-1">
                        {study.result}
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-emerald-200/80">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-base sm:text-lg font-bold text-emerald-700">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-slate-600">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Tags + Interactive Live Demo CTA */}
              <div className="px-6 sm:px-7 py-4 bg-slate-50/80 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-mono text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold transition-colors shrink-0 focus-ring"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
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
