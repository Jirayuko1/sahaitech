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
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Services &amp; Transparent Pricing
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 tracking-tight leading-[1.25] mt-2">
            บริการพัฒนาและราคาเริ่มต้นที่ชัดเจน
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
            กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ใกล้เคียงโจทย์ธุรกิจของคุณเพื่อประเมินราคาเบื้องต้น
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  isPopular
                    ? 'bg-slate-950 text-white border-2 border-indigo-500 shadow-xl'
                    : 'bg-slate-50/70 text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 right-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-md bg-emerald-500 text-slate-950 font-semibold text-xs tracking-wide shadow-sm">
                      {pkg.popularLabel}
                    </span>
                  </div>
                )}

                <div>
                  {/* Icon & Duration */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isPopular
                          ? 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-mono ${
                        isPopular ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {pkg.duration}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    className={`text-lg sm:text-xl font-bold leading-snug ${
                      isPopular ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mt-2 ${
                      isPopular ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  {/* Starting Price Block */}
                  <div
                    className={`my-6 py-5 border-y ${
                      isPopular ? 'border-slate-800' : 'border-slate-200'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium ${
                        isPopular ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      ราคาเริ่มต้น
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span
                        className={`font-mono text-3xl sm:text-[34px] font-bold tracking-tight ${
                          isPopular ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {pkg.startingPrice}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          isPopular ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {pkg.unit}
                      </span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isPopular ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                        />
                        <span className={isPopular ? 'text-slate-200' : 'text-slate-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring ${
                    isPopular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                      : 'bg-white hover:bg-slate-950 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-950'
                  }`}
                >
                  <span>เลือกแพ็กเกจนี้</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Enterprise / Custom Note */}
        <div className="mt-8 px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <p className="text-slate-700">
            <strong className="text-slate-950">ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร (Enterprise)?</strong>{' '}
            เราสามารถวางโครงสร้างและประเมินราคาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
          </p>
          <a
            href="#contact"
            className="text-indigo-600 hover:text-indigo-700 font-semibold whitespace-nowrap inline-flex items-center gap-1"
          >
            คุยกับทีมวิศวกร <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
