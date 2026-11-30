import React from 'react';
import { Globe, Layers, Smartphone, Check, Clock, ArrowRight } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/portfolioData';

const ICON_MAP = {
  Globe,
  Layers,
  Smartphone,
};

export function ServicesSection({ onSelectPackage }) {
  return (
    <section
      id="services"
      className="py-14 sm:py-18 lg:py-24 bg-white text-slate-900 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 mb-2">
              01 — บริการและราคาเริ่มต้น
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-slate-950 tracking-[-0.02em] leading-[1.24]">
              บริการพัฒนาและราคาเริ่มต้นที่ชัดเจน
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-[15px] max-w-md leading-relaxed">
            กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ตรงกับขนาดธุรกิจเพื่อประเมินราคาเบื้องต้น
          </p>
        </div>

        {/* Mobile Quick Price Jump Strip */}
        <div className="flex lg:hidden gap-2 overflow-x-auto thin-scroll pb-4 -mx-4 px-4">
          {SERVICE_PACKAGES.map((pkg) => (
            <a
              key={pkg.id}
              href={`#pkg-${pkg.id}`}
              className={`shrink-0 px-3.5 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors ${
                pkg.popular
                  ? 'bg-slate-950 border-slate-950 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <span>
                {pkg.popular ? 'ยอดนิยม' : pkg.id === 'landing-web' ? 'เว็บไซต์' : 'แอป / ฮาร์ดแวร์'}
              </span>
              <span className="font-mono font-semibold">฿{pkg.startingPrice}</span>
            </a>
          ))}
        </div>

        {/* 3 Pricing Cards: Crisp Light Side Cards + Commanding Dark Obsidian Popular Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <div
                id={`pkg-${pkg.id}`}
                key={pkg.id}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between scroll-mt-20 transition-all duration-200 ${
                  isPopular
                    ? 'bg-[#0B1120] text-white border border-slate-800 shadow-[0_20px_50px_rgba(15,23,42,0.18)] lg:-translate-y-2'
                    : 'bg-slate-50/70 hover:bg-white text-slate-900 border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:-translate-y-0.5'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Popular Badge + Duration */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isPopular
                          ? 'bg-white/[0.08] border-white/[0.12] text-white'
                          : 'bg-white border-slate-200 text-slate-800 shadow-2xs'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isPopular && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-500 text-slate-950 font-semibold text-[11px]">
                          {pkg.popularLabel}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                          isPopular ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {pkg.duration.replace('ระยะเวลา ', '')}
                      </span>
                    </div>
                  </div>

                  {/* Best-For Tag (Instant Self-Selection for SME Owners) */}
                  <div
                    className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-md mb-3.5 ${
                      isPopular
                        ? 'bg-blue-500/15 text-blue-300 border border-blue-400/25'
                        : 'bg-blue-50 text-blue-700 border border-blue-100'
                    }`}
                  >
                    {pkg.bestFor}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="lg:min-h-[104px]">
                    <h3
                      className={`text-lg font-semibold leading-snug ${
                        isPopular ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-[13px] sm:text-sm leading-relaxed mt-2 ${
                        isPopular ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Price */}
                  <div
                    className={`my-5 sm:my-6 py-4 sm:py-5 border-y ${
                      isPopular ? 'border-white/[0.1]' : 'border-slate-200'
                    }`}
                  >
                    <span className={`text-xs ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                      เริ่มต้นที่
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span
                        className={`font-mono text-3xl sm:text-[34px] font-bold tracking-tight ${
                          isPopular ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        ฿{pkg.startingPrice}
                      </span>
                      <span className={`text-xs font-medium ${isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
                        {pkg.unit}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-7 sm:mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[13px] sm:text-sm leading-relaxed ${
                          isPopular ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isPopular ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full min-h-[46px] sm:h-11 px-4 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring ${
                    isPopular
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-white hover:bg-slate-950 text-slate-950 hover:text-white border border-slate-300 hover:border-slate-950'
                  }`}
                >
                  <span>เลือกแพ็กเกจนี้</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Enterprise Callout */}
        <div className="mt-8 px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="text-slate-600">
            <strong className="text-slate-950 font-semibold">
              ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร?
            </strong>{' '}
            เราสามารถวางสถาปัตยกรรมและแบ่งเฟสพัฒนาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
          </p>
          <a
            href="#contact"
            className="text-blue-600 hover:text-blue-700 font-semibold whitespace-nowrap inline-flex items-center gap-1 transition-colors"
          >
            คุยกับทีมวิศวกร <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
