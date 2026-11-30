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

  // Sync when user clicks "เลือกแพ็กเกจนี้" or "ขอประเมินราคาระบบนี้ฟรี"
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

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Consultation Context & LINE OA Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Free Consultation &amp; Quotation
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-950 tracking-tight leading-[1.25] mt-2">
                ปรึกษาโปรเจกต์และขอใบเสนอราคาฟรี
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
                เล่าขั้นตอนการทำงานเดิมหรือปัญหาที่ต้องการแก้ให้เราฟัง ทีมวิศวกรจะช่วยวิเคราะห์ขอบเขตระบบ แนะนำเทคโนโลยีที่คุ้มค่า และประเมินงบประมาณเบื้องต้นให้ฟรีโดยไม่มีข้อผูกมัด
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-slate-900">{BRAND_CONFIG.responseSla}</p>
                  <p className="text-xs text-slate-500">เวลาทำการ {BRAND_CONFIG.workingHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-slate-900">รักษาความลับข้อมูลธุรกิจ 100% (NDA Ready)</p>
                  <p className="text-xs text-slate-500">เอกสารและไอเดียของคุณจะไม่ถูกเปิดเผยต่อบุคคลภายนอก</p>
                </div>
              </div>
            </div>

            {/* Direct LINE OA Card */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#06C755]/15 text-[#06C755] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-950">
                    ต้องการส่งรูปตัวอย่างหรือคุยด่วนทาง LINE?
                  </h3>
                  <p className="text-xs text-slate-600">
                    LINE Official: <strong className="font-mono text-slate-900">{BRAND_CONFIG.lineId}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>เปิดแชท LINE OA</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenLineModal}
                  className="py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <QrCode className="w-4 h-4" />
                  <span>ดู QR Code</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
              {highlightBanner && (
                <div className="mb-5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    เลือกประเภทระบบอัตโนมัติแล้ว: <strong>{highlightBanner}</strong>
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                      ชื่อ-นามสกุล / ชื่อบริษัท <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="เช่น คุณธนพล / บจก. สหพัฒน์"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-contact" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                      เบอร์โทร หรือ LINE ID <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="เช่น 089-xxx-xxxx หรือ @lineid"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-system" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                      ประเภทระบบที่สนใจ <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="quote-system"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none"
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
                    <label htmlFor="quote-budget" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                      งบประมาณโดยประมาณ
                    </label>
                    <select
                      id="quote-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none"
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
                  <label htmlFor="quote-details" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                    รายละเอียดโปรเจกต์
                  </label>
                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="เล่าสั้นๆ เช่น ต้องการระบบจัดการสต็อกสำหรับ 3 สาขา เชื่อมแจ้งเตือนออเดอร์เข้ากลุ่ม LINE และออกใบกำกับภาษีได้..."
                    className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors focus-ring"
                >
                  <span>ส่งข้อมูลเพื่อขอใบเสนอราคาฟรี</span>
                  <Send className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-slate-500 text-center">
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
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-summary-title"
          onClick={() => setSubmittedSummary(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-950 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 id="quote-summary-title" className="font-bold text-sm sm:text-base">
                  สร้างสรุปข้อมูลขอใบเสนอราคาเรียบร้อยแล้ว
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                aria-label="ปิดหน้าต่างสรุป"
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                คุณสามารถกด <strong className="text-slate-900">คัดลอกข้อความสรุป</strong> ด้านล่างแล้วส่งเข้า{' '}
                <strong className="text-slate-900">LINE OA {BRAND_CONFIG.lineId}</strong> เพื่อรับการประเมินราคาและพูดคุยกับทีมวิศวกรได้ทันที
              </p>

              <pre className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-[13px] text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {submittedSummary.rawText}
              </pre>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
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
                  className="py-3 px-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>เปิดลิงก์ LINE OA ทันที</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
