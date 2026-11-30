import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG } from '../data/portfolioData';

export function MobileActionBar({ chatOpen, onOpenChat }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || chatOpen) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#090C12]/95 backdrop-blur-xl border-t border-white/[0.12] px-3 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.35)]"
      role="region"
      aria-label="แถบติดต่อด่วน"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href="#contact"
          className="flex-1 min-h-[42px] px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <span>ประเมินราคาฟรี</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

        <a
          href={BRAND_CONFIG.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] px-3.5 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors shrink-0"
        >
          <span>LINE</span>
          <ExternalLink className="w-3 h-3" />
        </a>

        <button
          type="button"
          onClick={onOpenChat}
          aria-label="เปิดแชทด่วนกับทีมพัฒนา"
          className="relative min-h-[42px] px-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <MessageSquare className="w-3.5 h-3.5" />
          <span>แชท</span>
        </button>
      </div>
    </div>
  );
}
