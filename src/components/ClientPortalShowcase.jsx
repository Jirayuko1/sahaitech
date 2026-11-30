import React from 'react';
import { Lock, CheckCircle2, CircleDot, Circle, ExternalLink, Clock, FileUp, ArrowRight } from 'lucide-react';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section
      id="client-portal"
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl linear-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#8C929C]">03 / ระบบติดตามงานลูกค้า</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-medium">
                  <Lock className="w-3 h-3" />
                  <span>24 ชม. เรียลไทม์</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#F7F8F8]">
                เช็กความคืบหน้าโปรเจกต์ได้ตลอดเวลาผ่าน{' '}
                <span className="text-emerald-400">ห้องติดตามงานส่วนตัว</span>
              </h2>

              <p className="text-[#9DA3AE] text-sm sm:text-[15px] leading-[1.7]">
                ลูกค้าทุกโปรเจกต์จะได้รับลิงก์ส่วนตัว (
                <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] text-[#D0D6E0]">
                  /track
                </code>
                ) พร้อมรหัส PIN 4 หลัก เพื่อตรวจสอบเปอร์เซ็นต์แต่ละเฟส ทดลองใช้งานระบบจริงบน Staging Link และอัปโหลดไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ทันที
              </p>

              {/* 3 Compact Hairline Feature Cells */}
              <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-white/[0.07] bg-[#08090A] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
                <div className="p-3.5">
                  <Clock className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ไทม์ไลน์ส่งมอบชัดเจน</p>
                </div>
                <div className="p-3.5">
                  <ExternalLink className="w-4 h-4 text-[#8A94FF] mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">Staging Link จริง</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ลองคลิกตรวจงานได้ก่อนส่ง</p>
                </div>
                <div className="p-3.5">
                  <FileUp className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-[#F7F8F8]">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-[#8C929C] mt-0.5">ส่งบรีฟรวมไว้ในที่เดียว</p>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
                >
                  <span>ทดลองเข้าดูระบบติดตามงาน (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-[#8C929C]">
                  Demo: <strong className="text-[#D0D6E0]">SHT-2026</strong> / PIN{' '}
                  <strong className="text-[#D0D6E0]">1234</strong>
                </span>
              </div>
            </div>

            {/* Right Preview: Linear Project Cycle / Milestones Aesthetic */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-[#08090A] border border-white/[0.1] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* Preview Topbar */}
                <div className="px-4 py-2.5 bg-[#0B0C0E] border-b border-white/[0.07] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-mono text-[#8C929C]">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>sahaitech.co.th/track</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#5E6AD2]/15 border border-[#5E6AD2]/35 text-[#9FA8FF] font-mono text-[10px]">
                    #SHT-2026
                  </span>
                </div>

                {/* Preview Interior */}
                <div className="p-5 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono text-[#8C929C]">
                        บจก. สหพัฒน์ คอมเมิร์ซ แอนด์ ซัพพลาย
                      </p>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#F7F8F8] mt-0.5">
                        ระบบจัดการสต็อกและออเดอร์หน้าร้าน (Multi-Branch OMS)
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-lg font-semibold text-emerald-400">75%</span>
                      <p className="text-[10px] font-mono text-[#8C929C]">CYCLE 3/4</p>
                    </div>
                  </div>

                  {/* Linear Milestone Rows */}
                  <div className="rounded-lg bg-[#0E1013] border border-white/[0.07] divide-y divide-white/[0.06]">
                    {[
                      { label: '1. Requirement & โครงสร้างฐานข้อมูล', pct: 100, state: 'done' },
                      { label: '2. ออกแบบ UI/UX Prototype', pct: 100, state: 'done' },
                      { label: '3. พัฒนาระบบ & เชื่อม LINE API', pct: 75, state: 'active' },
                      { label: '4. ทดสอบ UAT & ส่งมอบระบบจริง', pct: 0, state: 'pending' },
                    ].map((phase) => (
                      <div key={phase.label} className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          {phase.state === 'done' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : phase.state === 'active' ? (
                            <CircleDot className="w-3.5 h-3.5 text-[#8A94FF] shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-[#8C929C] shrink-0" />
                          )}
                          <span
                            className={`truncate ${
                              phase.state === 'active'
                                ? 'text-[#F7F8F8] font-medium'
                                : phase.state === 'done'
                                ? 'text-[#D0D6E0]'
                                : 'text-[#8C929C]'
                            }`}
                          >
                            {phase.label}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[11px] shrink-0 ${
                            phase.state === 'done'
                              ? 'text-emerald-400'
                              : phase.state === 'active'
                              ? 'text-[#8A94FF]'
                              : 'text-[#8C929C]'
                          }`}
                        >
                          {phase.pct}%
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Staging Bar */}
                  <div className="rounded-lg bg-[#0E1013] border border-white/[0.07] p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#F7F8F8] truncate">
                        Staging Build v0.8.4-rc พร้อมทดสอบ
                      </p>
                      <p className="text-[11px] font-mono text-[#8C929C] truncate mt-0.5">
                        staging-oms.sahaitech-preview.app
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenPortal}
                      className="px-3 py-1.5 rounded-md bg-white/[0.06] hover:bg-[#5E6AD2] border border-white/[0.1] hover:border-[#5E6AD2] text-[#F7F8F8] text-xs font-medium transition-colors shrink-0"
                    >
                      เปิดดู
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
