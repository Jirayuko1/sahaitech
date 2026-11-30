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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* Asymmetric 5/7 Desktop Split — larger visual stage, both copy + showcase 100% above the fold */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Crisp Editorial Copy & CTAs */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <p className="text-xs sm:text-[13px] font-medium text-[#9DA3AE]">
              {HERO_CONTENT.badge}
            </p>

            <h1 className="text-[26px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.24] text-[#F7F8F8]">
              {HERO_CONTENT.headlineLead}
              <br className="hidden sm:inline" />{' '}
              <span className="text-[#9DA3AE]">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-[#8A909B] text-sm sm:text-[15px] lg:text-base leading-[1.7] max-w-xl">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary & Secondary CTAs (Full-width thumb-friendly on mobile, inline on sm+) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] sm:h-11 px-5 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:h-11 px-5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.1] text-[#D0D6E0] hover:text-[#F7F8F8] font-medium text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 text-[#8A909B]" />
              </a>
            </div>

            <p className="text-[11px] sm:text-xs text-[#8A909B] leading-relaxed">
              ประเมินราคาและวางโครงสร้างเบื้องต้นฟรี · แบ่งชำระตามงวดงาน · ออกใบเสนอราคาในนามบริษัทได้
            </p>
          </div>

          {/* Right 7 Columns: Expanded Cinema-Grade Hardware Showcase */}
          <div className="lg:col-span-7">
            <figure className="space-y-2.5 sm:space-y-3">
              <div className="rounded-xl bg-[#0D0F12] border border-white/[0.1] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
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

              <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A909B] px-0.5">
                <span className="font-medium text-[#D0D6E0]">{HERO_CONTENT.mockupCaption}</span>
                <span className="font-mono text-[11px] text-[#8A909B]">
                  Web Backoffice · Mobile App
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Architectural Trust Strip (Clean Hairline Row on Desktop, Tight Dividers on Mobile) */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
          {HERO_CONTENT.trustHighlights.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div
                key={item.label}
                className={`flex items-start gap-3 py-3.5 sm:py-0 ${
                  idx === 0 ? 'pt-0 sm:pr-6' : idx === 1 ? 'sm:px-6' : 'pb-0 sm:pl-6'
                }`}
              >
                <Icon className="w-4 h-4 text-[#9DA3AE] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] sm:text-sm font-medium text-[#F7F8F8] leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#8A909B] mt-0.5 sm:mt-1">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
