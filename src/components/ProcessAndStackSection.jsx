import React from 'react';
import {
  FileCheck2,
  ShieldCheck,
  MessageSquare,
  LayoutTemplate,
  Code2,
  ArrowRight,
  Check,
  Circle,
  FileCode2,
  Headphones,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { StyledText } from './StyledText';

const STEP_ICONS = [MessageSquare, LayoutTemplate, Code2, ShieldCheck];
const WHY_ICONS = [ShieldCheck, FileCode2, Headphones];

const SPRINT_UPDATES = [
  { num: '01', task: 'Database & Core API', status: 'done', tag: 'เสร็จแล้ว' },
  { num: '02', task: 'Dashboard & LINE Alert', status: 'active', tag: 'พร้อมตรวจรับ' },
  { num: '03', task: 'UAT & Go-Live Checklist', status: 'pending', tag: 'รอบถัดไป' },
];

function ProcessLaptopVisual({ badgeTitle, badgeSubtitle }) {
  return (
    <div className="relative mx-auto max-w-[460px] lg:max-w-none lg:ml-auto lg:w-[92%] pt-2">
      <div className="relative">
        {/* Top Lid / Screen */}
        <div className="relative mx-auto w-[92%] rounded-t-[16px] sm:rounded-t-[18px] bg-[#0B0C0E] p-2 border-[2px] border-[#4A4A52] shadow-[0_28px_64px_rgba(0,0,0,0.55)]">
          {/* Subtle Camera Notch */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-2.5 bg-[#0B0C0E] rounded-b-md z-10 flex items-center justify-center"
          >
            <span className="w-1 h-1 rounded-full bg-[#27272A]" />
          </div>

          {/* Crisp Dark-Mode Weekly Sprint Update UI */}
          <div className="relative rounded-[9px] bg-[#141518] overflow-hidden border border-white/[0.06] text-white">
            {/* Screen Top Bar */}
            <div className="px-3 sm:px-4 py-2 bg-[#1A1B1F] border-b border-white/[0.07] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded bg-white/[0.1] border border-white/[0.14] inline-flex items-center justify-center font-mono text-[8px] sm:text-[9px] font-bold text-white shrink-0">
                  ST
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-white truncate">
                  Weekly Sprint #03
                </span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 font-mono text-[9px] sm:text-[10px] font-medium text-emerald-300 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Staging Ready
              </span>
            </div>

            {/* Sprint Progress Body */}
            <div className="p-3 sm:p-4 sm:pl-7 space-y-2.5 sm:space-y-3 pb-12 sm:pb-4">
              {/* Progress Bar Header */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                  <span className="text-[#B9B9B9] font-medium">อัปเดตงานรอบสัปดาห์ที่ 3</span>
                  <span className="font-mono font-bold text-white">75%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.1] overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-white" />
                </div>
              </div>

              {/* 3 Sprint Deliverable Rows */}
              <div className="space-y-1.5">
                {SPRINT_UPDATES.map((item) => {
                  const isDone = item.status === 'done';
                  const isActive = item.status === 'active';
                  return (
                    <div
                      key={item.num}
                      className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg flex items-center justify-between gap-2 text-[10px] sm:text-[11px] border ${
                        isActive
                          ? 'bg-white/[0.1] border-white/[0.18] text-white'
                          : isDone
                          ? 'bg-white/[0.04] border-white/[0.06] text-[#E5E5E5]'
                          : 'bg-white/[0.02] border-white/[0.04] text-[#737373]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {isDone ? (
                          <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        ) : isActive ? (
                          <Circle className="w-3 h-3 text-blue-400 fill-blue-400/30 shrink-0" />
                        ) : (
                          <Circle className="w-3 h-3 text-white/25 shrink-0" />
                        )}
                        <span className="font-mono text-[9px] sm:text-[10px] text-white/45 shrink-0">
                          {item.num}
                        </span>
                        <span className="truncate font-medium">{item.task}</span>
                      </div>
                      <span
                        className={`text-[9px] sm:text-[10px] font-medium shrink-0 ${
                          isDone
                            ? 'text-emerald-400'
                            : isActive
                            ? 'text-blue-300'
                            : 'text-[#666666]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Staging Preview Strip */}
              <div className="pt-1 flex items-center justify-end sm:justify-between gap-2 border-t border-white/[0.07] text-[9px] sm:text-[10px]">
                <span className="hidden sm:inline font-mono text-[#878787] truncate">
                  staging.sahaitech.com/sprint-03
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.08] border border-white/[0.12] text-white font-medium shrink-0">
                  <span>ลิงก์ตรวจงานจริง</span>
                  <ArrowUpRight className="w-2.5 h-2.5 text-blue-400" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metallic Silver Laptop Base */}
        <div
          aria-hidden="true"
          className="relative mx-auto w-full h-3 rounded-b-xl bg-gradient-to-b from-[#ECEEF1] via-[#D1D5DB] to-[#9CA3AF] shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 rounded-b-md bg-[#9CA3AF]/75" />
        </div>

        {/* Floating White Status Pill (Bottom-Left on Mobile, Mid-Left Overlap on Desktop) */}
        <div className="absolute left-2 bottom-4 sm:bottom-auto sm:-left-6 sm:top-1/2 sm:-translate-y-1/2 z-20 rounded-xl bg-white/95 backdrop-blur-md border border-white shadow-[0_18px_40px_rgba(0,0,0,0.38)] px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2.5 sm:gap-3">
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#161616] text-white flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
          </span>
          <div className="text-left leading-tight">
            <p className="text-[11px] sm:text-[13px] font-bold text-[#161616]">
              <StyledText text={badgeTitle} styleKey="process.laptopBadgeTitle" />
            </p>
            <p className="text-[10px] sm:text-xs font-medium text-[#505050] mt-0.5">
              <StyledText text={badgeSubtitle} styleKey="process.laptopBadgeSubtitle" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProcessAndStackSection() {
  const { pageCopy } = useSiteSettings();
  const copy = pageCopy.process;

  return (
    <section
      id="process"
      className="relative bg-[#161616] text-white border-b border-white/[0.08] overflow-hidden"
    >
      {/* Top Portion: Header + Sleek Laptop + 4 White Cards on Solid #161616 */}
      <div className="pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Row 1: Editorial Header Left + Sleek Laptop Visual Right */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-hero-thai text-[30px] sm:text-4xl lg:text-[48px] tracking-[-0.025em] leading-[1.16] text-white">
                <span className="font-normal text-white/85">
                  <StyledText text={copy.headingLead} styleKey="process.headingLead" />
                </span>
                <br />
                <strong className="font-bold text-white">
                  <StyledText text={copy.headingHighlight} styleKey="process.headingHighlight" />
                </strong>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <ProcessLaptopVisual
                badgeTitle={copy.laptopBadgeTitle}
                badgeSubtitle={copy.laptopBadgeSubtitle}
              />
            </div>
            </div>
          </Reveal>

          {/* Row 2: 4 Crisp White Cards with Connected Black Circles 01-04 */}
          <div className="relative pt-5">
            {/* Horizontal Connecting Line Through the 4 Circles */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-white/25 z-0"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-6">
              {(copy.steps || []).map((item, index) => {
                const Icon = STEP_ICONS[index] || ShieldCheck;

                return (
                  <Reveal key={item.step || index} delay={index * 75} className="flex">
                    <div className="relative w-full bg-white text-[#161616] rounded-2xl border border-white/15 shadow-[0_20px_48px_rgba(0,0,0,0.35)] pt-10 pb-6 px-5 sm:px-6 text-center flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
                      {/* Solid Black Circle Number with Crisp White Rim */}
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#161616] text-white font-mono text-sm font-bold flex items-center justify-center border-2 border-white shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                        {item.step}
                      </div>

                      <div>
                        <div className="w-13 h-13 rounded-2xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#161616] flex items-center justify-center mx-auto mb-5">
                          <Icon className="w-6 h-6 stroke-[1.75]" />
                        </div>

                        <h3 className="text-[16px] sm:text-[17px] font-bold text-[#161616] leading-snug">
                          <StyledText
                            text={item.title}
                            styleKey={`process.steps.${index}.title`}
                          />
                        </h3>

                        <p className="text-[13px] text-[#505050] leading-[1.68] mt-2.5">
                          <StyledText
                            text={item.description}
                            styleKey={`process.steps.${index}.description`}
                          />
                        </p>
                      </div>

                      {/* Full Un-Truncated Dark Deliverable Pill */}
                      <div className="mt-6 pt-1">
                        <div className="w-full rounded-xl bg-[#161616] text-white px-3 py-2.5 text-[11px] font-medium inline-flex items-center justify-center gap-1.5 leading-snug">
                          <FileCheck2 className="w-3.5 h-3.5 text-white/80 shrink-0" />
                          <span>
                            ส่งมอบ:{' '}
                            <StyledText
                              text={item.deliverable}
                              styleKey={`process.steps.${index}.deliverable`}
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Full-Width "WHY CHOOSE US / ทำไมต้องเลือกเรา?" Band on #161616 */}
      <div className="bg-[#161616] border-t border-white/[0.1] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Col 1: Title */}
            <div className="lg:col-span-3 lg:pr-7 space-y-2">
              <h3 className="font-hero-thai text-2xl sm:text-[26px] font-bold text-white tracking-[-0.02em] leading-tight">
                <StyledText text={copy.whyTitle} styleKey="process.whyTitle" />
              </h3>
              <p className="text-xs sm:text-[13px] text-[#B9B9B9] leading-relaxed">
                <StyledText text={copy.whyDescription} styleKey="process.whyDescription" />
              </p>
            </div>

            {/* Cols 2–4: 3 Core Guarantees Separated by Subtle White Hairlines */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.12] lg:border-x lg:border-white/[0.12]">
              {(copy.whyItems || []).map((item, idx) => {
                const Icon = WHY_ICONS[idx] || ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="py-4 sm:py-1 sm:px-5 lg:px-6 flex sm:flex-col items-start sm:items-center sm:text-center gap-3.5 sm:gap-2.5"
                  >
                    <Icon className="w-7 h-7 text-white stroke-[1.6] shrink-0 mt-0.5 sm:mt-0" />
                    <div>
                      <p className="text-sm font-bold text-white leading-snug">
                        <StyledText
                          text={item.title}
                          styleKey={`process.whyItems.${idx}.title`}
                        />
                      </p>
                      <p className="text-xs text-[#B9B9B9] leading-relaxed mt-1">
                        <StyledText
                          text={item.line1}
                          styleKey={`process.whyItems.${idx}.line1`}
                        />
                        <br className="hidden sm:inline" />{' '}
                        <StyledText
                          text={item.line2}
                          styleKey={`process.whyItems.${idx}.line2`}
                        />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Col 5: Direct Consultation CTA (Crisp White Pill) */}
            <div className="lg:col-span-3 lg:pl-7 flex flex-col items-stretch sm:items-start lg:items-center">
              <a
                href="#contact"
                className="w-full min-h-[46px] px-5 rounded-full bg-white hover:bg-[#E5E5E5] text-[#161616] text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-ring"
              >
                <span>
                  <StyledText text={copy.whyCta} styleKey="process.whyCta" />
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#A3A3A3] mt-2.5 w-full text-center">
                <Calendar className="w-3.5 h-3.5 text-[#878787] shrink-0" />
                <span>
                  <StyledText text={copy.whySubCta} styleKey="process.whySubCta" />
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
