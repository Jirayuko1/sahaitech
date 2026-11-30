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
      className="py-12 sm:py-16 lg:py-24 bg-[#08090A] linear-section-band border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#8A909B] mb-2">01 — บริการและราคาเริ่มต้น</p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#F7F8F8] tracking-[-0.02em] leading-[1.24]">
              บริการพัฒนาและราคาเริ่มต้นที่ชัดเจน
            </h2>
          </div>
          <p className="text-[#9DA3AE] text-sm sm:text-[15px] max-w-md leading-relaxed">
            กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ใกล้เคียงโจทย์ธุรกิจเพื่อประเมินราคาเบื้องต้น
          </p>
        </div>

        {/* Mobile Quick Price Anchor Pills (fast comparison on small phones) */}
        <div className="flex lg:hidden gap-2 overflow-x-auto thin-scroll pb-4 -mx-4 px-4">
          {SERVICE_PACKAGES.map((pkg) => (
            <a
              key={pkg.id}
              href={`#pkg-${pkg.id}`}
              className={`shrink-0 px-3 py-2 rounded-lg border text-xs font-medium flex items-center gap-2 ${
                pkg.popular
                  ? 'bg-white/[0.08] border-white/[0.22] text-[#F7F8F8]'
                  : 'bg-[#0D0F12] border-white/[0.08] text-[#9DA3AE]'
              }`}
            >
              <span>{pkg.popular ? 'ยอดนิยม' : pkg.id === 'landing-web' ? 'เว็บไซต์' : 'แอป/ฮาร์ดแวร์'}</span>
              <span className="font-mono text-[#F7F8F8]">฿{pkg.startingPrice}</span>
            </a>
          ))}
        </div>

        {/* 3 Monochrome Obsidian Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <div
                id={`pkg-${pkg.id}`}
                key={pkg.id}
                className={`relative rounded-xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between scroll-mt-20 ${
                  isPopular
                    ? 'linear-card-featured lg:-translate-y-1.5'
                    : 'linear-card linear-card-hover'
                }`}
              >
                <div>
                  {/* Top Row: Quiet Monochrome Icon + Badge/Duration */}
                  <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.04] border border-white/[0.08] text-[#D0D6E0]">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isPopular && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#F7F8F8] text-[#08090A] font-semibold text-[11px]">
                          {pkg.popularLabel}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8A909B]">
                        <Clock className="w-3 h-3" />
                        {pkg.duration.replace('ระยะเวลา ', '')}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle (fixed desktop min-height for clean horizontal price alignment) */}
                  <div className="lg:min-h-[112px]">
                    <h3 className="text-[17px] sm:text-lg font-semibold text-[#F7F8F8] leading-snug">
                      {pkg.name}
                    </h3>
                    <p className="text-[13px] text-[#9DA3AE] leading-relaxed mt-2">
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="my-5 sm:my-6 py-4 sm:py-5 border-y border-white/[0.07]">
                    <span className="text-[11px] text-[#8A909B]">เริ่มต้นที่</span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="font-mono text-3xl font-semibold tracking-tight text-[#F7F8F8]">
                        ฿{pkg.startingPrice}
                      </span>
                      <span className="text-xs text-[#9DA3AE]">{pkg.unit}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-6 sm:mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#D0D6E0]"
                      >
                        <Check
                          className={`w-3.5 h-3.5 mt-1 shrink-0 ${
                            isPopular ? 'text-[#F7F8F8]' : 'text-[#8A909B]'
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
                  className={`w-full min-h-[44px] sm:h-11 px-4 rounded-lg font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring ${
                    isPopular
                      ? 'bg-[#F7F8F8] hover:bg-white text-[#08090A]'
                      : 'bg-white/[0.04] hover:bg-[#F7F8F8] text-[#F7F8F8] hover:text-[#08090A] border border-white/[0.1]'
                  }`}
                >
                  <span>เลือกแพ็กเกจนี้</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Quiet Bottom Note */}
        <div className="mt-7 sm:mt-8 pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px]">
          <p className="text-[#9DA3AE]">
            <strong className="text-[#F7F8F8] font-medium">
              ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร?
            </strong>{' '}
            เราสามารถวางสถาปัตยกรรมและแบ่งเฟสพัฒนาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
          </p>
          <a
            href="#contact"
            className="text-[#F7F8F8] hover:text-[#D0D6E0] font-medium whitespace-nowrap inline-flex items-center gap-1 transition-colors"
          >
            คุยกับทีมวิศวกร <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
