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
} from 'lucide-react';
import { BRAND_CONFIG, SERVICE_PACKAGES, BUDGET_OPTIONS } from '../data/portfolioData';

export function ContactQuoteSection({ preselectedPackage, onOpenLineModal }) {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [systemType, setSystemType] = useState(SERVICE_PACKAGES[1].formValue);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [details, setDetails] = useState('');
  const [highlightBanner, setHighlightBanner] = useState(null);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const summaryText = [
      'ขอปรึกษาและประเมินราคาโปรเจกต์ — SahaiTech',
      `ชื่อ-นามสกุล: ${fullName.trim()}`,
      `เบอร์โทร / LINE ID: ${contactInfo.trim()}`,
      `ประเภทระบบที่สนใจ: ${systemType}`,
      `งบประมาณโดยประมาณ: ${budget}`,
      `รายละเอียดโปรเจกต์: ${details.trim() || 'ต้องการปรึกษาและให้ทีมช่วยวางโครงสร้างเบื้องต้น'}`,
    ].join('\n');

    setSubmittedSummary({
      fullName: fullName.trim(),
      contactInfo: contactInfo.trim(),
      systemType,
      budget,
      details: details.trim() || 'ต้องการปรึกษาและให้ทีมช่วยวางโครงสร้างเบื้องต้น',
      rawText: summaryText,
    });
    setCopied(false);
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
    ? `https://line.me/R/oaMessage/${BRAND_CONFIG.lineId}/?${encodeURIComponent(submittedSummary.rawText)}`
    : BRAND_CONFIG.lineUrl;

  // text-base on mobile prevents iOS Safari auto-zoom on focus
  const inputClass =
    'w-full rounded-md border border-[#D4D4D4] bg-white px-4 py-3 text-base sm:text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none transition-all';

  return (
    <section
      id="contact"
      className="py-16 sm:py-22 lg:py-28 bg-[#161616] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Header (appears immediately above Form) */}
        <div className="lg:hidden mb-7">
          <p className="font-mono text-xs font-medium text-blue-400 tracking-[0.04em] mb-2.5">
            06 / START A PROJECT
          </p>
          <h2 className="text-[26px] sm:text-3xl tracking-[-0.025em] leading-[1.2] text-white">
            <span className="font-normal text-white/80">ปรึกษาโปรเจกต์และ</span>{' '}
            <strong className="font-bold text-white">ขอใบเสนอราคาฟรี</strong>
          </h2>
          <p className="text-[#B9B9B9] text-sm leading-[1.7] mt-2.5">
            เล่าขั้นตอนการทำงานเดิมหรือปัญหาที่ต้องการแก้ ทีมวิศวกรจะช่วยวิเคราะห์ขอบเขตและประเมินราคาเบื้องต้นให้ฟรีภายใน 24 ชม.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Sticky Dark CTA Column (Netguru Closing Conversion Band) */}
          <div className="order-2 lg:order-1 lg:col-span-5 lg:sticky lg:top-24 space-y-7">
            <div className="hidden lg:block">
              <p className="font-mono text-xs font-medium text-blue-400 tracking-[0.04em] mb-3">
                06 / START A PROJECT
              </p>
              <h2 className="text-3xl lg:text-[40px] tracking-[-0.025em] leading-[1.18] text-white">
                <span className="font-normal text-white/80">ปรึกษาโปรเจกต์และ</span>{' '}
                <strong className="font-bold text-white">ขอใบเสนอราคาฟรี</strong>
              </h2>
              <p className="text-[#B9B9B9] text-[15px] leading-[1.72] mt-4">
                เล่าขั้นตอนการทำงานเดิมหรือปัญหาที่ต้องการแก้ให้เราฟัง ทีมวิศวกรจะช่วยวิเคราะห์ขอบเขตระบบ แนะนำเทคโนโลยีที่คุ้มค่า และประเมินงบประมาณเบื้องต้นให้ฟรีโดยไม่มีข้อผูกมัด
              </p>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3.5 text-sm">
                <div className="w-9 h-9 rounded-md bg-white/[0.06] border border-white/[0.12] text-blue-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-white">{BRAND_CONFIG.responseSla}</p>
                  <p className="text-xs text-[#B9B9B9] mt-0.5">
                    เวลาทำการ {BRAND_CONFIG.workingHours}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 text-sm">
                <div className="w-9 h-9 rounded-md bg-white/[0.06] border border-white/[0.12] text-emerald-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-white">รักษาความลับข้อมูลธุรกิจ 100% (NDA Ready)</p>
                  <p className="text-xs text-[#B9B9B9] mt-0.5">
                    เอกสารและไอเดียของคุณจะไม่ถูกเปิดเผยต่อบุคคลภายนอก
                  </p>
                </div>
              </div>
            </div>

            {/* Direct LINE OA Card */}
            <div className="rounded-xl bg-[#222222] border border-white/[0.1] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#06C755]/20 border border-[#06C755]/30 text-[#06C755] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white">
                    ต้องการส่งเอกสารบรีฟหรือปรึกษาด่วนทาง LINE?
                  </h3>
                  <p className="text-xs text-[#B9B9B9]">
                    LINE Official: <strong className="font-mono text-white">{BRAND_CONFIG.lineId}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:h-10 px-3.5 rounded-md bg-[#06C755] hover:bg-[#05b34c] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>เปิดแชท LINE OA</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenLineModal}
                  className="min-h-[44px] sm:h-10 px-3.5 rounded-md bg-transparent hover:bg-white border border-white/30 hover:border-white text-white hover:text-[#161616] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  {BRAND_CONFIG.lineQrImage ? (
                    <>
                      <QrCode className="w-3.5 h-3.5" />
                      <span>ดู QR Code</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>คัดลอก LINE ID</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right 7-Col High-Contrast Pure White Quote Form Card (FIRST on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-xl bg-white text-[#161616] border border-white/10 p-6 sm:p-8 lg:p-9 shadow-[0_28px_72px_rgba(0,0,0,0.4)]">
              {highlightBanner && (
                <div className="mb-5 px-4 py-3 rounded-md bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    เลือกประเภทระบบอัตโนมัติแล้ว: <strong>{highlightBanner}</strong>
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5">
                      ชื่อ-นามสกุล / ชื่อบริษัท <span className="text-rose-600">*</span>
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
                    <label htmlFor="quote-contact" className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5">
                      เบอร์โทร หรือ LINE ID <span className="text-rose-600">*</span>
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
                    <label htmlFor="quote-system" className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5">
                      ประเภทระบบที่สนใจ <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="quote-system"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className={inputClass}
                    >
                      {SERVICE_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.formValue}>
                          {pkg.name} (เริ่มต้น {pkg.startingPrice} บ.)
                        </option>
                      ))}
                      <option value="ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง">
                        ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-budget" className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5">
                      งบประมาณโดยประมาณ
                    </label>
                    <select
                      id="quote-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={inputClass}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-details" className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5">
                    รายละเอียดโปรเจกต์
                  </label>
                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="เล่าสั้นๆ เช่น ต้องการระบบจัดการสต็อกสำหรับ 3 สาขา เชื่อมแจ้งเตือนออเดอร์เข้ากลุ่ม LINE และออกใบกำกับภาษีได้..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] sm:h-[52px] px-6 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 transition-colors focus-ring"
                >
                  <span>ส่งข้อมูลเพื่อขอใบเสนอราคาฟรี</span>
                  <Send className="w-4 h-4" />
                </button>

                <p className="text-[11px] sm:text-xs text-[#878787] text-center">
                  การส่งแบบฟอร์มนี้เป็นการขอประเมินราคาเบื้องต้น ไม่มีค่าใช้จ่ายใดๆ และข้อมูลของคุณถูกคุ้มครองตามนโยบายความเป็นส่วนตัว
                </p>
              </form>
            </div>
          </div>
        </div>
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
                  สรุปข้อมูลขอใบเสนอราคาเรียบร้อยแล้ว
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                aria-label="ปิดหน้าต่างสรุป"
                className="p-1.5 rounded-md text-[#B9B9B9] hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 overflow-y-auto thin-scroll">
              <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                คุณสามารถกด <strong className="text-[#161616]">คัดลอกข้อความ</strong> ด้านล่าง หรือกดปุ่ม{' '}
                <strong className="text-[#161616]">เปิดลิงก์ LINE OA ({BRAND_CONFIG.lineId})</strong>{' '}
                เพื่อส่งข้อความสรุปให้ทีมวิศวกรประเมินราคาต่อได้ทันที
              </p>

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
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
