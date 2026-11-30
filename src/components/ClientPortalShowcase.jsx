import React from 'react';
import { Lock, CheckCircle2, ExternalLink, Clock, FileUp, ArrowRight } from 'lucide-react';

export function ClientPortalShowcase({ onOpenPortal }) {
  return (
    <section id="client-portal" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-12">
            {/* Left Pitch */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                <Lock className="w-3.5 h-3.5" />
                <span>Exclusive Client Portal • ติดตามงานได้เอง 24 ชม.</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-[1.25] text-white">
                หมดปัญหาตามงานยาก รู้ความคืบหน้าทุกสัปดาห์ผ่าน{' '}
                <span className="text-emerald-400">ห้องติดตามงานส่วนตัว</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-[1.7]">
                ลูกค้าทุกโปรเจกต์ของ SahaiTech จะได้รับลิงก์ส่วนตัว (เช่น{' '}
                <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-indigo-300">
                  /track
                </code>
                ) พร้อมรหัส PIN 4 หลัก สำหรับตรวจสอบเปอร์เซ็นต์ความคืบหน้าแต่ละเฟส ทดลองเล่นระบบจริงบน Staging Link และฝากไฟล์บรีฟเพิ่มเติมถึงทีมวิศวกรได้ตลอด 24 ชั่วโมง
              </p>

              {/* 3 Concrete Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                  <Clock className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-white">อัปเดตรายสัปดาห์</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">ดูไทม์ไลน์ส่งมอบงานได้ชัดเจน</p>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                  <ExternalLink className="w-4 h-4 text-indigo-400 mb-2" />
                  <p className="text-xs font-semibold text-white">Staging Link จริง</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">คลิกตรวจงานได้ก่อนวันส่งมอบ</p>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                  <FileUp className="w-4 h-4 text-emerald-400 mb-2" />
                  <p className="text-xs font-semibold text-white">คอมเมนต์ &amp; แนบไฟล์</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">ส่งบรีฟเพิ่มเติมรวมไว้ที่เดียว</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors focus-ring"
                >
                  <span>ทดลองเข้าดูระบบติดตามงาน (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  Demo ID: <strong className="text-slate-200">SHT-2026</strong> / PIN:{' '}
                  <strong className="text-slate-200">1234</strong>
                </span>
              </div>
            </div>

            {/* Right Visual Preview of Client Portal */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-slate-900 border border-slate-700/90 overflow-hidden shadow-2xl">
                {/* Preview Topbar */}
                <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-mono text-slate-400">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>sahaitech.co.th/track</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-mono text-[11px]">
                    #SHT-2026
                  </span>
                </div>

                {/* Preview Body */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono text-slate-400">บจก. สหพัฒน์ คอมเมิร์ซ แอนด์ ซัพพลาย</p>
                      <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                        ระบบจัดการสต็อกและออเดอร์หน้าร้าน (Multi-Branch OMS)
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-lg font-bold text-emerald-400">75%</span>
                      <p className="text-[10px] text-slate-400">ความคืบหน้ารวม</p>
                    </div>
                  </div>

                  {/* 4 Phases Mini Tracker */}
                  <div className="space-y-2.5">
                    {[
                      { label: '1. Requirement & โครงสร้างฐานข้อมูล', pct: 100, done: true },
                      { label: '2. ออกแบบ UI/UX Prototype', pct: 100, done: true },
                      { label: '3. พัฒนาระบบ & เชื่อม LINE API', pct: 75, active: true },
                      { label: '4. ทดสอบ UAT & ส่งมอบระบบจริง', pct: 0, done: false },
                    ].map((phase) => (
                      <div key={phase.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className={phase.active ? 'text-white font-medium' : 'text-slate-300'}>
                            {phase.label}
                          </span>
                          <span
                            className={`font-mono text-[11px] inline-flex items-center gap-1 ${
                              phase.done
                                ? 'text-emerald-400'
                                : phase.active
                                ? 'text-indigo-300'
                                : 'text-slate-500'
                            }`}
                          >
                            {phase.done && <CheckCircle2 className="w-3 h-3" />}
                            {phase.pct}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              phase.done ? 'bg-emerald-400' : phase.active ? 'bg-indigo-500' : 'bg-slate-700'
                            }`}
                            style={{ width: `${phase.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Staging Bar */}
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        อัปเดตล่าสุด: เวอร์ชันทดสอบ v0.8.4-rc
                      </p>
                      <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                        staging-oms.sahaitech-preview.app
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenPortal}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors shrink-0"
                    >
                      เปิดดูตัวอย่าง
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
