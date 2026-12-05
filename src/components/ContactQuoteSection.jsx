import React, { useState, useEffect } from 'react';
import {
  Send,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  Clock,
  ShieldCheck,
  QrCode,
  X,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  Loader2,
} from 'lucide-react';
import { BUDGET_OPTIONS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { submitQuoteLead } from '../services/leadsService';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { StyledText } from './StyledText';

const QUICK_BRIEF_TEMPLATES = [
  {
    label: 'ระบบสต็อก / POS',
    systemType: 'ระบบจัดการหลังบ้าน / Web Application',
    budget: '35,000 – 50,000 บาท',
    text: 'ต้องการพัฒนาระบบจัดการสต็อกสินค้าและรับออเดอร์ เชื่อมแจ้งเตือนผ่าน LINE OA และสรุปรายงานยอดขาย',
  },
  {
    label: 'ระบบจองคิวเชื่อม LINE',
    systemType: 'ระบบจัดการหลังบ้าน / Web Application',
    budget: '35,000 – 50,000 บาท',
    text: 'ต้องการระบบจองคิวนัดหมายออนไลน์ผ่าน LINE พร้อมแจ้งเตือนลูกค้าอัตโนมัติก่อนถึงเวลานัด',
  },
  {
    label: 'แอปมือถือ / ตู้ Kiosk',
    systemType: 'แอปพลิเคชันมือถือ & ระบบเชื่อมต่อฮาร์ดแวร์',
    budget: '50,000 – 150,000 บาท',
    text: 'ต้องการพัฒนาแอปพลิเคชันมือถือ (iOS/Android) หรือระบบหน้าจอ Kiosk เชื่อมต่ออุปกรณ์หน้างาน',
  },
  {
    label: 'เว็บไซต์บริษัท / ยิงแอด',
    systemType: 'เว็บไซต์ธุรกิจ / Landing Page',
    budget: '15,000 – 35,000 บาท',
    text: 'ต้องการพัฒนาเว็บไซต์ธุรกิจ / Landing Page โหลดไว รองรับมือถือ และพร้อมติดตั้งเครื่องมือวัดผลโฆษณา',
  },
];

export function ContactQuoteSection({ preselectedPackage, onOpenLineModal }) {
  const { brandConfig, servicePackages, pageCopy } = useSiteSettings();
  const copy = pageCopy.contactFooter;
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [systemType, setSystemType] = useState(
    servicePackages[1]?.formValue || servicePackages[0]?.formValue || ''
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [details, setDetails] = useState('');
  const [leadSource, setLeadSource] = useState('contact_form');
  const [honeypot, setHoneypot] = useState('');
  const [highlightBanner, setHighlightBanner] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedPackage) return;
    if (preselectedPackage.formValue) {
      setSystemType(preselectedPackage.formValue);
    }
    if (preselectedPackage.recommendedBudget) {
      setBudget(preselectedPackage.recommendedBudget);
    }
    if (preselectedPackage.prefillNote) {
      setDetails(preselectedPackage.prefillNote);
    }
    if (preselectedPackage.source) {
      setLeadSource(preselectedPackage.source);
    }
    setHighlightBanner(preselectedPackage.bannerLabel || preselectedPackage.formValue);
    const timer = setTimeout(() => setHighlightBanner(null), 5000);
    return () => clearTimeout(timer);
  }, [preselectedPackage]);

  useEffect(() => {
    if (!submittedSummary) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setSubmittedSummary(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [submittedSummary]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = fullName.trim();
    const cleanContact = contactInfo.trim();
    const cleanDetails =
      details.trim() || 'ต้องการปรึกษาและให้ทีมช่วยวางโครงสร้างเบื้องต้น';

    const summaryText = [
      'ขอปรึกษาและประเมินราคาโปรเจกต์ — SahaiTech',
      `ชื่อ-นามสกุล: ${cleanName}`,
      `เบอร์โทร / LINE ID: ${cleanContact}`,
      `ประเภทระบบที่สนใจ: ${systemType}`,
      `งบประมาณโดยประมาณ: ${budget}`,
      `รายละเอียดโปรเจกต์: ${cleanDetails}`,
    ].join('\n');

    setSubmitting(true);
    const result = await submitQuoteLead({
      fullName: cleanName,
      contactInfo: cleanContact,
      systemType,
      budget,
      details: cleanDetails,
      source: leadSource,
      website: honeypot,
    });
    setSubmitting(false);

    setSubmittedSummary({
      fullName: cleanName,
      contactInfo: cleanContact,
      systemType,
      budget,
      details: cleanDetails,
      rawText: summaryText,
      savedToDb: result.savedToDb,
    });
    setCopied(false);

    if (result.savedToDb) {
      setFullName('');
      setContactInfo('');
      setDetails('');
      setLeadSource('contact_form');
    }
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(submittedSummary.rawText);
      } else {
        const area = document.createElement('textarea');
        area.value = submittedSummary.rawText;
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

  const lineShareUrl = submittedSummary
    ? `https://line.me/R/oaMessage/${brandConfig.lineId}/?${encodeURIComponent(submittedSummary.rawText)}`
    : brandConfig.lineUrl;

  const emailShareUrl = submittedSummary
    ? `mailto:${brandConfig.email}?subject=${encodeURIComponent(
        `ขอใบเสนอราคาโปรเจกต์ — ${submittedSummary.fullName}`
      )}&body=${encodeURIComponent(submittedSummary.rawText)}`
    : `mailto:${brandConfig.email}`;

  const handleApplyQuickBrief = (tpl) => {
    setSystemType(tpl.systemType);
    setBudget(tpl.budget);
    setDetails(tpl.text);
    setLeadSource('quick_brief');
  };

  // Dark obsidian input field (text-base on mobile prevents iOS Safari auto-zoom)
  const inputClass =
    'w-full rounded-lg border border-white/[0.15] bg-[#252525] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#878787] focus:border-white/50 focus:bg-[#2A2A2A] focus:outline-none transition-colors';

  return (
    <section
      id="contact"
      className="py-16 sm:py-22 lg:py-26 bg-[#161616] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Header */}
        <div className="lg:hidden mb-7">
          <h2 className="font-hero-thai text-[28px] sm:text-3xl tracking-[-0.02em] leading-[1.2] text-white">
            <span className="font-normal text-white/90">
              <StyledText text={copy.headingLead} styleKey="contactFooter.headingLead" />
            </span>{' '}
            <strong className="font-bold text-white">
              <StyledText text={copy.headingHighlight} styleKey="contactFooter.headingHighlight" />
            </strong>
          </h2>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 5-Col Monochrome Info + Direct LINE Card */}
          <div className="order-2 lg:order-1 lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="hidden lg:block">
              <h2 className="font-hero-thai text-3xl lg:text-[40px] tracking-[-0.02em] leading-[1.18] text-white">
                <span className="font-normal text-white/90">
                  <StyledText text={copy.headingLead} styleKey="contactFooter.headingLead" />
                </span>{' '}
                <strong className="font-bold text-white">
                  <StyledText text={copy.headingHighlight} styleKey="contactFooter.headingHighlight" />
                </strong>
              </h2>
            </div>

            {/* 2 Monochrome Guarantee Rows */}
            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#222222] border border-white/[0.14] text-white flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{brandConfig.responseSla}</p>
                  <p className="text-xs text-[#A3A3A3] mt-0.5">
                    เวลาทำการ {brandConfig.workingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#222222] border border-white/[0.14] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    <StyledText text={copy.ndaTitle} styleKey="contactFooter.ndaTitle" />
                  </p>
                  <p className="text-xs text-[#A3A3A3] mt-0.5">
                    <StyledText text={copy.ndaSubtitle} styleKey="contactFooter.ndaSubtitle" />
                  </p>
                </div>
              </div>
            </div>

            {/* Dark Monochrome LINE Official Card */}
            <div className="rounded-xl bg-[#1D1D1D] border border-white/[0.12] p-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#262626] border border-white/[0.12] text-white flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-white leading-snug">
                    <StyledText text={copy.lineCardTitle} styleKey="contactFooter.lineCardTitle" />
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-0.5">
                    LINE Official: <strong className="font-mono text-white">{brandConfig.lineId}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={brandConfig.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:h-11 px-3.5 rounded-lg bg-white hover:bg-[#E5E5E5] text-[#161616] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
                >
                  <span>
                    <StyledText text={copy.lineCardCta} styleKey="contactFooter.lineCardCta" />
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={onOpenLineModal}
                  className="min-h-[44px] sm:h-11 px-3.5 rounded-lg bg-transparent hover:bg-white/[0.08] border border-white/25 hover:border-white/50 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
                >
                  {brandConfig.lineQrImage ? (
                    <>
                      <QrCode className="w-3.5 h-3.5 shrink-0" />
                      <span>ดู QR Code</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span>คัดลอก LINE ID</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Phone Consultation Strip */}
            <div className="rounded-xl bg-[#1D1D1D] border border-white/[0.12] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#262626] border border-white/[0.12] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    <StyledText text={copy.phoneCardTitle} styleKey="contactFooter.phoneCardTitle" />
                  </p>
                  <p className="font-mono text-xs text-[#B9B9B9] mt-0.5">
                    <a
                      href={`tel:${brandConfig.mobile.replace(/[^0-9+]/g, '')}`}
                      className="text-white hover:underline"
                    >
                      {brandConfig.mobile}
                    </a>
                  </p>
                </div>
              </div>

              <a
                href={`tel:${brandConfig.mobile.replace(/[^0-9+]/g, '')}`}
                className="min-h-[40px] px-4 rounded-lg bg-transparent hover:bg-white border border-white/25 hover:border-white text-white hover:text-[#161616] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 focus-ring"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>
                  <StyledText text={copy.phoneCardCta} styleKey="contactFooter.phoneCardCta" />
                </span>
              </a>
            </div>
          </div>

          {/* Right 7-Col Dark Monochrome Quote Form Card */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-2xl bg-[#1D1D1D] text-white border border-white/[0.12] p-5 sm:p-7 lg:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              {highlightBanner && (
                <div className="mb-5 px-4 py-3 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs sm:text-sm text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    เลือกประเภทระบบอัตโนมัติแล้ว: <strong className="text-white">{highlightBanner}</strong>
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Invisible anti-bot honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-semibold text-white/90 mb-1.5">
                      ชื่อ-นามสกุล / ชื่อบริษัท <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="เช่น คุณธนพล / บจก. สหพัฒน์"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-contact" className="block text-xs font-semibold text-white/90 mb-1.5">
                      เบอร์โทร หรือ LINE ID <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="เช่น 089-xxx-xxxx หรือ @lineid"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-system" className="block text-xs font-semibold text-white/90 mb-1.5">
                      ประเภทระบบที่สนใจ <span className="text-rose-400">*</span>
                    </label>
                    <select
                      id="quote-system"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className={inputClass}
                    >
                      {servicePackages.map((pkg) => (
                        <option key={pkg.id} value={pkg.formValue} className="bg-[#1D1D1D] text-white">
                          {pkg.name} (เริ่มต้น {pkg.startingPrice} บ.)
                        </option>
                      ))}
                      <option value="ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง" className="bg-[#1D1D1D] text-white">
                        ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-budget" className="block text-xs font-semibold text-white/90 mb-1.5">
                      งบประมาณโดยประมาณ
                    </label>
                    <select
                      id="quote-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={inputClass}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#1D1D1D] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label htmlFor="quote-details" className="block text-xs font-semibold text-white/90">
                      รายละเอียดโปรเจกต์
                    </label>
                    <span className="text-[11px] text-[#878787]">เลือกโจทย์ด่วนได้ทันที</span>
                  </div>

                  {/* Mobile-Friendly Quick-Fill Project Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {QUICK_BRIEF_TEMPLATES.map((tpl) => {
                      const active = details === tpl.text;
                      return (
                        <button
                          key={tpl.label}
                          type="button"
                          onClick={() => handleApplyQuickBrief(tpl)}
                          className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium border transition-colors ${
                            active
                              ? 'bg-white border-white text-[#161616]'
                              : 'bg-[#252525] border-white/[0.12] text-[#D4D4D4] hover:border-white/40 hover:text-white'
                          }`}
                        >
                          + {tpl.label}
                        </button>
                      );
                    })}
                  </div>

                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="เช่น ต้องการระบบสต็อก 3 สาขา เชื่อมแจ้งเตือน LINE และออกใบกำกับภาษีได้..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[50px] sm:h-[52px] px-6 rounded-lg bg-white hover:bg-[#E5E5E5] disabled:bg-white/60 text-[#161616] font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 transition-colors focus-ring"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>กำลังส่งข้อมูลให้ทีมวิศวกร...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>
                        <StyledText
                          text={copy.submitButtonText}
                          styleKey="contactFooter.submitButtonText"
                        />
                      </span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-[#878787] text-center flex items-center justify-center gap-1.5 leading-relaxed">
                  <Lock className="w-3 h-3 shrink-0" />
                  <span>
                    <StyledText text={copy.formFootnote} styleKey="contactFooter.formFootnote" />
                  </span>
                </p>
              </form>
            </div>
          </div>
          </div>
        </Reveal>
      </div>

      {/* Submission Summary Modal */}
      {submittedSummary && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-summary-title"
          onClick={() => setSubmittedSummary(null)}
        >
          <div
            className="bg-white text-[#161616] rounded-t-xl sm:rounded-xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EBEBEB] max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#161616] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h3 id="quote-summary-title" className="font-semibold text-sm">
                  {submittedSummary.savedToDb
                    ? 'ส่งข้อมูลขอใบเสนอราคาเรียบร้อยแล้ว'
                    : 'สรุปข้อมูลขอใบเสนอราคาเรียบร้อยแล้ว'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                aria-label="ปิดหน้าต่างสรุป"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-[#B9B9B9] hover:text-white hover:bg-white/[0.1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4 overflow-y-auto thin-scroll">
              {submittedSummary.savedToDb ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  <strong>ทีมวิศวกร SahaiTech ได้รับข้อมูลของคุณแล้ว!</strong> เราจะตรวจสอบรายละเอียดและติดต่อกลับภายใน 24 ชม. หรือหากต้องการส่งไฟล์บรีฟเพิ่มเติม สามารถกดทัก{' '}
                  <strong>LINE OA ({brandConfig.lineId})</strong> ด้านล่างได้ทันทีค่ะ
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                  คุณสามารถกด <strong className="text-[#161616]">คัดลอกข้อความ</strong> ด้านล่าง หรือกดปุ่ม{' '}
                  <strong className="text-[#161616]">เปิดลิงก์ LINE OA ({brandConfig.lineId})</strong>{' '}
                  เพื่อส่งข้อความสรุปให้ทีมวิศวกรประเมินราคาต่อได้ทันที
                </p>
              )}

              <pre className="rounded-md bg-[#F5F5F5] border border-[#EBEBEB] p-4 text-xs sm:text-[13px] text-[#161616] whitespace-pre-wrap font-sans leading-relaxed">
                {submittedSummary.rawText}
              </pre>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="min-h-[44px] sm:h-11 px-4 rounded-md bg-[#161616] hover:bg-[#333333] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>คัดลอกข้อความแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>คัดลอกข้อความ</span>
                    </>
                  )}
                </button>

                <a
                  href={lineShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:h-11 px-4 rounded-md bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>เปิดลิงก์ LINE OA ทันที</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <a
                href={emailShareUrl}
                className="w-full min-h-[42px] px-4 rounded-md bg-[#F5F5F5] hover:bg-[#EBEBEB] border border-[#E2E2E2] text-[#161616] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#505050]" />
                <span>หรือส่งข้อมูลทางอีเมล ({brandConfig.email})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
