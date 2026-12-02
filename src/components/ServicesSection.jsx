import React from 'react';
import {
  Globe,
  Layers,
  Smartphone,
  Check,
  Clock,
  ArrowRight,
  Star,
  Send,
} from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { ProjectEstimator } from './ProjectEstimator';

const ICON_MAP = {
  Globe,
  Layers,
  Smartphone,
};

export function ServicesSection({ onSelectPackage, onApplyEstimate }) {
  return (
    <section
      id="services"
      className="py-16 sm:py-22 lg:py-28 bg-white text-[#161616] border-b border-[#EBEBEB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header matching Reference Structure */}
        <Reveal>
          <div className="max-w-2xl mx-auto text-center space-y-3.5 mb-10 sm:mb-14 lg:mb-16">
            <div className="inline-flex items-center justify-center gap-3 text-[11px] sm:text-xs font-mono font-medium tracking-[0.14em] text-[#878787] uppercase">
              <span aria-hidden="true" className="w-8 sm:w-12 h-px bg-[#D4D4D4]" />
              <span>01 / PACKAGE &amp; PRICING</span>
              <span aria-hidden="true" className="w-8 sm:w-12 h-px bg-[#D4D4D4]" />
            </div>

            <h2 className="font-hero-thai text-[28px] sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.2] text-[#161616]">
              บริการพัฒนาและ
              <br />
              ราคาเริ่มต้นที่<span className="text-[#2563EB]">ชัดเจน</span>
            </h2>

            <p className="text-[#505050] text-sm sm:text-[15px] leading-[1.7] max-w-xl mx-auto">
              กำหนดงบประมาณตามขอบเขตงานจริง ไม่มีค่าแอบแฝงรายเดือน เลือกแพ็กเกจที่ตรงกับขนาดธุรกิจเพื่อประเมินราคาเบื้องต้นได้ทันที
            </p>
          </div>
        </Reveal>

        {/* Mobile Quick Price Jump Strip */}
        <div className="flex lg:hidden gap-2 overflow-x-auto thin-scroll pb-6 -mx-4 px-4">
          {SERVICE_PACKAGES.map((pkg) => (
            <a
              key={pkg.id}
              href={`#pkg-${pkg.id}`}
              className={`shrink-0 px-4 py-2 rounded-full border text-xs font-semibold flex items-center gap-2 transition-colors ${
                pkg.popular
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[#161616] border-[#161616] text-white'
              }`}
            >
              <span>
                {pkg.popular ? 'ยอดนิยม' : pkg.id === 'landing-web' ? 'เว็บไซต์' : 'แอป / ฮาร์ดแวร์'}
              </span>
              <span className="font-mono">฿{pkg.startingPrice}</span>
            </a>
          ))}
        </div>

        {/* 3 Dark Obsidian Pricing Cards on Crisp White Background */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6 items-stretch pt-4">
          {SERVICE_PACKAGES.map((pkg, idx) => {
            const Icon = ICON_MAP[pkg.iconName] || Layers;
            const isPopular = pkg.popular;

            return (
              <Reveal key={pkg.id} delay={idx * 90} className="flex">
                <div
                  id={`pkg-${pkg.id}`}
                  className={`relative w-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between scroll-mt-24 bg-[#161616] text-white transition-all duration-200 ${
                    isPopular
                      ? 'border-2 border-[#2563EB] shadow-[0_24px_60px_rgba(37,99,235,0.22)] lg:-translate-y-2'
                      : 'border border-white/[0.12] hover:border-white/25 shadow-[0_18px_45px_rgba(22,22,22,0.14)]'
                  }`}
                >
                {/* Floating Top-Center Pill Badge for Popular Card */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold whitespace-nowrap shadow-[0_8px_20px_rgba(37,99,235,0.45)]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>แนะนำ{pkg.popularLabel}</span>
                    </span>
                  </div>
                )}

                <div>
                  {/* Card Header: Square Rounded Icon Left + Title & BestFor Right */}
                  <div className="flex items-start gap-3.5 pt-1">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                        isPopular
                          ? 'bg-[#2563EB]/20 border-[#3B82F6]/45 text-blue-400'
                          : 'bg-white/[0.06] border-white/[0.12] text-blue-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[17px] sm:text-lg font-bold text-white leading-snug tracking-[-0.01em]">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-[#A3A3A3] leading-relaxed mt-1">
                        {pkg.bestFor}
                      </p>
                    </div>
                  </div>

                  {/* Prominent Price + Duration */}
                  <div className="mt-6 mb-5 pb-5 border-b border-white/[0.1]">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-mono text-3xl sm:text-[38px] font-bold tracking-tight text-white">
                        ฿{pkg.startingPrice}
                      </span>
                      <span className="text-xs sm:text-sm text-[#A3A3A3] font-medium">
                        / เริ่มต้น ({pkg.unit})
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-blue-400">
                        <Clock className="w-3.5 h-3.5" />
                        {pkg.duration}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] text-[#B9B9B9] leading-relaxed mt-3">
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Feature Checklist with Crisp Blue Checkmarks */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13px] sm:text-sm text-[#E5E5E5] leading-relaxed"
                      >
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#3B82F6]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full-Width Pill CTA Button */}
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full min-h-[48px] sm:h-12 px-6 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all focus-ring ${
                    isPopular
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]'
                      : 'bg-transparent hover:bg-white text-white hover:text-[#161616] border border-white/30 hover:border-white'
                  }`}
                >
                  <span>เลือกแพ็กเกจนี้</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive 15-Second Budget & Timeline Estimator */}
        {onApplyEstimate && (
          <Reveal delay={90}>
            <ProjectEstimator onApplyEstimate={onApplyEstimate} />
          </Reveal>
        )}

        {/* Bottom Full-Width Dark Enterprise Callout Bar */}
        <Reveal delay={120}>
          <div className="mt-8 sm:mt-10 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl bg-[#161616] border border-white/[0.12] shadow-[0_16px_40px_rgba(22,22,22,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center shrink-0">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                ต้องการเชื่อมระบบ ERP เดิม หรือพัฒนาระดับองค์กร?
              </h3>
              <p className="text-xs sm:text-sm text-[#B9B9B9] mt-0.5 leading-relaxed">
                เราสามารถวางสถาปัตยกรรมและแบ่งเฟสพัฒนาแยกตามโมดูลเพื่อให้คุ้มงบที่สุด
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="w-full sm:w-auto min-h-[46px] sm:h-11 px-6 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm whitespace-nowrap inline-flex items-center justify-center gap-2 transition-colors shrink-0 focus-ring"
          >
            <span>คุยกับทีมวิศวกร</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
