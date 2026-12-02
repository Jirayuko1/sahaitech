import React from 'react';
import { Package, Store, Stethoscope, GraduationCap, ArrowUpRight } from 'lucide-react';
import { INDUSTRY_SPECIALTIES } from '../data/portfolioData';

const ICON_MAP = {
  Package,
  Store,
  Stethoscope,
  GraduationCap,
};

export function IndustriesBar({ onSelectIndustry }) {
  return (
    <section
      aria-label="กลุ่มธุรกิจที่เราเชี่ยวชาญ"
      className="bg-[#FAFAFA] border-b border-[#EBEBEB] text-[#161616]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="shrink-0 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#505050]">
              ธุรกิจที่เราเชี่ยวชาญ
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 flex-1 lg:max-w-4xl">
            {INDUSTRY_SPECIALTIES.map((ind) => {
              const Icon = ICON_MAP[ind.iconName] || Package;
              return (
                <button
                  key={ind.key}
                  type="button"
                  onClick={() => onSelectIndustry(ind.key)}
                  className="group text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#161616] border border-[#E5E5E5] hover:border-[#161616] transition-colors flex items-center justify-between gap-2 focus-ring"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 text-[#2563EB] group-hover:text-blue-400 shrink-0 transition-colors" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#161616] group-hover:text-white leading-tight truncate transition-colors">
                        {ind.label}
                      </p>
                      <p className="text-[10px] text-[#878787] group-hover:text-[#B9B9B9] truncate mt-0.5 transition-colors">
                        {ind.hint}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#878787] group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
