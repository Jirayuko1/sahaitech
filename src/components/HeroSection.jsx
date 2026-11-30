import React from 'react';
import {
  ArrowRight,
  Monitor,
  Smartphone,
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Sharp Linear Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-[#D0D6E0]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1 className="text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.24] text-[#F7F8F8]">
              {HERO_CONTENT.headlineLead}{' '}
              <span className="text-[#8A94FF]">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-[#9DA3AE] text-[15px] sm:text-base leading-[1.7] max-w-lg">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white font-medium text-sm transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-[#D0D6E0] hover:text-[#F7F8F8] font-medium text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 text-[#8C929C]" />
              </a>
            </div>

            {/* Subtle Linear Metadata Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#8C929C]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                ประเมินราคาและวางโครงสร้างเบื้องต้นฟรี
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#5E6AD2]" />
                แบ่งชำระตามงวดงาน · ออกใบเสนอราคาในนามบริษัทได้
              </span>
            </div>
          </div>

          {/* Right Column: Real Studio Hardware Photograph (Web Backoffice + Mobile App) */}
          <div className="lg:col-span-6">
            {/* Explicit Label */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#D0D6E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5E6AD2]" />
                {HERO_CONTENT.mockupCaption}
              </span>
              <span className="text-[11px] font-mono text-[#8C929C] hidden sm:inline">
                Web Backoffice + Mobile App
              </span>
            </div>

            {/* Real Photorealistic Showcase Frame */}
            <figure className="rounded-xl bg-[#0E1013] border border-white/[0.1] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="relative aspect-[16/9] bg-[#08090A] overflow-hidden">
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
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0E1013] via-[#0E1013]/30 to-transparent"
                />
              </div>

              {/* Clean Static Device Identification Footer */}
              <figcaption className="px-4 py-2.5 bg-[#0B0C0E] border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#D0D6E0]">
                  <Monitor className="w-3.5 h-3.5 text-[#8A94FF]" />
                  <span>Web Backoffice Dashboard</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-mono">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile App (iOS &amp; Android)</span>
                </span>
              </figcaption>
            </figure>

            {/* 3 Concise Trust Highlights (Linear Unified Hairline Bar) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl border border-white/[0.08] bg-[#0E1013] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] mt-4 overflow-hidden">
              {HERO_CONTENT.trustHighlights.map((item, idx) => {
                const Icon = trustIcons[idx];
                return (
                  <div key={item.label} className="flex items-center gap-2 px-3.5 py-2.5">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        idx === 1 ? 'text-emerald-400' : 'text-[#8A94FF]'
                      }`}
                    />
                    <span className="text-xs font-medium text-[#D0D6E0] leading-snug">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
