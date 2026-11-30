import React from 'react';
import {
  ArrowRight,
  Code2,
  CalendarCheck,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

export function HeroSection() {
  const trustIcons = [Code2, CalendarCheck, ShieldCheck];

  return (
    <section className="relative bg-[#08090A] linear-hero-sheen border-b border-white/[0.07] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        {/* Top Asymmetric Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Pure Linear Monochrome Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-[13px] font-medium text-[#9DA3AE] tracking-normal">
              {HERO_CONTENT.badge}
            </p>

            <h1 className="text-[28px] sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.025em] leading-[1.24] text-[#F7F8F8]">
              {HERO_CONTENT.headlineLead}
              <br className="hidden sm:inline" />{' '}
              <span className="text-[#9DA3AE]">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-[#8A909B] text-[15px] sm:text-base leading-[1.7] max-w-lg font-normal">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Consistent Linear CTA Pair: Crisp White Primary + Quiet Hairline Secondary */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.1] text-[#D0D6E0] hover:text-[#F7F8F8] font-medium text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 text-[#8A909B]" />
              </a>
            </div>

            <p className="pt-1 text-xs text-[#8A909B]">
              ประเมินราคาและวางโครงสร้างเบื้องต้นฟรี · แบ่งชำระตามงวดงาน · ออกใบเสนอราคาในนามบริษัทได้
            </p>
          </div>

          {/* Right: Clean Uncluttered Studio Hardware Showcase */}
          <div className="lg:col-span-6">
            <figure className="space-y-3">
              <div className="rounded-xl bg-[#0D0F12] border border-white/[0.1] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[16/9] bg-[#08090A]">
                  <img
                    src={HERO_CONTENT.mockupImage}
                    alt={HERO_CONTENT.mockupAlt}
                    width={1376}
                    height={768}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <figcaption className="flex items-center justify-between gap-2 text-xs text-[#8A909B] px-0.5">
                <span className="font-medium text-[#D0D6E0]">{HERO_CONTENT.mockupCaption}</span>
                <span className="font-mono text-[11px] text-[#8A909B]">
                  Web Backoffice · Mobile App
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Architectural Trust Bar (Full-width borderless Linear hairline strip) */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {HERO_CONTENT.trustHighlights.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div key={item.label} className="flex items-start gap-3">
                <Icon className="w-4 h-4 text-[#9DA3AE] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F7F8F8] leading-snug">{item.label}</p>
                  <p className="text-xs text-[#8A909B] mt-1">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
