import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Monitor,
  Clock,
  Share2,
  Check,
  Pause,
  Play,
  ExternalLink,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Footer } from './Footer';
import { InteractiveSystemPreview } from './LiveDemoModal';
import { ProjectCardMedia } from './ProjectCardMedia';
import { CASE_STUDIES } from '../data/portfolioData';
import { BUILT_IN_DEMO_TYPES } from '../services/portfolioService';

function RelatedProjectCard({ rel, onSelectStudy }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelectStudy(rel)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group text-left focus-ring rounded-lg"
    >
      <ProjectCardMedia
        image={rel.image}
        imageAlt={rel.imageAlt}
        previewVideo={rel.previewVideo}
        isHovered={hovered}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mt-4 mb-2">
        <span className="font-mono text-[11px] text-[#B9B9B9]">
          {rel.code} · {rel.clientLabel}
        </span>
        <span className="font-mono text-[10px] text-[#878787] uppercase">
          {rel.shortBadge}
        </span>
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
        {rel.title}
      </h3>
      <p className="text-xs sm:text-sm text-[#B9B9B9] mt-2 line-clamp-2">
        {rel.shortSummary}
      </p>
      <div className="mt-3.5 pt-3 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {rel.metrics?.map((m) => (
            <span key={m.label} className="inline-flex items-baseline gap-1.5">
              <strong className="font-mono text-xs sm:text-sm font-bold text-white">{m.value}</strong>
              <span className="text-[11px] text-[#878787]">{m.label}</span>
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 group-hover:text-blue-400">
          <span>ดูรายละเอียด</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </button>
  );
}

