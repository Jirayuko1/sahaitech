import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export function MobileActionBar({ chatOpen, onOpenChat }) {
  const { brandConfig } = useSiteSettings();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [inContactSection, setInContactSection] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-hide sticky bar when the user is already inside the #contact quote form
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const contactEl = document.getElementById('contact');
    if (!contactEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInContactSection(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  if (!scrolledPastHero || chatOpen || inContactSection) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#161616]/96 backdrop-blur-md border-t border-white/[0.12] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.35)]"
      role="region"
      aria-label="แถบติดต่อด่วน"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href="#contact"
          className="flex-1 min-h-[42px] px-3 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>ประเมินราคาฟรี</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

        <a
          href={brandConfig.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] px-3.5 rounded-md bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors shrink-0"
        >
          <span>LINE</span>
          <ExternalLink className="w-3 h-3" />
        </a>

        <button
          type="button"
          onClick={onOpenChat}
          aria-label="ปรึกษาทีมวิศวกร"
          className="relative min-h-[42px] px-3.5 rounded-md bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.16] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <MessageSquare className="w-3.5 h-3.5" />
          <span>สอบถาม</span>
        </button>
      </div>
    </div>
  );
}
