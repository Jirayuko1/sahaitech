import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Save,
  Upload,
  Image as ImageIcon,
  Film,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Globe,
  Eye,
  EyeOff,
} from 'lucide-react';
import { SERVICE_PACKAGES, BUDGET_OPTIONS } from '../data/portfolioData';
import {
  slugifyProjectId,
  uploadPortfolioMedia,
} from '../services/portfolioService';

const DEMO_CATEGORY_OPTIONS = [
  { value: 'web', label: 'เว็บไซต์ & แอปธุรกิจทั่วไป (Custom)' },
  { value: 'stock', label: 'ค้าส่ง & คลังสินค้า (พร้อม Demo สต็อก)' },
  { value: 'kiosk', label: 'ร้านอาหาร & ฮาร์ดแวร์ (พร้อม Demo Kiosk)' },
  { value: 'clinic', label: 'คลินิก & จองคิว (พร้อม Demo จองคิว)' },
  { value: 'classroom', label: 'ฝึกอบรม & EdTech (พร้อม Demo ห้องเรียน)' },
];

function buildInitialState(initialProject, nextIndex) {
  if (initialProject) {
    return {
      id: initialProject.id || '',
      code: initialProject.code || `CASE 0${nextIndex}`,
      sortOrder:
        typeof initialProject.sortOrder === 'number'
          ? initialProject.sortOrder
          : nextIndex,
      isPublished: initialProject.isPublished !== false,
      clientLabel: initialProject.clientLabel || '',
      shortBadge: initialProject.shortBadge || '',
      category: initialProject.category || '',
      title: initialProject.title || '',
      shortSummary: initialProject.shortSummary || '',
      deliveryTime: initialProject.deliveryTime || '',
      readTime: initialProject.readTime || 'อ่าน 3 นาที',
      scopeLine: initialProject.scopeLine || '',
      techTagsInput: Array.isArray(initialProject.techTags)
        ? initialProject.techTags.join(', ')
        : '',
      painPoint: initialProject.painPoint || '',
      solution: initialProject.solution || '',
      result: initialProject.result || '',
      metrics:
        Array.isArray(initialProject.metrics) && initialProject.metrics.length > 0
          ? initialProject.metrics
          : [
              { value: '', label: '' },
              { value: '', label: '' },
            ],
      clientOverviewText: Array.isArray(initialProject.clientOverview)
        ? initialProject.clientOverview.join('\n\n')
        : '',
      challengeHeadline: initialProject.challengeHeadline || '',
      challengeIntro: initialProject.challengeIntro || '',
      challenges: Array.isArray(initialProject.challenges)
        ? initialProject.challenges
        : [],
      whatWeDidHeadline: initialProject.whatWeDidHeadline || '',
      whatWeDidIntro: initialProject.whatWeDidIntro || '',
      workAreas: Array.isArray(initialProject.workAreas)
        ? initialProject.workAreas
        : [],
      impactQuote: initialProject.impactQuote || '',
      impactSubtext: initialProject.impactSubtext || '',
      image: initialProject.image || '',
      imageAlt: initialProject.imageAlt || '',
      previewVideo: initialProject.previewVideo || '',
      liveUrl: initialProject.liveUrl || '',
      recommendedPackage:
        initialProject.recommendedPackage || SERVICE_PACKAGES[1].formValue,
      recommendedBudget:
        initialProject.recommendedBudget || BUDGET_OPTIONS[1],
      demoType: initialProject.demoType || 'web',
    };
  }

  const padded = String(nextIndex).padStart(2, '0');
  return {
    id: '',
    code: `CASE ${padded}`,
    sortOrder: nextIndex,
    isPublished: true,
    clientLabel: 'CUSTOM SOFTWARE',
    shortBadge: 'WEB APPLICATION',
    category: 'เว็บไซต์ & ระบบธุรกิจ (Web / App)',
    title: '',
    shortSummary: '',
    deliveryTime: 'พัฒนา 4 สัปดาห์',
    readTime: 'อ่าน 3 นาที',
    scopeLine: 'WEB APPLICATION · SUPABASE · 4 สัปดาห์',
    techTagsInput: 'React, Tailwind CSS, Supabase',
    painPoint: '',
    solution: '',
    result: '',
    metrics: [
      { value: '', label: '' },
      { value: '', label: '' },
    ],
    clientOverviewText: '',
    challengeHeadline: 'โจทย์และปัญหาเดิมที่ธุรกิจต้องการแก้ไข',
    challengeIntro: '',
    challenges: [
      { code: 'CHALLENGE 01', title: '', description: '' },
    ],
    whatWeDidHeadline: 'โซลูชันและระบบที่ SahaiTech ออกแบบและพัฒนา',
    whatWeDidIntro: '',
    workAreas: [
      { areaCode: 'AREA 01 · ARCHITECTURE', tag: 'DEVELOPMENT', title: '', description: '' },
    ],
    impactQuote: '',
    impactSubtext: '',
    image: '',
    imageAlt: '',
    previewVideo: '',
    liveUrl: '',
    recommendedPackage: SERVICE_PACKAGES[1].formValue,
    recommendedBudget: BUDGET_OPTIONS[1],
    demoType: 'web',
  };
}

