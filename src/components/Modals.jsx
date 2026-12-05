import React, { useState, useEffect } from 'react';
import {
  X,
  Shield,
  ExternalLink,
  MessageSquare,
  Copy,
  Check,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { PRIVACY_POLICY_SECTIONS } from '../data/portfolioData';
import { useSiteSettings } from '../context/SiteSettingsContext';

export function PrivacyPolicyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#161616] rounded-t-xl sm:rounded-xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#EBEBEB] max-h-[88dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 bg-[#161616] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <h3 id="privacy-modal-title" className="font-semibold text-sm sm:text-[15px]">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างนโยบายความเป็นส่วนตัว"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/[0.1]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 flex-1 overflow-y-auto thin-scroll text-xs sm:text-sm text-slate-600 leading-relaxed">
          {PRIVACY_POLICY_SECTIONS.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-semibold text-slate-950 mb-1">{sec.heading}</h4>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="px-5 sm:px-6 pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] font-mono text-slate-500">UPDATED · 2026</span>
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-5 rounded-xl bg-slate-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
          >
            รับทราบ
          </button>
        </div>
      </div>
    </div>
  );
}

export function LineContactModal({ isOpen, onClose }) {
  const { brandConfig } = useSiteSettings();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleCopyLineId = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(brandConfig.lineId);
      } else {
        const area = document.createElement('textarea');
        area.value = brandConfig.lineId;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  const hasQrImage = Boolean(brandConfig.lineQrImage && brandConfig.lineQrImage.trim());

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="line-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#161616] rounded-t-xl sm:rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-[#EBEBEB] max-h-[90dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Consistent Executive Dark Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#161616] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#06C755]/20 border border-[#06C755]/40 text-[#06C755] flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 id="line-modal-title" className="font-semibold text-sm text-white truncate">
                ติดต่อผ่าน LINE Official Account
              </h3>
              <p className="text-[11px] text-slate-400 truncate">
                ส่งเอกสารบรีฟและปรึกษาทีมวิศวกรโดยตรง
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง LINE Official Account"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/[0.1] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-5 overflow-y-auto thin-scroll">
          {hasQrImage ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col items-center gap-3 text-center">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
                <img
                  src={brandConfig.lineQrImage}
                  alt={`QR Code LINE Official Account ${brandConfig.lineId}`}
                  className="w-44 h-44 object-contain"
                />
              </div>
              <p className="text-xs text-slate-600">
                สแกน QR Code ด้วยแอป LINE หรือค้นหาไอดี{' '}
                <strong className="font-mono text-slate-950">{brandConfig.lineId}</strong>
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
                LINE Official Account
              </span>

              <div>
                <p className="font-mono text-2xl sm:text-[26px] font-bold text-slate-950 tracking-tight select-all">
                  {brandConfig.lineId}
                </p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  คัดลอกไอดีเพื่อเพิ่มเพื่อนในแอป LINE หรือกดปุ่มด้านล่างเพื่อเปิดห้องสนทนากับทีมงานได้ทันที
                </p>
              </div>
            </div>
          )}

          {/* Service Info */}
          <div className="grid grid-cols-1 gap-2.5 text-xs text-slate-600">
            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
              <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900">{brandConfig.responseSla}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  เวลาทำการ {brandConfig.workingHours}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900">รองรับการส่งไฟล์เอกสาร TOR / Excel / UI ตัวอย่าง</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  ข้อมูลธุรกิจทุกโครงการถูกรักษาเป็นความลับตามมาตรฐาน NDA
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <a
              href={brandConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] sm:h-11 px-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-ring"
            >
              <span>เปิดแชทผ่าน LINE Official ทันที</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyLineId}
              className="w-full min-h-[44px] sm:h-10 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-ring"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>คัดลอก LINE ID แล้ว ({brandConfig.lineId})</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>คัดลอก LINE ID ({brandConfig.lineId})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[40px] sm:h-9 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
