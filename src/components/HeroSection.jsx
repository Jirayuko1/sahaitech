import React from 'react';
import {
  ArrowRight,
  Code2,
  CalendarCheck,
  ShieldCheck,
  ChevronRight,
  Check,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

export function HeroSection() {
  const trustIcons = [Code2, CalendarCheck, ShieldCheck];

  return (
    <section className="relative studio-dark-sheen text-white border-b border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* Asymmetric 5/7 Split on Desktop | Visual-First Above-the-Fold on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left 5 Columns: Crisp Editorial Copy & CTAs */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-blue-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{HERO_CONTENT.badge}</span>
            </p>

            <h1 className="text-[26px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.24] text-white">
              {HERO_CONTENT.headlineLead}
              <br className="hidden sm:inline" />{' '}
              <span className="text-slate-300">{HERO_CONTENT.headlineHighlight}</span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-[15px] lg:text-base leading-[1.68] max-w-xl">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Mobile-only Showcase Visual above CTA so Headline + Image + Primary CTA fit on first screen */}
            <figure className="lg:hidden space-y-2 pt-1">
              <div className="rounded-xl bg-[#0F141F] border border-white/[0.12] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="relative aspect-[16/9] bg-[#090C12]">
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
              <figcaption className="flex items-center justify-between gap-2 text-[11px] text-slate-400 px-0.5">
                <span className="font-medium text-slate-200">{HERO_CONTENT.mockupCaption}</span>
                <span className="font-mono text-[10px]">Web Backoffice · Mobile App</span>
              </figcaption>
            </figure>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-[15px] shadow-sm transition-all active:scale-[0.99] focus-ring"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:h-12 px-5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-slate-200 hover:text-white font-medium text-sm transition-colors focus-ring"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 pt-0.5">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                ประเมินราคาฟรีใน 24 ชม.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                แบ่งชำระตามงวดงาน · ออกใบเสนอราคาในนามบริษัทได้
              </span>
            </div>
          </div>

          {/* Right 7 Columns (Desktop): Cinema-Grade Studio Hardware Showcase */}
          <div className="hidden lg:block lg:col-span-7">
            <figure className="space-y-3">
              <div className="rounded-2xl bg-[#0F141F] border border-white/[0.12] overflow-hidden shadow-[0_28px_72px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="relative aspect-[16/9] bg-[#090C12]">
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

              <figcaption className="flex items-center justify-between gap-2 text-xs text-slate-400 px-1">
                <span className="font-medium text-slate-200">{HERO_CONTENT.mockupCaption}</span>
                <span className="font-mono text-[11px] text-slate-400">
                  Web Backoffice · Mobile App (iOS &amp; Android)
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Architectural Trust Strip */}
        <div className="mt-9 sm:mt-14 pt-6 sm:pt-8 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {HERO_CONTENT.trustHighlights.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div
                key={item.label}
                className={`flex items-start gap-3 py-3 sm:py-0 ${
                  idx === 0 ? 'pt-0 sm:pr-6' : idx === 1 ? 'sm:px-6' : 'pb-0 sm:pl-6'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.09] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-slate-200" />
                </div>
                <div>
                  <p className="text-[13px] sm:text-sm font-semibold text-white leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