export function AdminProjectForm({
  initialProject = null,
  nextIndex = 1,
  onSave,
  onCancel,
}) {
  const isEditing = Boolean(initialProject);
  const [form, setForm] = useState(() => buildInitialState(initialProject, nextIndex));
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleTitleChange = (val) => {
    setForm((prev) => {
      const next = { ...prev, title: val };
      if (!slugTouched) {
        const englishSlug = val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
        if (englishSlug) next.id = englishSlug;
      }
      return next;
    });
  };

  const handleUploadFile = async (file, kind) => {
    if (!file) return;
    setErrorMsg('');
    setUploadNotice('');

    if (kind === 'image') setUploadingImage(true);
    else setUploadingVideo(true);

    try {
      const publicUrl = await uploadPortfolioMedia(file, kind);
      if (kind === 'image') {
        updateField('image', publicUrl);
        if (!form.imageAlt && form.title) updateField('imageAlt', form.title);
        setUploadNotice('อัปโหลดรูปหน้าปกขึ้น Supabase Storage เรียบร้อยแล้ว');
      } else {
        updateField('previewVideo', publicUrl);
        setUploadNotice('อัปโหลดวิดีโอพรีวิวขึ้น Supabase Storage เรียบร้อยแล้ว');
      }
    } catch (err) {
      setErrorMsg(`อัปโหลดไฟล์ไม่สำเร็จ: ${err.message}`);
    } finally {
      if (kind === 'image') setUploadingImage(false);
      else setUploadingVideo(false);
    }
  };

  const updateMetric = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.metrics];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, metrics: next };
    });
  };

  const addMetric = () => {
    setForm((prev) => ({
      ...prev,
      metrics: [...prev.metrics, { value: '', label: '' }],
    }));
  };

  const removeMetric = (index) => {
    setForm((prev) => ({
      ...prev,
      metrics: prev.metrics.filter((_, i) => i !== index),
    }));
  };

  const updateChallenge = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.challenges];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, challenges: next };
    });
  };

  const addChallenge = () => {
    setForm((prev) => ({
      ...prev,
      challenges: [
        ...prev.challenges,
        {
          code: `CHALLENGE 0${prev.challenges.length + 1}`,
          title: '',
          description: '',
        },
      ],
    }));
  };

  const removeChallenge = (index) => {
    setForm((prev) => ({
      ...prev,
      challenges: prev.challenges.filter((_, i) => i !== index),
    }));
  };

  const updateWorkArea = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.workAreas];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, workAreas: next };
    });
  };

  const addWorkArea = () => {
    setForm((prev) => ({
      ...prev,
      workAreas: [
        ...prev.workAreas,
        {
          areaCode: `AREA 0${prev.workAreas.length + 1}`,
          tag: 'DEVELOPMENT',
          title: '',
          description: '',
        },
      ],
    }));
  };

  const removeWorkArea = (index) => {
    setForm((prev) => ({
      ...prev,
      workAreas: prev.workAreas.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.title.trim()) {
      setErrorMsg('กรุณากรอกชื่อผลงาน');
      return;
    }
    if (!form.image.trim()) {
      setErrorMsg('กรุณาอัปโหลดรูปหน้าปก หรือระบุ URL ของรูปภาพ');
      return;
    }

    const techTags = form.techTagsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const clientOverview = form.clientOverviewText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const finalSlug = slugifyProjectId(form.id || form.title);

    const payload = {
      id: finalSlug,
      code: form.code.trim() || `CASE 0${nextIndex}`,
      sortOrder: Number(form.sortOrder) || 0,
      isPublished: Boolean(form.isPublished),
      clientLabel: form.clientLabel.trim(),
      shortBadge: form.shortBadge.trim(),
      category: form.category.trim(),
      title: form.title.trim(),
      shortSummary: form.shortSummary.trim(),
      deliveryTime: form.deliveryTime.trim(),
      readTime: form.readTime.trim() || 'อ่าน 3 นาที',
      scopeLine: form.scopeLine.trim(),
      techTags,
      painPoint: form.painPoint.trim(),
      solution: form.solution.trim(),
      result: form.result.trim(),
      metrics: form.metrics.filter((m) => m.value.trim() && m.label.trim()),
      clientOverview:
        clientOverview.length > 0
          ? clientOverview
          : form.shortSummary.trim()
          ? [form.shortSummary.trim()]
          : [],
      challengeHeadline: form.challengeHeadline.trim(),
      challengeIntro: form.challengeIntro.trim(),
      challenges: form.challenges.filter(
        (c) => c.title.trim() || c.description.trim()
      ),
      whatWeDidHeadline: form.whatWeDidHeadline.trim(),
      whatWeDidIntro: form.whatWeDidIntro.trim(),
      workAreas: form.workAreas.filter(
        (a) => a.title.trim() || a.description.trim()
      ),
      impactQuote: form.impactQuote.trim(),
      impactSubtext: form.impactSubtext.trim(),
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim() || form.title.trim(),
      previewVideo: form.previewVideo.trim(),
      liveUrl: form.liveUrl.trim(),
      recommendedPackage: form.recommendedPackage,
      recommendedBudget: form.recommendedBudget,
      demoType: form.demoType || 'web',
    };

    setSaving(true);
    try {
      await onSave(payload, isEditing ? initialProject.id : null);
    } catch (err) {
      setErrorMsg(`บันทึกไม่สำเร็จ: ${err.message}`);
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#161616] mb-1.5';

  const parsedTechTags = form.techTagsInput
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top Sticky Editor Header */}
      <div className="sticky top-14 lg:top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-[#EBEBEB] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-[#161616] text-xs font-semibold transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ย้อนกลับ</span>
          </button>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[#161616] truncate">
              {isEditing ? `แก้ไขผลงาน: ${initialProject.title}` : 'เพิ่มผลงานใหม่'}
            </h2>
            <p className="text-[11px] font-mono text-[#878787] truncate">
              URL: /work/{slugifyProjectId(form.id || form.title || 'new-project')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => updateField('isPublished', !form.isPublished)}
            className={`h-9 px-3.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
              form.isPublished
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-[#F5F5F5] border-[#D4D4D4] text-[#505050]'
            }`}
          >
            {form.isPublished ? (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>เผยแพร่บนหน้าเว็บ</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>บันทึกแบบร่าง</span>
              </>
            )}
          </button>

          <button
            type="submit"
            disabled={saving || uploadingImage || uploadingVideo}
            className="h-9 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shadow-xs"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>กำลังบันทึก...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>บันทึกผลงาน</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Feedback Alerts */}
      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {uploadNotice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{uploadNotice}</span>
        </div>
      )}

      {/* SECTION 1: BASIC CARD INFO + MEDIA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Core Details */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 space-y-5">
          <div className="pb-3 border-b border-[#EBEBEB]">
            <h3 className="text-sm font-bold text-[#161616]">
              1. ข้อมูลหลัก (แสดงบนการ์ดหน้าแรกและหัวเรื่อง)
            </h3>
            <p className="text-xs text-[#666666] mt-0.5">
              กรอกเฉพาะหมวดนี้ก็สามารถเผยแพร่ขึ้นหน้าเว็บได้เลยทันที
            </p>
          </div>

          <div>
            <label htmlFor="admin-title" className={labelClass}>
              ชื่อผลงาน <span className="text-rose-500">*</span>
            </label>
            <input
              id="admin-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="เช่น ระบบจัดการสต็อกและออกใบกำกับภาษีสำหรับธุรกิจค้าส่ง"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label htmlFor="admin-code" className={labelClass}>
                รหัสผลงาน
              </label>
              <input
                id="admin-code"
                type="text"
                value={form.code}
                onChange={(e) => updateField('code', e.target.value)}
                placeholder="CASE 05"
                className={`${inputClass} font-mono`}
              />
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="admin-slug" className={labelClass}>
                ลิงก์ภาษาอังกฤษ (Slug)
              </label>
              <input
                id="admin-slug"
                type="text"
                value={form.id}
                onChange={(e) => {
                  setSlugTouched(true);
                  updateField('id', e.target.value);
                }}
                placeholder="e.g. retail-pos"
                className={`${inputClass} font-mono`}
              />
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="admin-order" className={labelClass}>
                ลำดับการแสดง
              </label>
              <input
                id="admin-order"
                type="number"
                value={form.sortOrder}
                onChange={(e) => updateField('sortOrder', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="admin-demo-type" className={labelClass}>
                หมวดหมู่ตัวกรองหน้าเว็บ
              </label>
              <select
                id="admin-demo-type"
                value={form.demoType}
                onChange={(e) => updateField('demoType', e.target.value)}
                className={inputClass}
              >
                {DEMO_CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="admin-delivery" className={labelClass}>
                ระยะเวลาพัฒนา
              </label>
              <input
                id="admin-delivery"
                type="text"
                value={form.deliveryTime}
                onChange={(e) => updateField('deliveryTime', e.target.value)}
                placeholder="เช่น พัฒนา 5 สัปดาห์"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="admin-client-label" className={labelClass}>
                กลุ่มธุรกิจ (แสดงด้านบนการ์ด)
              </label>
              <input
                id="admin-client-label"
                type="text"
                value={form.clientLabel}
                onChange={(e) => updateField('clientLabel', e.target.value)}
                placeholder="เช่น RETAIL & E-COMMERCE"
                className={`${inputClass} font-mono`}
              />
            </div>

            <div>
              <label htmlFor="admin-short-badge" className={labelClass}>
                ป้ายประเภทระบบ (มุมขวาการ์ด)
              </label>
              <input
                id="admin-short-badge"
                type="text"
                value={form.shortBadge}
                onChange={(e) => updateField('shortBadge', e.target.value)}
                placeholder="เช่น WEB APP · LINE OA"
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-summary" className={labelClass}>
              สรุปสั้นบนการ์ด (1–2 บรรทัด)
            </label>
            <textarea
              id="admin-summary"
              rows={3}
              value={form.shortSummary}
              onChange={(e) => updateField('shortSummary', e.target.value)}
              placeholder="อธิบายสั้นๆ ว่าระบบนี้ทำอะไรและช่วยธุรกิจลูกค้าได้อย่างไร..."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="admin-scope" className={labelClass}>
              แถบ Scope (แสดงใต้ชื่อในหน้าผลงานเต็ม)
            </label>
            <input
              id="admin-scope"
              type="text"
              value={form.scopeLine}
              onChange={(e) => updateField('scopeLine', e.target.value)}
              placeholder="เช่น WEB APPLICATION · NEXT.JS · SUPABASE · 4 สัปดาห์"
              className={`${inputClass} font-mono`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="admin-tech" className={labelClass}>
                เทคโนโลยีที่ใช้ (คั่นด้วยเครื่องหมายจุลภาค ,)
              </label>
              <input
                id="admin-tech"
                type="text"
                value={form.techTagsInput}
                onChange={(e) => updateField('techTagsInput', e.target.value)}
                placeholder="React, Node.js, Supabase, LINE API"
                className={inputClass}
              />
              {parsedTechTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {parsedTechTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-[#F5F5F5] border border-[#E5E5E5] font-mono text-[11px] text-[#161616]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="admin-live-url" className={labelClass}>
                ลิงก์เว็บไซต์ / Demo จริง (ถ้ามี)
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-[#878787] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-live-url"
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) => updateField('liveUrl', e.target.value)}
                  placeholder="https://example.com"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>
          </div>

          {/* KPI Metrics */}
          <div className="pt-2 border-t border-[#EBEBEB] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#161616]">
                ตัวเลขผลลัพธ์หลัก (KPI แสดงท้ายการ์ด — แนะนำ 2 ค่า)
              </label>
              <button
                type="button"
                onClick={addMetric}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>เพิ่ม KPI</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {form.metrics.map((metric, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={metric.value}
                    onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                    placeholder="ตัวเลข เช่น -60% หรือ 3.5 ชม./วัน"
                    className={`${inputClass} col-span-5 font-mono`}
                  />
                  <input
                    type="text"
                    value={metric.label}
                    onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                    placeholder="คำอธิบาย เช่น ลดเวลางานเอกสาร"
                    className={`${inputClass} col-span-6`}
                  />
                  <button
                    type="button"
                    onClick={() => removeMetric(idx)}
                    aria-label="ลบ KPI"
                    className="col-span-1 h-10 inline-flex items-center justify-center rounded-lg text-[#878787] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Cover Image & Video Uploader */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 space-y-5">
            <div className="pb-3 border-b border-[#EBEBEB]">
              <h3 className="text-sm font-bold text-[#161616]">
                2. รูปหน้าปก & วิดีโอพรีวิว
              </h3>
              <p className="text-xs text-[#666666] mt-0.5">
                อัปโหลดตรงขึ้น Supabase Storage หรือวางลิงก์ URL ก็ได้
              </p>
            </div>

            {/* Cover Image Upload */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#161616] inline-flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>
                    รูปหน้าปก (แนะนำสัดส่วน 16:10) <span className="text-rose-500">*</span>
                  </span>
                </label>
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => imageInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#878787] text-white text-xs font-semibold transition-colors"
                >
                  {uploadingImage ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>กำลังอัปโหลด...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5" />
                      <span>อัปโหลดรูป</span>
                    </>
                  )}
                </button>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadFile(file, 'image');
                    e.target.value = '';
                  }}
                />
              </div>

              <div className="aspect-[16/10] w-full rounded-xl bg-[#161616] border border-[#E5E5E5] overflow-hidden flex items-center justify-center">
                {form.image ? (
                  <img
                    src={form.image}
                    alt={form.imageAlt || form.title || 'ตัวอย่างรูปหน้าปก'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-[#878787] space-y-1.5">
                    <ImageIcon className="w-8 h-8 mx-auto opacity-50" />
                    <p className="text-xs">ยังไม่ได้เลือกรูปหน้าปก</p>
                  </div>
                )}
              </div>

              <input
                type="text"
                value={form.image}
                onChange={(e) => updateField('image', e.target.value)}
                placeholder="URL รูปหน้าปก (ระบบจะเติมให้อัตโนมัติหลังอัปโหลด)"
                className={`${inputClass} font-mono text-xs`}
              />
            </div>

            {/* Preview Video Upload (Optional) */}
            <div className="pt-4 border-t border-[#EBEBEB] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-[#161616] inline-flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>วิดีโอพรีวิว MP4 (ไม่บังคับ · สูงสุด 25 MB)</span>
                </label>
                <div className="flex items-center gap-1.5">
                  {form.previewVideo && (
                    <button
                      type="button"
                      onClick={() => updateField('previewVideo', '')}
                      className="h-8 px-2.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-medium"
                    >
                      ลบวิดีโอ
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={uploadingVideo}
                    onClick={() => videoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#F5F5F5] hover:bg-[#161616] text-[#161616] hover:text-white border border-[#D4D4D4] text-xs font-semibold transition-colors"
                  >
                    {uploadingVideo ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>กำลังอัปโหลด...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>อัปโหลด MP4</span>
                      </>
                    )}
                  </button>
                </div>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadFile(file, 'video');
                    e.target.value = '';
                  }}
                />
              </div>

              {form.previewVideo && (
                <div className="aspect-[16/10] w-full rounded-xl bg-[#161616] overflow-hidden border border-[#E5E5E5]">
                  <video
                    src={form.previewVideo}
                    poster={form.image || undefined}
                    muted
                    loop
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <input
                type="text"
                value={form.previewVideo}
                onChange={(e) => updateField('previewVideo', e.target.value)}
                placeholder="URL วิดีโอ MP4 (เว้นว่างได้หากแสดงเฉพาะภาพนิ่ง)"
                className={`${inputClass} font-mono text-xs`}
              />
            </div>

            {/* Quote Mapping Settings */}
            <div className="pt-4 border-t border-[#EBEBEB] space-y-3">
              <p className="text-xs font-semibold text-[#161616]">
                เชื่อมปุ่ม &ldquo;ขอประเมินราคาระบบนี้&rdquo;
              </p>
              <div>
                <label htmlFor="admin-rec-pkg" className="block text-[11px] text-[#666666] mb-1">
                  แพ็กเกจแนะนำ
                </label>
                <select
                  id="admin-rec-pkg"
                  value={form.recommendedPackage}
                  onChange={(e) => updateField('recommendedPackage', e.target.value)}
                  className={inputClass}
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.formValue}>
                      {pkg.name}
                    </option>
                  ))}
                  <option value="ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง">
                    ปรึกษาออกแบบระบบตามโจทย์ธุรกิจเฉพาะทาง
                  </option>
                </select>
              </div>
              <div>
                <label htmlFor="admin-rec-budget" className="block text-[11px] text-[#666666] mb-1">
                  ช่วงงบประมาณแนะนำ
                </label>
                <select
                  id="admin-rec-budget"
                  value={form.recommendedBudget}
                  onChange={(e) => updateField('recommendedBudget', e.target.value)}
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
          </div>
        </div>
      </div>

      {/* SECTION 3: FULL CASE STUDY CONTENT (/work/<slug>) */}
      <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 space-y-6">
        <div className="pb-3 border-b border-[#EBEBEB]">
          <h3 className="text-sm font-bold text-[#161616]">
            3. เนื้อหาเชิงลึกในหน้าผลงานเต็ม (/work/{slugifyProjectId(form.id || form.title || 'slug')})
          </h3>
          <p className="text-xs text-[#666666] mt-0.5">
            กรอกตามต้องการ (หัวข้อไหนที่เว้นว่างไว้ หน้าเว็บจะซ่อนส่วนนั้นให้อัตโนมัติอย่างสวยงาม)
          </p>
        </div>

        {/* Client Overview */}
        <div>
          <label htmlFor="admin-overview" className={labelClass}>
            ภาพรวมธุรกิจลูกค้า (THE CLIENT — เว้น 1 บรรทัดว่างเพื่อแบ่งย่อหน้า)
          </label>
          <textarea
            id="admin-overview"
            rows={4}
            value={form.clientOverviewText}
            onChange={(e) => updateField('clientOverviewText', e.target.value)}
            placeholder="เล่าภาพรวมธุรกิจของลูกค้าและบริบทก่อนเริ่มพัฒนา..."
            className={inputClass}
          />
        </div>

        {/* Challenges */}
        <div className="pt-4 border-t border-[#EBEBEB] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-[#161616]">
                โจทย์และปัญหาเดิม (THE CHALLENGE)
              </h4>
            </div>
            <button
              type="button"
              onClick={addChallenge}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มข้อปัญหา</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={form.challengeHeadline}
              onChange={(e) => updateField('challengeHeadline', e.target.value)}
              placeholder="หัวข้อหลักส่วนปัญหา"
              className={inputClass}
            />
            <input
              type="text"
              value={form.challengeIntro}
              onChange={(e) => updateField('challengeIntro', e.target.value)}
              placeholder="คำอธิบายเกริ่นนำสั้นๆ"
              className={inputClass}
            />
          </div>

          <div className="space-y-3">
            {form.challenges.map((ch, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={ch.code}
                    onChange={(e) => updateChallenge(idx, 'code', e.target.value)}
                    placeholder={`CHALLENGE 0${idx + 1}`}
                    className="w-40 rounded-md border border-[#D4D4D4] bg-white px-2.5 py-1 font-mono text-xs text-[#2563EB] font-semibold focus:border-[#2563EB] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeChallenge(idx)}
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบ</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={ch.title}
                  onChange={(e) => updateChallenge(idx, 'title', e.target.value)}
                  placeholder="หัวข้อปัญหา เช่น สต็อกไม่ตรงกันระหว่างสาขา"
                  className={inputClass}
                />
                <textarea
                  rows={2}
                  value={ch.description}
                  onChange={(e) => updateChallenge(idx, 'description', e.target.value)}
                  placeholder="รายละเอียดปัญหาที่เกิดขึ้น..."
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </div>

        {/* What We Did */}
        <div className="pt-4 border-t border-[#EBEBEB] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold text-[#161616]">
              สิ่งที่พัฒนาและส่งมอบ (WHAT WE DID)
            </h4>
            <button
              type="button"
              onClick={addWorkArea}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มหัวข้อการพัฒนา</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={form.whatWeDidHeadline}
              onChange={(e) => updateField('whatWeDidHeadline', e.target.value)}
              placeholder="หัวข้อหลักสิ่งที่พัฒนา"
              className={inputClass}
            />
            <input
              type="text"
              value={form.whatWeDidIntro}
              onChange={(e) => updateField('whatWeDidIntro', e.target.value)}
              placeholder="คำอธิบายเกริ่นนำสั้นๆ"
              className={inputClass}
            />
          </div>

          <div className="space-y-3">
            {form.workAreas.map((area, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={area.areaCode}
                      onChange={(e) => updateWorkArea(idx, 'areaCode', e.target.value)}
                      placeholder={`AREA 0${idx + 1} · SYSTEM`}
                      className="w-48 rounded-md border border-[#D4D4D4] bg-white px-2.5 py-1 font-mono text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={area.tag}
                      onChange={(e) => updateWorkArea(idx, 'tag', e.target.value)}
                      placeholder="ARCHITECTURE"
                      className="w-36 rounded-md border border-[#D4D4D4] bg-white px-2.5 py-1 font-mono text-xs text-[#2563EB] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeWorkArea(idx)}
                    className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบ</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={area.title}
                  onChange={(e) => updateWorkArea(idx, 'title', e.target.value)}
                  placeholder="ชื่อส่วนงานที่พัฒนา"
                  className={inputClass}
                />
                <textarea
                  rows={2}
                  value={area.description}
                  onChange={(e) => updateWorkArea(idx, 'description', e.target.value)}
                  placeholder="รายละเอียดการทำงานและเทคโนโลยี..."
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Impact Quote */}
        <div className="pt-4 border-t border-[#EBEBEB] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="admin-quote" className={labelClass}>
              คำสรุปผลลัพธ์เด่น (แถบสีน้ำเงินท้ายหน้า)
            </label>
            <textarea
              id="admin-quote"
              rows={2}
              value={form.impactQuote}
              onChange={(e) => updateField('impactQuote', e.target.value)}
              placeholder="เช่น “ลดเวลาทำงานเอกสารลง 3.5 ชม./วัน และควบคุมสต็อกได้แม่นยำ 100%”"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="admin-quote-sub" className={labelClass}>
              คำอธิบายใต้คำสรุป
            </label>
            <input
              id="admin-quote-sub"
              type="text"
              value={form.impactSubtext}
              onChange={(e) => updateField('impactSubtext', e.target.value)}
              placeholder="เช่น ผลลัพธ์จริงหลังเปิดใช้งานระบบในธุรกิจลูกค้า"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-end gap-3 pb-6">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 px-5 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-[#161616] text-sm font-semibold transition-colors"
        >
          ยกเลิก
        </button>
        <button
          type="submit"
          disabled={saving || uploadingImage || uploadingVideo}
          className="h-11 px-6 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>กำลังบันทึก...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>บันทึกและอัปเดตหน้าเว็บ</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
