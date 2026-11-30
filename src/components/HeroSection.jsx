import React, { useRef, useEffect } from 'react';
import {
  ArrowRight,
  ArrowDown,
  Check,
  Code2,
  CalendarCheck,
  ShieldCheck,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

export function HeroSection() {
  const videoRef = useRef(null);
  const trustIcons = [Code2, CalendarCheck, ShieldCheck];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const ensurePlaying = () => {
      if (!video) return;
      video.muted = true;
      if (video.paused || video.ended) {
        if (video.ended) {
          video.currentTime = 0;
        }
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }
    };

    const handleEnded = () => {
      video.currentTime = 0;
      ensurePlaying();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    ensurePlaying();

    video.addEventListener('canplay', ensurePlaying);
    video.addEventListener('loadeddata', ensurePlaying);
    video.addEventListener('pause', ensurePlaying);
    video.addEventListener('ended', handleEnded);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pointerdown', ensurePlaying, { passive: true });
    window.addEventListener('touchstart', ensurePlaying, { passive: true });

    return () => {
      video.removeEventListener('canplay', ensurePlaying);
      video.removeEventListener('loadeddata', ensurePlaying);
      video.removeEventListener('pause', ensurePlaying);
      video.removeEventListener('ended', handleEnded);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointerdown', ensurePlaying);
      window.removeEventListener('touchstart', ensurePlaying);
    };
  }, []);

  return (
    <section
      aria-label="แนะนำบริการ SahaiTech"
      className="relative min-h-[90svh] lg:min-h-[min(96svh,880px)] bg-[#161616] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Bleed Continuous Looping Background Video (Netguru Hero Architecture) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#161616]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate nofullscreen"
          className="w-full h-full object-cover object-center scale-[1.02] opacity-85"
        >
          <source src={HERO_CONTENT.heroVideo} type="video/mp4" />
        </video>

        {/* Multi-layer editorial scrim for crisp headline contrast */}
        <div className="absolute inset-0 hero-video-scrim" />
      </div>

      {/* Main Editorial Content Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10 sm:pt-36 sm:pb-14 lg:pt-44 lg:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl space-y-6 sm:space-y-8">
          {/* Minimal Architectural Overline */}
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-mono tracking-[0.02em] text-[#D4D4D4]">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB] shrink-0" />
            <span>{HERO_CONTENT.badge}</span>
          </div>

          {/* Commanding Netguru-Style Weight-Contrast H1 (IBM Plex Sans Thai) */}
          <h1 className="font-hero-thai text-[32px] sm:text-5xl lg:text-[58px] xl:text-[64px] tracking-[-0.02em] leading-[1.18] text-white">
            <span className="font-normal text-white/85">{HERO_CONTENT.headlineLead}</span>
            <br />
            <strong className="font-bold text-white">{HERO_CONTENT.headlineHighlight}</strong>
          </h1>

          {/* Crisp Subheadline */}
          <p className="text-[#D4D4D4] text-[15px] sm:text-lg leading-[1.7] max-w-2xl font-normal">
            {HERO_CONTENT.subheadline}
          </p>

          {/* Sharp-Modern Netguru CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] sm:h-[54px] px-7 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-[15px] transition-colors focus-ring"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] sm:h-[54px] px-7 rounded-md bg-transparent hover:bg-white text-white hover:text-[#161616] border-[1.5px] border-white/75 hover:border-white font-semibold text-sm sm:text-[15px] transition-colors focus-ring"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Concise Assurance Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#B9B9B9] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              ประเมินราคาและวางโครงสร้างเบื้องต้นฟรีภายใน 24 ชม.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              แบ่งชำระตามงวดงาน · ออกใบเสนอราคาในนามบริษัทได้
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Anchored Netguru Trust Bar */}
      <div className="relative z-10 border-t border-white/[0.14] bg-[#161616]/65 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* 3 Core Engineering Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 flex-1">
              {HERO_CONTENT.trustHighlights.map((item, idx) => {
                const Icon = trustIcons[idx];
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-white/[0.06] border border-white/[0.12] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-[13px] sm:text-sm font-semibold text-white leading-snug">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#B9B9B9] mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Scroll Anchor */}
            <div className="hidden lg:flex items-center justify-end shrink-0">
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md text-xs font-medium text-[#D4D4D4] hover:text-white transition-colors"
              >
                <span>ดูบริการ</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
