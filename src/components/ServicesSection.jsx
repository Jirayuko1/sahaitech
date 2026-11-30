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
      className="py-16 sm:py-22 lg:py-28 bg-white text-[#161616] border-b border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Netguru Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#2563EB] tracking-[0.04em] mb-3">
              01 / SERVICES &amp; PRICING
            </p>
            <h2 className="text-[26px] sm:text-4xl lg:text-[42px] tracking-[-0.025em] leading-[1.2] text-[#161616]">
              <span className="font-normal text-[#505050]">บริการพัฒนาและ</span>{' '}
              <strong className="font-bold text-[#161616]">ราคาเริ่มต้นที่ชัดเจน</strong>
            </h2>
          </div>
          <p className="text-[#505050] text-sm sm:text-[15px] max-w-md leading-[1.7]">
            กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ตรงกับขนาดธุรกิจเพื่อประเมินราคาเบื้องต้นได้ทันที
          </p>
        </div>

        {/* Mobile Quick Price Jump Strip */}
        <div className="flex lg:hidden gap-2 overflow-x-auto thin-scroll pb-5 -mx-4 px-4">
          {SERVICE_PACKAGES.map((pkg) => (
            <a
              key={pkg.id}
              href={`#pkg-${pkg.id}`}
              className={`shrink-0 px-3.5 py-2.5 rounded-md border text-xs font-semibold flex items-center gap-2 transition-colors ${
                pkg.popular
                  ? 'bg-[#161616] border-[#161616] text-white'
                  : 'bg-[#F5F5F5] border-[#EBEBEB] text-[#161616]'
              }`}
            >
              <span>
                {pkg.popular ? 'ยอดนิยม' : pkg.id === 'landing-web' ? 'เว็บไซต์' : 'แอป / ฮาร์ดแวร์'}
              </span>
              <span className="font-mono">฿{pkg.startingPrice}</span>
            </a>
          ))}
        </div>

        {/* 3 Architectural Cards: Crisp Light Side Cards + Commanding #161616 Obsidian Popular Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <div
                id={`pkg-${pkg.id}`}
                key={pkg.id}
                className={`relative rounded-xl p-6 sm:p-8 flex flex-col justify-between scroll-mt-24 transition-all duration-200 ${
                  isPopular
                    ? 'bg-[#161616] text-white border border-[#2E2E2E] shadow-[0_24px_60px_rgba(22,22,22,0.16)] lg:-translate-y-2'
                    : 'bg-[#F5F5F5] hover:bg-white text-[#161616] border border-[#EBEBEB] hover:border-[#C8C8C8] hover:shadow-[0_16px_40px_rgba(22,22,22,0.07)]'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Popular Badge + Duration */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-10 h-10 rounded-md flex items-center justify-center border ${
                        isPopular
                          ? 'bg-white/[0.06] border-white/[0.14] text-white'
                          : 'bg-white border-[#EBEBEB] text-[#161616]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isPopular && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#2563EB] text-white font-semibold text-[11px]">
                          {pkg.popularLabel}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                          isPopular ? 'text-[#B9B9B9]' : 'text-[#878787]'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {pkg.duration.replace('ระยะเวลา ', '')}
                      </span>
                    </div>
                  </div>

                  {/* Best-For Tag */}
                  <div
                    className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-md mb-4 ${
                      isPopular
                        ? 'bg-blue-500/15 text-blue-300 border border-blue-400/25'
                        : 'bg-white text-[#2563EB] border border-[#EBEBEB]'
                    }`}
                  >
                    {pkg.bestFor}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="lg:min-h-[108px]">
                    <h3
                      className={`text-lg sm:text-[19px] font-bold leading-snug tracking-[-0.015em] ${
                        isPopular ? 'text-white' : 'text-[#161616]'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-[13px] sm:text-sm leading-[1.68] mt-2 ${
                        isPopular ? 'text-[#B9B9B9]' : 'text-[#505050]'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Price */}
                  <div
                    className={`my-6 py-5 border-y ${
                      isPopular ? 'border-white/[0.12]' : 'border-[#E2E2E2]'
                    }`}
                  >
                    <span className={`text-xs ${isPopular ? 'text-[#B9B9B9]' : 'text-[#878787]'}`}>
                      เริ่มต้นที่
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span
                        className={`font-mono text-3xl sm:text-[36px] font-bold tracking-tight ${
                          isPopular ? 'text-white' : 'text-[#161616]'
                        }`}
                      >
                        ฿{pkg.startingPrice}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isPopular ? 'text-[#D4D4D4]' : 'text-[#505050]'
                        }`}
                      >
                        {pkg.unit}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[13px] sm:text-sm leading-relaxed ${
                          isPopular ? 'text-[#E5E5E5]' : 'text-[#505050]'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isPopular ? 'text-blue-400' : 'text-[#2563EB]'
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
                  className={`w-full min-h-[48px] sm:h-12 px-5 rounded-md font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring ${
                    isPopular
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                      : 'bg-white hover:bg-[#161616] text-[#161616] hover:text-white border-[1.5px] border-[#161616]'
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
        <div className="mt-8 px-6 py-5 rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <p className="text-[#505050]">
            <strong className="text-[#161616] font-semibold">
              ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร?
            </strong>{' '}
            เราสามารถวางสถาปัตยกรรมและแบ่งเฟสพัฒนาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
          </p>
          <a
            href="#contact"
            className="text-[#2563EB] hover:text-[#1D4ED8] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors"
          >
            <span>คุยกับทีมวิศวกร</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
