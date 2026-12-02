import React, { useRef, useEffect } from 'react';
import {
  ArrowRight,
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
      className="relative min-h-0 md:min-h-[90svh] lg:min-h-[min(96svh,860px)] bg-[#161616] text-white overflow-hidden flex flex-col justify-between"
    >
      {/*
        Netguru Responsive Hero Video Architecture:
        - Mobile (< md): Native 16:9 uncropped widescreen frame right below the Navbar, smoothly faded into #161616
        - Desktop (>= md): Full-bleed background video covering the entire Hero viewport
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 w-full pt-16 sm:pt-[72px] md:pt-0 md:absolute md:inset-0 bg-[#161616]"
      >
        <div className="relative w-full aspect-video md:aspect-auto md:h-full overflow-hidden bg-[#161616]">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={HERO_CONTENT.heroPoster}
            disablePictureInPicture
            controlsList="nodownload noplaybackrate nofullscreen"
            className="w-full h-full object-contain md:object-cover object-center opacity-100"
          >
            <source src={HERO_CONTENT.heroVideo} type="video/mp4" />
          </video>

          {/* Mobile seamless bottom/diagonal blend into #161616 */}
          <div className="md:hidden absolute inset-0 hero-video-scrim-mobile" />

          {/* Desktop ultra-clear left readability scrim */}
          <div className="hidden md:block absolute inset-0 hero-video-scrim" />
        </div>
      </div>

      {/* Main Concise Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 pb-8 md:mt-0 md:pt-36 md:pb-14 lg:pt-44 lg:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Commanding Hero H1 (IBM Plex Sans Thai) */}
          <h1 className="font-hero-thai text-[30px] sm:text-[40px] md:text-5xl lg:text-[56px] xl:text-[62px] tracking-[-0.02em] leading-[1.18] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            <span className="font-normal text-white/90">{HERO_CONTENT.headlineLead}</span>
            <br />
            <strong className="font-bold text-white">{HERO_CONTENT.headlineHighlight}</strong>
          </h1>

          {/* Single-Line Crisp Value Statement */}
          <p className="text-white/85 text-sm sm:text-base md:text-lg leading-[1.65] max-w-xl font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
            {HERO_CONTENT.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] sm:h-[52px] px-7 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-[15px] transition-colors focus-ring shadow-sm"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:h-[52px] px-7 rounded-md bg-white/[0.06] hover:bg-white text-white hover:text-[#161616] border-[1.5px] border-white/75 hover:border-white backdrop-blur-[2px] font-semibold text-sm sm:text-[15px] transition-colors focus-ring"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Slim Translucent Bottom Trust Strip */}
      <div className="relative z-10 border-t border-white/[0.12] bg-[#161616] md:bg-black/30 md:backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6 pr-16 sm:pr-0 md:pr-44 lg:pr-52">
            {HERO_CONTENT.trustHighlights.map((item, idx) => {
              const Icon = trustIcons[idx];
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-white/[0.08] border border-white/[0.14] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] sm:text-sm font-semibold text-white leading-tight truncate">
                      {item.label}
                    </p>
                    <p className="text-[11px] sm:text-xs text-white/70 truncate mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
