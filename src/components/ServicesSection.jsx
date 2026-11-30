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
      className="py-16 sm:py-20 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#8A94FF] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5E6AD2]" />
            <span>SERVICES &amp; PRICING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#F7F8F8] tracking-[-0.02em] leading-[1.25]">
            บริการพัฒนาและราคาเริ่มต้นที่ชัดเจน
          </h2>
          <p className="text-[#8A8F98] text-sm sm:text-base leading-relaxed mt-3">
            กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ใกล้เคียงโจทย์ธุรกิจของคุณเพื่อประเมินราคาเบื้องต้น
          </p>
        </div>

        {/* 3 Linear Dark Obsidian Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-xl p-6 sm:p-7 flex flex-col justify-between ${
                  isPopular
                    ? 'linear-card-featured'
                    : 'linear-card linear-card-hover'
                }`}
              >
                <div>
                  {/* Header Row: Icon + Popular/Duration */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                        isPopular
                          ? 'bg-[#5E6AD2]/15 border-[#5E6AD2]/40 text-[#9FA8FF]'
                          : 'bg-white/[0.04] border-white/[0.08] text-[#D0D6E0]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isPopular && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 font-medium text-[11px]">
                          {pkg.popularLabel}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#62666D]">
                        <Clock className="w-3 h-3" />
                        {pkg.duration.replace('ระยะเวลา ', '')}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-lg font-semibold text-[#F7F8F8] leading-snug">
                    {pkg.name}
                  </h3>
                  <p className="text-[13px] text-[#8A8F98] leading-relaxed mt-2">
                    {pkg.subtitle}
                  </p>

                  {/* Starting Price */}
                  <div className="my-6 py-5 border-y border-white/[0.07]">
                    <span className="text-[11px] font-mono text-[#62666D] uppercase">
                      เริ่มต้นที่
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="font-mono text-3xl sm:text-[32px] font-semibold tracking-tight text-[#F7F8F8]">
                        ฿{pkg.startingPrice}
                      </span>
                      <span className="text-xs text-[#8A8F98]">{pkg.unit}</span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#D0D6E0]"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-400 mt-1 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full h-10 px-4 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring ${
                    isPopular
                      ? 'bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'bg-white/[0.05] hover:bg-[#F7F8F8] text-[#F7F8F8] hover:text-[#08090A] border border-white/[0.1]'
                  }`}
                >
                  <span>เลือกแพ็กเกจนี้</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Enterprise Hairline Bar */}
        <div className="mt-6 px-5 py-3.5 rounded-xl bg-[#0E1013] border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px]">
          <p className="text-[#8A8F98]">
            <strong className="text-[#F7F8F8] font-medium">
              ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร?
            </strong>{' '}
            เราสามารถวางสถาปัตยกรรมและแบ่งเฟสพัฒนาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
          </p>
          <a
            href="#contact"
            className="text-[#8A94FF] hover:text-[#B1B8FF] font-medium whitespace-nowrap inline-flex items-center gap-1 transition-colors"
          >
            คุยกับทีมวิศวกร <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
