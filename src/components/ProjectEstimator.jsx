import React, { useState, useMemo } from 'react';
import { Calculator, Check, ArrowRight, RotateCcw, Clock, ChevronDown } from 'lucide-react';
import { ESTIMATOR_SYSTEM_TYPES, ESTIMATOR_ADDONS } from '../data/portfolioData';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { StyledText } from './StyledText';

function mapEstimatedBudgetOption(minPrice, maxPrice) {
  const mid = (minPrice + maxPrice) / 2;
  if (mid <= 32000) return '15,000 – 35,000 บาท';
  if (mid <= 55000) return '35,000 – 50,000 บาท';
  if (mid <= 150000) return '50,000 – 150,000 บาท';
  return 'มากกว่า 150,000 บาท';
}

export function ProjectEstimator({ onApplyEstimate }) {
  const { pageCopy } = useSiteSettings();
  const copy = pageCopy.services;
  const [selectedTypeId, setSelectedTypeId] = useState(ESTIMATOR_SYSTEM_TYPES[1].id);
  const [selectedAddons, setSelectedAddons] = useState(['line-oa']);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleReset = () => {
    setSelectedTypeId(ESTIMATOR_SYSTEM_TYPES[1].id);
    setSelectedAddons([]);
  };

  const estimate = useMemo(() => {
    const base =
      ESTIMATOR_SYSTEM_TYPES.find((t) => t.id === selectedTypeId) || ESTIMATOR_SYSTEM_TYPES[1];
    const addons = ESTIMATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));

    const minPrice = base.minPrice + addons.reduce((sum, a) => sum + a.minPrice, 0);
    const maxPrice = base.maxPrice + addons.reduce((sum, a) => sum + a.maxPrice, 0);
    const extraWeeks = addons.reduce((sum, a) => sum + a.weeks, 0);
    const minWeeks = Math.round(base.minWeeks + extraWeeks);
    const maxWeeks = Math.round(base.maxWeeks + Math.ceil(extraWeeks));

    return {
      base,
      addons,
      minPrice,
      maxPrice,
      minWeeks,
      maxWeeks,
      budgetBracket: mapEstimatedBudgetOption(minPrice, maxPrice),
    };
  }, [selectedTypeId, selectedAddons]);

  const handleApply = () => {
    const addonSummary =
      estimate.addons.length > 0
        ? estimate.addons.map((a) => `- ${a.label}`).join('\n')
        : '- ฟีเจอร์มาตรฐานตามแพ็กเกจหลัก';

    const prefillNote = [
      `ประเมินขอบเขตเบื้องต้น: ${estimate.base.label}`,
      `ฟีเจอร์ที่เลือก:`,
      addonSummary,
      `ช่วงงบประมาณจากเครื่องคำนวณ: ฿${estimate.minPrice.toLocaleString()} – ฿${estimate.maxPrice.toLocaleString()} (ประมาณ ${estimate.minWeeks}–${estimate.maxWeeks} สัปดาห์)`,
    ].join('\n');

    onApplyEstimate({
      formValue: estimate.base.formValue,
      recommendedBudget: estimate.budgetBracket,
      prefillNote,
      bannerLabel: `ประเมินเบื้องต้น: ${estimate.base.shortLabel} (฿${estimate.minPrice.toLocaleString()} – ฿${estimate.maxPrice.toLocaleString()})`,
    });
  };

  return (
    <div className="mt-10 sm:mt-12 rounded-2xl bg-[#161616] text-white border border-white/[0.12] shadow-[0_20px_50px_rgba(22,22,22,0.14)] overflow-hidden">
      {/* Header Bar (Collapsible Trigger on Mobile/Tablet, Always Open on Desktop lg+) */}
      <div
        className={`px-5 sm:px-8 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3 ${
          mobileExpanded ? 'border-b border-white/[0.1]' : 'lg:border-b lg:border-white/[0.1]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/35 text-blue-400 flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
              <StyledText text={copy.estimatorTitle} styleKey="services.estimatorTitle" />
            </h3>
            <p className="text-xs text-[#A3A3A3] mt-0.5">
              <span className="hidden lg:inline">
                <StyledText text={copy.estimatorSubtitle} styleKey="services.estimatorSubtitle" />
              </span>
              <span className="lg:hidden">
                ช่วงงบเบื้องต้น:{' '}
                <strong className="font-mono text-white">
                  ฿{estimate.minPrice.toLocaleString()}–฿{estimate.maxPrice.toLocaleString()}
                </strong>{' '}
                · {estimate.minWeeks}–{estimate.maxWeeks} สัปดาห์
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
          {selectedAddons.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs text-[#A3A3A3] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างตัวเลือกเสริม</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            className="lg:hidden w-full sm:w-auto min-h-[42px] px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
          >
            <span>{mobileExpanded ? 'ซ่อนเครื่องคำนวณ' : 'เปิดคำนวณงบประมาณ'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                mobileExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main 12-Col Split: Always Visible on lg+, Expandable on Mobile/Tablet */}
      <div
        className={`${
          mobileExpanded ? 'grid' : 'hidden lg:grid'
        } grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.1]`}
      >
        {/* Left Controls */}
        <div className="lg:col-span-7 p-5 sm:p-8 space-y-6">
          {/* Step 1: System Type */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-medium text-blue-400 tracking-[0.04em]">
                STEP 01 · เลือกประเภทระบบหลัก
              </p>
              {selectedAddons.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="lg:hidden inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] hover:text-white"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>ล้างตัวเลือกเสริม</span>
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ESTIMATOR_SYSTEM_TYPES.map((type) => {
                const active = type.id === selectedTypeId;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedTypeId(type.id)}
                    aria-pressed={active}
                    className={`text-left px-3.5 py-3 rounded-xl border transition-all focus-ring ${
                      active
                        ? 'bg-[#2563EB] border-[#3B82F6] text-white shadow-[0_6px_18px_rgba(37,99,235,0.3)]'
                        : 'bg-[#202020] border-white/[0.1] text-[#D4D4D4] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <p className="text-xs font-bold leading-snug">{type.shortLabel}</p>
                    <p
                      className={`font-mono text-[11px] mt-1 ${
                        active ? 'text-blue-100' : 'text-[#878787]'
                      }`}
                    >
                      เริ่มต้น ฿{type.minPrice.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Optional Features */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-medium text-blue-400 tracking-[0.04em]">
              STEP 02 · เลือกฟีเจอร์เสริมที่ต้องการ (เลือกได้หลายข้อ)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ESTIMATOR_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`text-left px-3.5 py-3 rounded-xl border transition-all flex items-start gap-2.5 focus-ring ${
                      checked
                        ? 'bg-white/[0.1] border-white/40 text-white'
                        : 'bg-[#1D1D1D] border-white/[0.08] text-[#B9B9B9] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                        checked
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'border-white/30 bg-transparent'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold leading-snug">{addon.label}</p>
                      <p className="font-mono text-[10px] text-[#878787] mt-0.5">
                        +฿{addon.minPrice.toLocaleString()}–{addon.maxPrice.toLocaleString()}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Output Panel */}
        <div className="lg:col-span-5 p-5 sm:p-8 bg-[#1C1C1C] flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[#A3A3A3] uppercase tracking-[0.05em]">
                งบประมาณโดยประมาณ
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                <Clock className="w-3.5 h-3.5" />
                {estimate.minWeeks} – {estimate.maxWeeks} สัปดาห์
              </span>
            </div>

            <div className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight">
              ฿{estimate.minPrice.toLocaleString()}{' '}
              <span className="text-white/40 font-normal">–</span> ฿
              {estimate.maxPrice.toLocaleString()}
            </div>

            <div className="pt-3 border-t border-white/[0.1] space-y-2 text-xs text-[#B9B9B9]">
              <p className="font-semibold text-white">ขอบเขตที่เลือก ({1 + estimate.addons.length} รายการ):</p>
              <ul className="space-y-1.5">
                <li className="flex items-center gap-2 text-[#E5E5E5]">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{estimate.base.label}</span>
                </li>
                {estimate.addons.map((a) => (
                  <li key={a.id} className="flex items-center gap-2 text-[#D4D4D4]">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{a.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleApply}
              className="w-full min-h-[48px] px-5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-[0_8px_24px_rgba(37,99,235,0.35)] focus-ring"
            >
              <span>
                <StyledText text={copy.estimatorCta} styleKey="services.estimatorCta" />
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#878787] text-center">
              <StyledText text={copy.estimatorFootnote} styleKey="services.estimatorFootnote" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