export function CaseStudyPage({
  study,
  allProjects = CASE_STUDIES,
  onBack,
  onSelectStudy,
  onRequestQuote,
  onOpenPortal,
  onOpenPrivacy,
  onNavigateHomeSection,
}) {
  const [linkCopied, setLinkCopied] = useState(false);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const heroVideoRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLinkCopied(false);
    setHeroVideoPlaying(true);
  }, [study.id]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || !study.previewVideo) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => setHeroVideoPlaying(true)).catch(() => setHeroVideoPlaying(false));
    }
  }, [study.id, study.previewVideo]);

  const handleToggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setHeroVideoPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setHeroVideoPlaying(false);
    }
  };

  const handleCopyProjectUrl = async () => {
    const url = `${window.location.origin}/work/${study.id}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const area = document.createElement('textarea');
        area.value = url;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(false);
    }
  };

  const projectPool =
    Array.isArray(allProjects) && allProjects.length > 0 ? allProjects : CASE_STUDIES;
  const relatedStudies = projectPool.filter((item) => item.id !== study.id).slice(0, 2);
  const hasBuiltInDemo = BUILT_IN_DEMO_TYPES.includes(study.demoType);
  const hasChallenges = Array.isArray(study.challenges) && study.challenges.length > 0;
  const hasWorkAreas = Array.isArray(study.workAreas) && study.workAreas.length > 0;
  const overviewParagraphs =
    Array.isArray(study.clientOverview) && study.clientOverview.length > 0
      ? study.clientOverview
      : study.shortSummary
      ? [study.shortSummary]
      : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#161616] text-white">
      {/* Top Minimal Sticky Case Study Navbar */}
      <header className="sticky top-0 z-40 bg-[#161616]/95 backdrop-blur-md border-b border-white/[0.1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-white/[0.16] hover:border-white hover:bg-white text-white hover:text-[#161616] text-xs font-semibold transition-colors focus-ring shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>กลับหน้าหลัก</span>
            </button>

            <button
              type="button"
              onClick={onBack}
              className="hidden sm:flex items-center gap-2 focus-ring rounded-md"
            >
              <BrandMark size={24} />
              <span className="font-bold text-sm tracking-[-0.02em] text-white">
                Sahai<span className="text-blue-400">Tech</span>
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyProjectUrl}
              aria-label="คัดลอกลิงก์หน้าผลงานนี้"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-white/[0.16] hover:border-white text-white/85 hover:text-white text-xs font-medium transition-colors focus-ring"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline text-emerald-300">คัดลอกลิงก์แล้ว</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">แชร์ลิงก์</span>
                </>
              )}
            </button>

            {hasBuiltInDemo ? (
              <a
                href="#interactive-preview"
                className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-white/[0.18] hover:border-white text-white/85 hover:text-white text-xs font-medium transition-colors"
              >
                <Monitor className="w-3.5 h-3.5 text-blue-400" />
                <span>ทดลองใช้งานระบบตัวอย่าง</span>
              </a>
            ) : study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-white/[0.18] hover:border-white text-white/85 hover:text-white text-xs font-medium transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                <span>เปิดชมเว็บไซต์จริง</span>
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => onRequestQuote(study)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors focus-ring"
            >
              <span>ขอประเมินราคาระบบนี้</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. HERO SPLIT (Netguru UBS Case Study Hero Architecture) */}
        <section className="py-14 sm:py-20 lg:py-24 bg-[#161616] border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Title + Boxed Scope Line */}
              <div className="lg:col-span-6 space-y-6">
                <p className="font-mono text-[11px] font-medium text-[#B9B9B9] uppercase tracking-[0.06em]">
                  CASE STUDIES <span className="text-white/30 mx-1.5">/</span>{' '}
                  <span className="text-blue-400">{study.shortBadge}</span>
                </p>

                <h1 className="font-hero-thai text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.2] tracking-[-0.02em]">
                  {study.title}
                </h1>

                {/* Boxed Scope Bar (Exact Netguru UBS Detail) */}
                {study.scopeLine && (
                  <div className="inline-block border border-white/25 px-4 py-2.5 font-mono text-[11px] leading-relaxed text-[#E5E5E5] tracking-[0.03em]">
                    {study.scopeLine}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#case-client"
                    className="inline-flex items-center gap-2 font-mono text-[11px] text-[#B9B9B9] hover:text-white tracking-[0.05em] uppercase transition-colors"
                  >
                    <ArrowDown className="w-3.5 h-3.5 text-blue-400" />
                    <span>เลื่อนอ่านรายละเอียด · {study.readTime || 'อ่าน 3 นาที'}</span>
                  </a>

                  {hasBuiltInDemo ? (
                    <a
                      href="#interactive-preview"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>ข้ามไปทดลองระบบจริง →</span>
                    </a>
                  ) : study.liveUrl ? (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>เปิดชมระบบ / เว็บไซต์จริง →</span>
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Right Showcase Visual (Plays Real Project Preview Video with Pause/Play Toggle) */}
              <div className="lg:col-span-6">
                <div className="relative rounded-lg overflow-hidden bg-[#222222] border border-white/[0.1] shadow-[0_28px_72px_rgba(0,0,0,0.55)]">
                  {study.previewVideo ? (
                    <>
                      <video
                        ref={heroVideoRef}
                        key={study.previewVideo}
                        src={study.previewVideo}
                        poster={study.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        className="w-full aspect-[16/10] object-cover object-center"
                      />
                      <button
                        type="button"
                        onClick={handleToggleHeroVideo}
                        aria-label={heroVideoPlaying ? 'หยุดวิดีโอตัวอย่างชั่วคราว' : 'เล่นวิดีโอตัวอย่าง'}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-[#161616]/80 hover:bg-[#161616] backdrop-blur-md border border-white/[0.18] text-[11px] font-mono text-white transition-colors focus-ring"
                      >
                        {heroVideoPlaying ? (
                          <>
                            <Pause className="w-3 h-3" />
                            <span>หยุดชั่วคราว</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>เล่นวิดีโอ</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      width={1376}
                      height={768}
                      className="w-full aspect-[16/10] object-cover object-center"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. THE CLIENT & KEY OUTCOMES (#242424 Charcoal Split) */}
        <section id="case-client" className="py-16 sm:py-22 lg:py-24 bg-[#242424] border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-[11px] font-medium text-[#B9B9B9] uppercase tracking-[0.08em]">
                  THE CLIENT · ภาพรวมธุรกิจ
                </p>

                <div className="space-y-4 text-[15px] sm:text-base text-[#E5E5E5] leading-[1.8]">
                  {overviewParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Right KPI & Delivery Metrics Block */}
              <div className="lg:col-span-6">
                <div className="rounded-xl bg-[#161616] border border-white/[0.1] p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.1]">
                    <span className="font-mono text-[11px] text-[#B9B9B9] uppercase tracking-[0.06em]">
                      KEY RESULTS · ผลลัพธ์หลัก
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-400">
                      <Clock className="w-3.5 h-3.5" />
                      {study.deliveryTime}
                    </span>
                  </div>

                  {study.metrics?.length > 0 && (
                    <div className="grid grid-cols-2 gap-6">
                      {study.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                            {m.value}
                          </p>
                          <p className="text-xs sm:text-sm text-[#B9B9B9] mt-1.5">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {study.techTags?.length > 0 && (
                    <div className="pt-4 border-t border-white/[0.1]">
                      <p className="text-xs font-mono text-[#878787] uppercase mb-2.5">
                        เทคโนโลยีที่ใช้พัฒนา
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {study.techTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.1] font-mono text-xs text-[#E5E5E5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE CHALLENGE (3-Column Grid on #161616 — Exact Netguru Reference) */}
        {hasChallenges && (
          <section className="py-16 sm:py-22 lg:py-28 bg-[#161616] border-b border-white/[0.08]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-[11px] font-medium text-[#B9B9B9] uppercase tracking-[0.08em]">
                  THE CHALLENGE · โจทย์และปัญหาเดิม
                </p>
                {study.challengeHeadline && (
                  <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-[1.2]">
                    {study.challengeHeadline}
                  </h2>
                )}
                {study.challengeIntro && (
                  <p className="text-sm sm:text-base text-[#B9B9B9] leading-[1.75]">
                    {study.challengeIntro}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-2">
                {study.challenges.map((ch, idx) => (
                  <div key={ch.code || idx} className="space-y-3">
                    <p className="font-mono text-[11px] font-semibold text-blue-400 tracking-[0.06em]">
                      {ch.code}
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {ch.title}
                    </h3>
                    <p className="text-sm text-[#B9B9B9] leading-[1.72]">
                      {ch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 4. LIGHT STAGE SHOWCASE + REAL INTERACTIVE SYSTEM PREVIEW (#F5F5F5) */}
        {hasBuiltInDemo && (
          <section
            id="interactive-preview"
            className="py-16 sm:py-22 lg:py-26 bg-[#F5F5F5] text-[#161616] scroll-mt-16"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-medium text-[#2563EB] tracking-[0.05em] uppercase mb-2">
                    INTERACTIVE SYSTEM PREVIEW
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#161616] tracking-[-0.02em]">
                    ทดลองใช้งานหน้าจอระบบตัวอย่างจริง
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#505050] max-w-sm">
                  คุณสามารถคลิกทดสอบฟังก์ชันการทำงานหลักของโปรเจกต์นี้ได้ทันทีบนหน้านี้
                </p>
              </div>

              {/* Clean Framed Application Window */}
              <div className="rounded-xl bg-white border border-[#E2E2E2] shadow-[0_24px_60px_rgba(22,22,22,0.08)] overflow-hidden">
                <div className="px-5 py-3 bg-[#161616] text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Monitor className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="font-mono text-[11px] text-[#E5E5E5] truncate">
                      {study.code} · {study.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-emerald-400 shrink-0">
                    LIVE INTERACTIVE
                  </span>
                </div>
                <div className="p-4 sm:p-6 lg:p-8 bg-[#F5F5F5]">
                  <InteractiveSystemPreview demoType={study.demoType} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. WHAT WE DID (Exact Netguru Hairline-Divided 4 Areas on #161616) */}
        {hasWorkAreas && (
          <section className="py-16 sm:py-22 lg:py-28 bg-[#161616]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Intro Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-12 sm:pb-16">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-medium text-[#B9B9B9] uppercase tracking-[0.08em]">
                    WHAT WE DID · สิ่งที่เราพัฒนา
                  </p>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  {study.whatWeDidHeadline && (
                    <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-[1.22]">
                      {study.whatWeDidHeadline}
                    </h2>
                  )}
                  {study.whatWeDidIntro && (
                    <p className="text-sm sm:text-base text-[#B9B9B9] leading-[1.78] max-w-2xl">
                      {study.whatWeDidIntro}
                    </p>
                  )}
                </div>
              </div>

              {/* Hairline-Divided Work Area Rows */}
              <div className="divide-y divide-white/[0.14] border-t border-white/[0.14]">
                {study.workAreas.map((area, idx) => (
                  <div
                    key={area.areaCode || idx}
                    className="py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start"
                  >
                    <div className="lg:col-span-4 space-y-1.5">
                      <p className="font-mono text-[11px] font-medium text-[#E5E5E5] tracking-[0.05em]">
                        {area.areaCode}
                      </p>
                      <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-blue-400 tracking-[0.06em]">
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-blue-400 shrink-0" />
                        <span>{area.tag}</span>
                      </p>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug tracking-[-0.015em]">
                        {area.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#B9B9B9] leading-[1.78] max-w-2xl">
                        {area.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. BOLD FULL-BLEED IMPACT & QUOTE CTA BAND (SahaiTech Cobalt Blue #2563EB) */}
        <section className="py-16 sm:py-22 lg:py-26 bg-[#2563EB] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-4 max-w-4xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-100">
                BUSINESS IMPACT · ผลลัพธ์หลังขึ้นระบบจริง
              </p>
              <div className="w-8 h-[2px] bg-white" />
              <blockquote className="font-hero-thai text-2xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.32] tracking-[-0.015em] text-white">
                {study.impactQuote ||
                  study.shortSummary ||
                  'สนใจพัฒนาระบบที่ออกแบบตามโจทย์ธุรกิจของคุณโดยเฉพาะ?'}
              </blockquote>
              {(study.impactSubtext || !study.impactQuote) && (
                <p className="text-sm sm:text-base text-blue-100 pt-1">
                  {study.impactSubtext ||
                    'ปรึกษาทีมวิศวกร SahaiTech และประเมินงบประมาณเบื้องต้นฟรีภายใน 24 ชม.'}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestQuote(study)}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] sm:h-[52px] px-7 rounded-md bg-white hover:bg-[#161616] text-[#161616] hover:text-white font-semibold text-sm sm:text-[15px] transition-colors focus-ring"
              >
                <span>ขอประเมินราคาระบบลักษณะนี้</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] sm:h-[52px] px-6 rounded-md border-[1.5px] border-white/75 hover:border-white hover:bg-white/10 text-white font-semibold text-sm transition-colors focus-ring"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>กลับหน้ารวมผลงานทั้งหมด</span>
              </button>
            </div>
          </div>
        </section>

        {/* 7. NEXT CASE STUDIES */}
        <section className="py-16 sm:py-20 bg-[#161616]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                โปรเจกต์อื่นที่น่าสนใจ
              </h2>
              <button
                type="button"
                onClick={onBack}
                className="text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                ดูทั้งหมด →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedStudies.map((rel) => (
                <RelatedProjectCard
                  key={rel.id}
                  rel={rel}
                  onSelectStudy={onSelectStudy}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenPortal={onOpenPortal}
        onNavigateSection={onNavigateHomeSection}
      />
    </div>
  );
}
