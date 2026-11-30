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
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h3 id="privacy-modal-title" className="font-bold text-sm sm:text-base">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างนโยบายความเป็นส่วนตัว"
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[68vh] overflow-y-auto thin-scroll text-xs sm:text-sm text-slate-600 leading-relaxed">
          {PRIVACY_POLICY_SECTIONS.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-bold text-slate-900 mb-1">{sec.heading}</h4>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-500">ปรับปรุงล่าสุด: 2026</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-950 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors"
          >
            รับทราบ
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean geometric SVG QR visual placeholder (easily replaced with real LINE OA QR image)
 */
function LineQrGraphic() {
  return (
    <svg viewBox="0 0 120 120" className="w-36 h-36 text-slate-950" fill="currentColor" aria-hidden="true">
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
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="line-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl border border-slate-200 relative space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง LINE OA"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-xl bg-[#06C755]/15 text-[#06C755] flex items-center justify-center mx-auto">
          <MessageSquare className="w-6 h-6" />
        </div>

        <div>
          <h3 id="line-modal-title" className="text-lg font-bold text-slate-950">
            แอด LINE Official Account
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            สแกน QR Code หรือค้นหาไอดี{' '}
            <strong className="font-mono text-slate-950">{BRAND_CONFIG.lineId}</strong>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 inline-flex flex-col items-center gap-2">
          <div className="p-3 bg-white rounded-xl border border-slate-200">
            <LineQrGraphic />
          </div>
          <span className="font-mono text-xs font-semibold text-slate-700">
            LINE ID: {BRAND_CONFIG.lineId}
          </span>
        </div>

        <div className="space-y-2 pt-1">
          <a
            href={BRAND_CONFIG.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>เปิดแอป LINE ทันที</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
