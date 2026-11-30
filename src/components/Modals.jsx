import React, { useEffect } from 'react';
import { X, Shield, ExternalLink, MessageSquare } from 'lucide-react';
import { BRAND_CONFIG, PRIVACY_POLICY_SECTIONS } from '../data/portfolioData';

export function PrivacyPolicyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#0E1013] text-[#F7F8F8] rounded-t-2xl sm:rounded-xl max-w-xl w-full overflow-hidden shadow-2xl border-t sm:border border-white/[0.12] max-h-[88dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 bg-[#0B0C0E] border-b border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#9DA3AE]" />
            <h3 id="privacy-modal-title" className="font-semibold text-sm sm:text-[15px]">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างนโยบายความเป็นส่วนตัว"
            className="p-1.5 rounded-md text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto thin-scroll text-xs sm:text-[13px] text-[#9DA3AE] leading-relaxed">
          {PRIVACY_POLICY_SECTIONS.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-semibold text-[#F7F8F8] mb-1">{sec.heading}</h4>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="px-5 sm:px-6 py-3.5 bg-[#0B0C0E] border-t border-white/[0.08] flex items-center justify-between shrink-0">
          <span className="text-[11px] font-mono text-[#8C929C]">UPDATED · 2026</span>
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-4 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] text-xs font-semibold transition-colors"
          >
            รับทราบ
          </button>
        </div>
      </div>
    </div>
  );
}

function LineQrGraphic() {
  return (
    <svg viewBox="0 0 120 120" className="w-36 h-36 text-[#08090A]" fill="currentColor" aria-hidden="true">
      <rect x="6" y="6" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="16" y="16" width="12" height="12" rx="2" />
      <rect x="82" y="6" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="92" y="16" width="12" height="12" rx="2" />
      <rect x="6" y="82" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
      <rect x="16" y="92" width="12" height="12" rx="2" />
      <rect x="48" y="8" width="8" height="8" rx="1" />
      <rect x="62" y="8" width="8" height="16" rx="1" />
      <rect x="48" y="24" width="10" height="10" rx="1" />
      <rect x="8" y="48" width="16" height="8" rx="1" />
      <rect x="30" y="48" width="8" height="18" rx="1" />
      <rect x="48" y="48" width="24" height="24" rx="4" fill="#06C755" />
      <rect x="80" y="48" width="12" height="8" rx="1" />
      <rect x="100" y="48" width="14" height="14" rx="1" />
      <rect x="8" y="64" width="12" height="10" rx="1" />
      <rect x="80" y="64" width="10" height="12" rx="1" />
      <rect x="98" y="68" width="16" height="8" rx="1" />
      <rect x="48" y="82" width="10" height="16" rx="1" />
      <rect x="64" y="82" width="12" height="10" rx="1" />
      <rect x="84" y="84" width="14" height="14" rx="1" />
      <rect x="104" y="84" width="10" height="30" rx="1" />
      <rect x="48" y="104" width="28" height="10" rx="1" />
      <rect x="84" y="104" width="14" height="10" rx="1" />
    </svg>
  );
}

export function LineContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="line-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#0E1013] text-[#F7F8F8] rounded-t-2xl sm:rounded-xl max-w-sm w-full p-6 text-center shadow-2xl border-t sm:border border-white/[0.12] relative space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง LINE OA"
          className="absolute top-4 right-4 p-1.5 rounded-md text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-11 h-11 rounded-xl bg-[#06C755]/15 border border-[#06C755]/30 text-[#06C755] flex items-center justify-center mx-auto">
          <MessageSquare className="w-5 h-5" />
        </div>

        <div>
          <h3 id="line-modal-title" className="text-base font-semibold text-[#F7F8F8]">
            แอด LINE Official Account
          </h3>
          <p className="text-xs text-[#9DA3AE] mt-1">
            สแกน QR Code หรือค้นหาไอดี{' '}
            <strong className="font-mono text-[#F7F8F8]">{BRAND_CONFIG.lineId}</strong>
          </p>
        </div>

        {/* High-contrast white QR background for reliable camera scanning */}
        <div className="p-3.5 rounded-xl bg-[#08090A] border border-white/[0.08] inline-flex flex-col items-center gap-2">
          <div className="p-3 bg-white rounded-lg">
            <LineQrGraphic />
          </div>
          <span className="font-mono text-xs font-medium text-[#D0D6E0]">
            LINE ID: {BRAND_CONFIG.lineId}
          </span>
        </div>

        <div className="space-y-2 pt-1">
          <a
            href={BRAND_CONFIG.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-10 px-4 rounded-lg bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>เปิดแอป LINE ทันที</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full h-9 px-4 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-[#D0D6E0] text-xs font-medium transition-colors"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
