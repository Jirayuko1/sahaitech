import React from 'react';
import { Play, ArrowUpRight, Clock } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

/**
 * Recessed Linear-style UI schematic preview with subtle bottom mask
 */
function CaseSchematicPreview({ demoType }) {
  if (demoType === 'stock') {
    return (
      <div className="bg-[#0B0C0E] border-b border-white/[0.07] px-5 pt-5 pb-4">
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3 space-y-2.5 linear-preview-fade">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#62666D]">
            <span>STOCK-OMS · REALTIME</span>
            <span className="text-emerald-400">AUTO-DEDUCT</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md bg-[#0E1013] border border-white/[0.06] px-2.5 py-2">
              <div className="text-[10px] text-[#62666D]">SKU ปกติ</div>
              <div className="font-mono text-xs font-medium text-[#F7F8F8] mt-0.5">142 รายการ</div>
            </div>
            <div className="rounded-md bg-[#0E1013] border border-white/[0.06] px-2.5 py-2">
              <div className="text-[10px] text-[#62666D]">ใกล้หมด</div>
              <div className="font-mono text-xs font-medium text-amber-400 mt-0.5">3 รายการ</div>
            </div>
            <div className="rounded-md bg-[#0E1013] border border-white/[0.06] px-2.5 py-2">
              <div className="text-[10px] text-[#62666D]">แจ้ง LINE</div>
              <div className="font-mono text-xs font-medium text-emerald-400 mt-0.5">ซิงก์แล้ว</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'kiosk') {
    return (
      <div className="bg-[#0B0C0E] border-b border-white/[0.07] px-5 pt-5 pb-4">
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3 flex items-center justify-between gap-3 linear-preview-fade">
          <div className="space-y-1.5 flex-1">
            <div className="text-[10px] font-mono text-[#62666D]">KIOSK TERMINAL #04</div>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-1 rounded bg-[#0E1013] border border-white/[0.07] text-[10px] text-[#D0D6E0]">
                อเมริกาโน่ ฿65
              </span>
              <span className="px-2 py-1 rounded bg-[#0E1013] border border-white/[0.07] text-[10px] text-[#D0D6E0]">
                มัทฉะ ฿85
              </span>
            </div>
          </div>
          <div className="rounded-md bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-right shrink-0">
            <div className="text-[10px] font-mono text-emerald-400">NFC TAP</div>
            <div className="text-xs font-medium text-[#F7F8F8]">12 วิ / รายการ</div>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'clinic') {
    return (
      <div className="bg-[#0B0C0E] border-b border-white/[0.07] px-5 pt-5 pb-4">
        <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3 space-y-2 linear-preview-fade">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#62666D]">
            <span>LINE LIFF · CLINIC QUEUE</span>
            <span className="text-[#8A94FF]">REMINDER -24H</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div className="rounded-md bg-[#0E1013] border border-white/[0.06] px-2.5 py-2">
              <div className="font-mono text-emerald-400">10:00</div>
              <div className="text-[#D0D6E0] mt-0.5 truncate">กำลังตรวจ</div>
            </div>
            <div className="rounded-md bg-[#0E1013] border border-[#5E6AD2]/45 px-2.5 py-2">
              <div className="font-mono text-[#8A94FF]">10:30</div>
              <div className="text-[#F7F8F8] mt-0.5 truncate">คิวถัดไป</div>
            </div>
            <div className="rounded-md bg-[#0E1013] border border-white/[0.06] px-2.5 py-2">
              <div className="font-mono text-[#62666D]">11:00</div>
              <div className="text-[#62666D] mt-0.5 truncate">ว่างจองได้</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0C0E] border-b border-white/[0.07] px-5 pt-5 pb-4">
      <div className="rounded-lg bg-[#08090A] border border-white/[0.08] p-3 space-y-2 linear-preview-fade">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#62666D]">
          <span>CLASSROOM ENGINE · WS</span>
          <span className="text-emerald-400">32 ONLINE</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-md bg-[#0E1013] border border-white/[0.06] px-3 py-2 text-[11px]">
          <span className="text-[#D0D6E0] truncate">สุ่มผู้เรียนไม่ซ้ำ + แบ่ง 4 กลุ่มอัตโนมัติ</span>
          <span className="font-mono text-[#8A94FF] shrink-0">40ms</span>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onOpenDemo }) {
  return (
    <section
      id="portfolio"
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>SELECTED CASE STUDIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#F7F8F8] tracking-[-0.02em] leading-[1.25]">
              ตัวอย่างผลงานจริงที่ออกแบบจากปัญหาหน้างานธุรกิจ
            </h2>
          </div>
          <p className="text-[13px] sm:text-sm text-[#8A8F98] max-w-md leading-relaxed">
            ทุกโปรเจกต์ระบุปัญหาเดิม สิ่งที่พัฒนา และผลลัพธ์วัดผลได้ชัดเจน กด{' '}
            <span className="text-[#F7F8F8] font-medium">“ทดลองเล่น Live Demo”</span>{' '}
            เพื่อลองโต้ตอบกับหน้าจอระบบจำลองได้ทันที
          </p>
        </div>

        {/* 2x2 Linear Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="linear-card linear-card-hover rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <CaseSchematicPreview demoType={study.demoType} />

                <div className="p-6 space-y-5">
                  {/* Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#D0D6E0] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-md">
                      <span className="font-mono text-[#8A94FF]">{study.code}</span>
                      <span className="text-white/20">/</span>
                      <span>{study.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#62666D]">
                      <Clock className="w-3 h-3" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-[#F7F8F8] leading-snug">
                    {study.title}
                  </h3>

                  {/* Consulting Dossier: Pain Point -> Solution -> Result */}
                  <div className="space-y-3.5 pt-0.5">
                    <div className="pl-3.5 border-l border-white/[0.15]">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#62666D]">
                        ปัญหาเดิมของลูกค้า · PAIN POINT
                      </p>
                      <p className="text-[13px] text-[#8A8F98] leading-relaxed mt-1">
                        {study.painPoint}
                      </p>
                    </div>

                    <div className="pl-3.5 border-l border-[#5E6AD2]">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#8A94FF]">
                        สิ่งที่พัฒนาให้ · SOLUTION
                      </p>
                      <p className="text-[13px] text-[#D0D6E0] leading-relaxed mt-1">
                        {study.solution}
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#08090A] border border-emerald-500/20 p-4">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                        ผลลัพธ์ที่ได้ · BUSINESS RESULT
                      </p>
                      <p className="text-[13px] font-medium text-[#F7F8F8] leading-relaxed mt-1">
                        {study.result}
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/[0.07]">
                        {study.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-base font-semibold text-emerald-400">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-[#62666D]">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Tags + Live Demo CTA */}
              <div className="px-6 py-4 bg-[#0B0C0E] border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {study.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-[10px] font-mono text-[#8A8F98]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(study)}
                  className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] text-xs font-semibold transition-colors shrink-0 focus-ring"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>ทดลองเล่น Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
