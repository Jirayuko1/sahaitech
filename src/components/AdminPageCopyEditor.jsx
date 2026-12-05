import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Save,
  RotateCcw,
  ChevronDown,
  Loader2,
  X,
  Eye,
  EyeOff,
  Palette,
  Sparkles,
  Eraser,
} from 'lucide-react';
import {
  DEFAULT_PAGE_COPY,
  structuredCloneSafe,
} from '../data/defaultPageCopy';
import { saveSiteSetting } from '../services/siteSettingsService';
import { useSiteSettings } from '../context/SiteSettingsContext';
import {
  renderStyledTokens,
  buildFieldInlineStyle,
} from './StyledText';

const WEIGHT_OPTIONS = [
  { value: '', label: 'เดิม', weightNum: null },
  { value: 'light', label: 'บาง', weightNum: 300 },
  { value: 'normal', label: 'ปกติ', weightNum: 400 },
  { value: 'bold', label: 'หนา', weightNum: 700 },
];

const COLOR_SWATCHES = [
  { hex: '#FFFFFF', label: 'ขาว' },
  { hex: '#161616', label: 'ดำ' },
  { hex: '#2563EB', label: 'น้ำเงินแบรนด์' },
  { hex: '#60A5FA', label: 'ฟ้าสว่าง' },
  { hex: '#10B981', label: 'เขียวมรกต' },
  { hex: '#F59E0B', label: 'เหลืองทอง' },
];

const INLINE_TOKEN_RE = /\*\*[\s\S]+?\*\*|\[light\][\s\S]+?\[\/light\]|\[#[0-9a-fA-F]{6}\][\s\S]+?\[\/color\]/;

function hasInlineTokens(text) {
  return INLINE_TOKEN_RE.test(String(text || ''));
}

function stripInlineTokens(text) {
  let out = String(text || '');
  let prev;
  do {
    prev = out;
    out = out
      .replace(/\*\*([\s\S]+?)\*\*/g, '$1')
      .replace(/\[light\]([\s\S]+?)\[\/light\]/g, '$1')
      .replace(/\[#[0-9a-fA-F]{6}\]([\s\S]+?)\[\/color\]/g, '$1');
  } while (out !== prev);
  return out;
}

const ZONES = [
  {
    key: 'navbar',
    num: '01',
    title: 'แถบเมนูด้านบน (Navbar)',
    subtitle: 'ชื่อเมนูนำทางและปุ่มด้านขวาบน',
    surface: 'light',
    fields: [
      { path: 'linkServices', label: 'เมนูที่ 1 (บริการ)' },
      { path: 'linkPortfolio', label: 'เมนูที่ 2 (ผลงาน)' },
      { path: 'linkProcess', label: 'เมนูที่ 3 (ขั้นตอน)' },
      { path: 'linkContact', label: 'เมนูที่ 4 (ติดต่อเรา)' },
      { path: 'linkFaq', label: 'เมนูคำถามที่พบบ่อย (ในเมนูมือถือ/Footer)' },
      { path: 'portalButton', label: 'ปุ่มติดตามสถานะงาน (คอมพิวเตอร์)' },
      { path: 'primaryCta', label: 'ปุ่มสีน้ำเงินขวาบน', surface: 'dark' },
      { path: 'mobilePortalButton', label: 'ปุ่มติดตามสถานะงาน (มือถือ)' },
      { path: 'mobileCallButton', label: 'ปุ่มโทรปรึกษา (มือถือ)' },
    ],
  },
  {
    key: 'hero',
    num: '02',
    title: 'ส่วนแรกของหน้าเว็บ (Hero)',
    subtitle: 'หัวข้อใหญ่และคำโปรยบนพื้นหลังวิดีโอหน้าแรก',
    surface: 'dark',
    fields: [
      { path: 'headlineLead', label: 'พาดหัวบรรทัดที่ 1 (ตัวปกติ)', previewSize: 'lg' },
      { path: 'headlineHighlight', label: 'พาดหัวบรรทัดที่ 2 (ตัวหนาเด่น)', previewSize: 'lg', defaultBold: true },
      { path: 'subheadline', label: 'คำอธิบายสั้นใต้หัวข้อ', multiline: true },
      { path: 'primaryCta', label: 'ข้อความบนปุ่มหลัก' },
    ],
  },
  {
    key: 'services',
    num: '03',
    title: 'โซนบริการ & เครื่องคำนวณงบ 15 วินาที',
    subtitle: 'หัวข้อโซนราคาและข้อความในกล่องเครื่องคำนวณงบประมาณ',
    surface: 'light',
    fields: [
      { path: 'headingLine1', label: 'หัวข้อโซน บรรทัดที่ 1', previewSize: 'lg', defaultBold: true },
      { path: 'headingLine2Lead', label: 'หัวข้อโซน บรรทัดที่ 2 (ข้อความปกติ)', previewSize: 'lg', defaultBold: true },
      { path: 'headingHighlight', label: 'หัวข้อโซน คำเน้นสีน้ำเงิน', previewSize: 'lg', defaultBold: true, defaultColor: '#2563EB' },
      { path: 'selectPackageCta', label: 'ข้อความปุ่มเลือกแพ็กเกจ (ในการ์ดทั้ง 3 ใบ)', surface: 'dark' },
      { path: 'estimatorTitle', label: 'หัวข้อกล่องเครื่องคำนวณงบ 15 วิ', surface: 'dark', defaultBold: true },
      { path: 'estimatorSubtitle', label: 'คำอธิบายใต้หัวข้อเครื่องคำนวณงบ', multiline: true, surface: 'dark' },
      { path: 'estimatorCta', label: 'ข้อความปุ่มส่งสเปกจากเครื่องคำนวณ', surface: 'dark' },
      { path: 'estimatorFootnote', label: 'หมายเหตุด้านล่างเครื่องคำนวณงบ', multiline: true, surface: 'dark' },
    ],
  },
  {
    key: 'portfolio',
    num: '04',
    title: 'โซนผลงานที่ผ่านมา (Portfolio)',
    subtitle: 'หัวข้อโซนและปุ่มในการ์ดผลงาน',
    surface: 'dark',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน (ส่วนข้อความปกติ)', previewSize: 'lg' },
      { path: 'headingHighlight', label: 'หัวข้อโซน (ส่วนตัวหนาเด่น)', previewSize: 'lg', defaultBold: true },
      { path: 'cardCta', label: 'ข้อความลิงก์มุมขวาล่างของการ์ดผลงาน' },
    ],
  },
  {
    key: 'portalShowcase',
    num: '05',
    title: 'โซนห้องติดตามงานลูกค้า (Client Portal)',
    subtitle: 'หัวข้อ, ปุ่ม, การ์ดจุดเด่น 3 ใบ และหน้าต่างวิธีใช้งาน',
    surface: 'light',
    fields: [
      { path: 'headingPart1', label: 'หัวข้อ ส่วนที่ 1 (ปกติ)', previewSize: 'lg' },
      { path: 'headingBold1', label: 'หัวข้อ ส่วนที่ 2 (ตัวหนา)', previewSize: 'lg', defaultBold: true },
      { path: 'headingPart2', label: 'หัวข้อ ส่วนที่ 3 (ปกติ)', previewSize: 'lg' },
      { path: 'headingPart3', label: 'หัวข้อ บรรทัดใหม่ ส่วนปกติ', previewSize: 'lg' },
      { path: 'headingBold2', label: 'หัวข้อ บรรทัดใหม่ ตัวหนา', previewSize: 'lg', defaultBold: true },
      { path: 'primaryCta', label: 'ปุ่มหลัก (สีดำ)', surface: 'dark' },
      { path: 'secondaryCta', label: 'ปุ่มรอง (ขอบดำ)' },
      { path: 'guideTitle', label: 'หัวข้อหน้าต่าง "ดูวิธีการใช้งาน"', surface: 'dark', defaultBold: true },
      { path: 'guideSubtitle', label: 'คำอธิบายใต้หัวข้อหน้าต่างวิธีใช้งาน', surface: 'dark' },
    ],
    arrayGroups: [
      {
        arrayKey: 'highlights',
        groupLabel: 'การ์ดจุดเด่น 3 ใบใต้ภาพ MacBook',
        itemPrefix: 'จุดเด่นที่',
        surface: 'light',
        itemFields: [
          { key: 'title', label: 'หัวข้อจุดเด่น', defaultBold: true },
          { key: 'description', label: 'คำอธิบายสั้น' },
        ],
      },
      {
        arrayKey: 'guideSteps',
        groupLabel: '3 ขั้นตอนในหน้าต่าง "ดูวิธีการใช้งาน"',
        itemPrefix: 'ขั้นตอนที่',
        surface: 'light',
        itemFields: [
          { key: 'title', label: 'หัวข้อขั้นตอน', defaultBold: true },
          { key: 'detail', label: 'รายละเอียด', multiline: true },
        ],
      },
    ],
  },
  {
    key: 'process',
    num: '06',
    title: 'โซนขั้นตอนการทำงาน 4 ระยะ & ทำไมต้องเลือกเรา',
    subtitle: 'หัวข้อ, ป้ายบน MacBook, การ์ด 4 ขั้นตอน และแถบการันตี 3 ข้อ',
    surface: 'dark',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน บรรทัดที่ 1', previewSize: 'lg' },
      { path: 'headingHighlight', label: 'หัวข้อโซน บรรทัดที่ 2 (ตัวหนา)', previewSize: 'lg', defaultBold: true },
      { path: 'laptopBadgeTitle', label: 'ป้ายลอย MacBook บรรทัดบน', surface: 'light', defaultBold: true },
      { path: 'laptopBadgeSubtitle', label: 'ป้ายลอย MacBook บรรทัดล่าง', surface: 'light' },
      { path: 'whyTitle', label: 'หัวข้อแถบ "ทำไมต้องเลือกเรา?"', previewSize: 'lg', defaultBold: true },
      { path: 'whyDescription', label: 'คำอธิบายใต้หัวข้อ "ทำไมต้องเลือกเรา?"', multiline: true },
      { path: 'whyCta', label: 'ข้อความบนปุ่มสีขาว (ด้านขวา)', surface: 'light', defaultBold: true },
      { path: 'whySubCta', label: 'ข้อความเล็กใต้ปุ่มสีขาว' },
    ],
    arrayGroups: [
      {
        arrayKey: 'steps',
        groupLabel: 'การ์ดขั้นตอนการทำงานทั้ง 4 ระยะ',
        itemPrefix: 'ขั้นตอนที่',
        surface: 'light',
        itemFields: [
          { key: 'title', label: 'ชื่อขั้นตอน', defaultBold: true },
          { key: 'description', label: 'คำอธิบายขั้นตอน', multiline: true },
          { key: 'deliverable', label: 'สิ่งที่ส่งมอบ (ป้ายดำท้ายการ์ด)', surface: 'dark' },
        ],
      },
      {
        arrayKey: 'whyItems',
        groupLabel: 'จุดเด่นการันตี 3 ข้อ (แถบ "ทำไมต้องเลือกเรา?")',
        itemPrefix: 'จุดเด่นที่',
        surface: 'dark',
        itemFields: [
          { key: 'title', label: 'หัวข้อหลัก', defaultBold: true },
          { key: 'line1', label: 'รายละเอียดบรรทัดที่ 1' },
          { key: 'line2', label: 'รายละเอียดบรรทัดที่ 2' },
        ],
      },
    ],
  },
  {
    key: 'faq',
    num: '07',
    title: 'โซนคำถามที่พบบ่อย (FAQ Header)',
    subtitle: 'หัวข้อและลิงก์สอบถามด้านซ้าย (แก้รายการคำถาม-คำตอบได้ที่แท็บ FAQ)',
    surface: 'light',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน (ข้อความปกติ)', previewSize: 'lg' },
      { path: 'headingHighlight', label: 'หัวข้อโซน (ตัวหนา)', previewSize: 'lg', defaultBold: true },
      { path: 'contactLinkText', label: 'ข้อความลิงก์ "มีคำถามเพิ่มเติม?"' },
    ],
  },
  {
    key: 'contactFooter',
    num: '08',
    title: 'โซนฟอร์มติดต่อ & ท้ายเว็บ (Contact & Footer)',
    subtitle: 'หัวข้อฟอร์มขอใบเสนอราคา, การ์ด LINE/โทร, ปุ่มส่งฟอร์ม และข้อความ Footer',
    surface: 'dark',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซนติดต่อ (ข้อความปกติ)', previewSize: 'lg' },
      { path: 'headingHighlight', label: 'หัวข้อโซนติดต่อ (ตัวหนา)', previewSize: 'lg', defaultBold: true },
      { path: 'ndaTitle', label: 'หัวข้อรับรองความลับ (NDA)', defaultBold: true },
      { path: 'ndaSubtitle', label: 'คำอธิบายใต้หัวข้อ NDA' },
      { path: 'lineCardTitle', label: 'หัวข้อการ์ด LINE Official', defaultBold: true },
      { path: 'lineCardCta', label: 'ปุ่มเปิดแชท LINE OA', surface: 'light', defaultBold: true },
      { path: 'phoneCardTitle', label: 'หัวข้อการ์ดโทรปรึกษา', defaultBold: true },
      { path: 'phoneCardCta', label: 'ปุ่มโทรออก' },
      { path: 'submitButtonText', label: 'ข้อความปุ่มส่งฟอร์มขอใบเสนอราคา', surface: 'light', defaultBold: true },
      { path: 'formFootnote', label: 'ข้อความหมายเหตุใต้ปุ่มส่งฟอร์ม', multiline: true },
      { path: 'footerDescription', label: 'คำอธิบายบริษัทในท้ายเว็บ (Footer)', multiline: true },
      { path: 'footerTagline', label: 'แถบข้อความสรุปภาษาอังกฤษท้ายเว็บ' },
    ],
  },
];

function StyledCopyField({
  label,
  value,
  onChange,
  multiline = false,
  styleObj,
  onStyleChange,
  surface = 'light',
  previewSize = 'base',
  defaultBold = false,
  defaultColor = null,
  forcePreview = false,
  compactLabel = false,
}) {
  const inputRef = useRef(null);
  const selectionRef = useRef({ start: 0, end: 0 });
  const [inlineColor, setInlineColor] = useState(
    surface === 'dark' ? '#60A5FA' : '#2563EB'
  );

  const currentWeight = styleObj?.weight || '';
  const currentColor = styleObj?.color || '';
  const hasFieldStyle = Boolean(currentWeight || currentColor);
  const hasTokens = hasInlineTokens(value);
  const hasAnyFormatting = hasFieldStyle || hasTokens;
  const showPreview = forcePreview || hasAnyFormatting;

  const isPresetColor = COLOR_SWATCHES.some(
    (s) => s.hex.toUpperCase() === currentColor.toUpperCase()
  );

  const rememberSelection = () => {
    const el = inputRef.current;
    if (!el) return;
    selectionRef.current = {
      start: el.selectionStart ?? 0,
      end: el.selectionEnd ?? 0,
    };
  };

  const applyInlineWrap = (openTag, closeTag, placeholder) => {
    const el = inputRef.current;
    const text = String(value || '');
    const start = el && document.activeElement === el
      ? (el.selectionStart ?? selectionRef.current.start)
      : selectionRef.current.start;
    const end = el && document.activeElement === el
      ? (el.selectionEnd ?? selectionRef.current.end)
      : selectionRef.current.end;

    const safeStart = Math.max(0, Math.min(start, text.length));
    const safeEnd = Math.max(safeStart, Math.min(end, text.length));
    const selected = text.slice(safeStart, safeEnd);

    let nextValue;
    let nextSelStart;
    let nextSelEnd;

    if (selected) {
      // Toggle off if the selection is already wrapped with the exact tags
      if (selected.startsWith(openTag) && selected.endsWith(closeTag) && selected.length > openTag.length + closeTag.length) {
        const unwrapped = selected.slice(openTag.length, selected.length - closeTag.length);
        nextValue = text.slice(0, safeStart) + unwrapped + text.slice(safeEnd);
        nextSelStart = safeStart;
        nextSelEnd = safeStart + unwrapped.length;
      } else {
        nextValue = text.slice(0, safeStart) + openTag + selected + closeTag + text.slice(safeEnd);
        nextSelStart = safeStart + openTag.length;
        nextSelEnd = nextSelStart + selected.length;
      }
    } else {
      const insertAt = safeEnd || text.length;
      nextValue = text.slice(0, insertAt) + openTag + placeholder + closeTag + text.slice(insertAt);
      nextSelStart = insertAt + openTag.length;
      nextSelEnd = nextSelStart + placeholder.length;
    }

    onChange(nextValue);

    requestAnimationFrame(() => {
      const node = inputRef.current;
      if (!node) return;
      node.focus();
      try {
        node.setSelectionRange(nextSelStart, nextSelEnd);
        selectionRef.current = { start: nextSelStart, end: nextSelEnd };
      } catch {
        // Ignore selection errors on unsupported inputs
      }
    });
  };

  const handleSetWeight = (weight) => {
    onStyleChange({ weight: weight || undefined, color: currentColor || undefined });
  };

  const handleSetColor = (color) => {
    const normalized = color ? color.toUpperCase() : undefined;
    onStyleChange({ weight: currentWeight || undefined, color: normalized });
  };

  const handleClearAllFormatting = () => {
    onStyleChange(null);
    if (hasTokens) {
      onChange(stripInlineTokens(value));
    }
  };

  const previewInlineStyle = buildFieldInlineStyle(styleObj);
  const previewBaseStyle = {
    fontWeight: defaultBold ? 700 : 400,
    color: defaultColor || (surface === 'dark' ? '#FFFFFF' : '#161616'),
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          className={`block font-semibold ${
            compactLabel ? 'text-[11px] text-[#505050]' : 'text-xs text-[#161616]'
          }`}
        >
          {label}
        </label>
        {hasAnyFormatting && (
          <button
            type="button"
            onClick={handleClearAllFormatting}
            title="ล้างตัวหนา/บางและสีของช่องนี้กลับเป็นค่าเดิม"
            className="inline-flex items-center gap-1 text-[10px] font-medium text-[#878787] hover:text-rose-600 transition-colors shrink-0"
          >
            <Eraser className="w-3 h-3" />
            <span>ล้างสไตล์</span>
          </button>
        )}
      </div>

      {/* Unified Input + Formatting Toolbar Box */}
      <div className="rounded-xl border border-[#D4D4D4] focus-within:border-[#2563EB] bg-white overflow-hidden transition-colors">
        {/* Compact Formatting Bar */}
        <div className="px-2.5 py-1.5 bg-[#FAFAFA] border-b border-[#EBEBEB] flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
          {/* Left: Whole-Field Weight & Color */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Weight Pills */}
            <div className="inline-flex items-center rounded-md bg-[#EFEFEF] p-0.5">
              {WEIGHT_OPTIONS.map((opt) => {
                const active = currentWeight === opt.value;
                return (
                  <button
                    key={opt.value || 'default'}
                    type="button"
                    onClick={() => handleSetWeight(opt.value)}
                    title={`ความหนาทั้งช่อง: ${opt.label}`}
                    style={opt.weightNum ? { fontWeight: opt.weightNum } : undefined}
                    className={`px-2 py-0.5 rounded text-[11px] leading-tight transition-colors ${
                      active
                        ? 'bg-[#161616] text-white shadow-xs'
                        : 'text-[#505050] hover:text-[#161616]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <span aria-hidden="true" className="hidden sm:inline-block w-px h-3.5 bg-[#DCDCDC]" />

            {/* Color Swatches + Custom Color Picker */}
            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleSetColor('')}
                title="ใช้สีเริ่มต้นของหน้าเว็บ"
                className={`w-5 h-5 rounded-full border text-[9px] font-bold flex items-center justify-center transition-all ${
                  !currentColor
                    ? 'border-[#161616] bg-white text-[#161616] ring-1 ring-[#161616]'
                    : 'border-[#CCCCCC] bg-white text-[#878787] hover:border-[#161616]'
                }`}
              >
                ×
              </button>

              {COLOR_SWATCHES.map((swatch) => {
                const active = currentColor.toUpperCase() === swatch.hex.toUpperCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleSetColor(swatch.hex)}
                    title={`สีทั้งช่อง: ${swatch.label} (${swatch.hex})`}
                    style={{ backgroundColor: swatch.hex }}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      swatch.hex === '#FFFFFF' ? 'border-[#CCCCCC]' : 'border-black/15'
                    } ${
                      active
                        ? 'scale-110 ring-2 ring-[#2563EB] ring-offset-1'
                        : 'hover:scale-110'
                    }`}
                  />
                );
              })}

              {/* Custom Hex Color Picker */}
              <label
                title={
                  currentColor
                    ? `เลือกสีเอง (ปัจจุบัน: ${currentColor})`
                    : 'เลือกสีเอง (Custom Color)'
                }
                className={`relative w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer transition-all ${
                  currentColor && !isPresetColor
                    ? 'border-[#2563EB] ring-1 ring-[#2563EB]'
                    : 'border-[#CCCCCC] bg-white hover:border-[#161616]'
                }`}
                style={
                  currentColor && !isPresetColor
                    ? { backgroundColor: currentColor }
                    : undefined
                }
              >
                <Palette
                  className={`w-3 h-3 pointer-events-none ${
                    currentColor && !isPresetColor ? 'text-white drop-shadow' : 'text-[#505050]'
                  }`}
                />
                <input
                  type="color"
                  value={currentColor || '#2563EB'}
                  onChange={(e) => handleSetColor(e.target.value)}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Right: Inline Word-Level Highlighting */}
          <div className="inline-flex items-center gap-1">
            <span className="text-[10px] text-[#878787] mr-0.5 hidden sm:inline">
              เฉพาะคำ:
            </span>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyInlineWrap('**', '**', 'คำเน้นหนา')}
              title="ลากคลุมคำในช่องแล้วกดเพื่อทำตัวหนาเฉพาะคำ (**คำ**)"
              className="h-6 px-1.5 rounded border border-[#D4D4D4] bg-white hover:border-[#161616] text-[11px] font-bold text-[#161616] transition-colors"
            >
              B
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyInlineWrap('[light]', '[/light]', 'คำตัวบาง')}
              title="ลากคลุมคำในช่องแล้วกดเพื่อทำตัวบางเฉพาะคำ ([light]คำ[/light])"
              className="h-6 px-1.5 rounded border border-[#D4D4D4] bg-white hover:border-[#161616] text-[11px] font-light text-[#161616] transition-colors"
            >
              บาง
            </button>

            <div className="inline-flex items-center rounded border border-[#D4D4D4] bg-white overflow-hidden">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() =>
                  applyInlineWrap(`[${inlineColor.toUpperCase()}]`, '[/color]', 'คำใส่สี')
                }
                title={`ลากคลุมคำแล้วกดเพื่อใส่สี ${inlineColor.toUpperCase()} เฉพาะคำ`}
                className="h-6 px-1.5 hover:bg-[#F5F5F5] text-[11px] font-bold text-[#161616] inline-flex flex-col items-center justify-center leading-none gap-0.5"
              >
                <span>A</span>
                <span
                  className="w-3 h-[3px] rounded-full"
                  style={{ backgroundColor: inlineColor }}
                />
              </button>
              <label
                title="เปลี่ยนสีสำหรับไฮไลต์เฉพาะคำ"
                className="h-6 w-5 border-l border-[#E5E5E5] hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: inlineColor }}
                />
                <input
                  type="color"
                  value={inlineColor}
                  onChange={(e) => setInlineColor(e.target.value.toUpperCase())}
                  className="sr-only"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Text Input / Textarea */}
        {multiline ? (
          <textarea
            ref={inputRef}
            rows={2}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            onSelect={rememberSelection}
            onKeyUp={rememberSelection}
            onMouseUp={rememberSelection}
            className="w-full bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:outline-none resize-y"
          />
        ) : (
          <input
            ref={inputRef}
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            onSelect={rememberSelection}
            onKeyUp={rememberSelection}
            onMouseUp={rememberSelection}
            className="w-full bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:outline-none"
          />
        )}

        {/* Live Preview Strip (Matches Real Section Dark/Light Surface) */}
        {showPreview && (
          <div
            className={`px-3.5 py-2.5 border-t flex items-baseline justify-between gap-3 ${
              surface === 'dark'
                ? 'bg-[#161616] border-white/10'
                : 'bg-[#FAFAFA] border-[#EBEBEB]'
            }`}
          >
            <div
              className={`min-w-0 break-words leading-snug ${
                previewSize === 'lg' ? 'font-hero-thai text-base sm:text-lg' : 'text-sm'
              }`}
              style={previewBaseStyle}
            >
              {previewInlineStyle ? (
                <span style={previewInlineStyle}>{renderStyledTokens(value || '')}</span>
              ) : (
                renderStyledTokens(value || '')
              )}
            </div>
            <span
              className={`shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                surface === 'dark'
                  ? 'bg-white/10 text-white/60'
                  : 'bg-[#EBEBEB] text-[#666666]'
              }`}
            >
              พรีวิว
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminPageCopyEditor({ onNotify }) {
  const { pageCopy, refreshSiteSettings } = useSiteSettings();
  const [draft, setDraft] = useState(() => structuredCloneSafe(pageCopy));
  const [searchQuery, setSearchQuery] = useState('');
  const [openZones, setOpenZones] = useState(() => ({ hero: true, navbar: false }));
  const [showAllPreviews, setShowAllPreviews] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(structuredCloneSafe(pageCopy));
  }, [pageCopy]);

  const toggleZone = (zoneKey) => {
    setOpenZones((prev) => ({ ...prev, [zoneKey]: !prev[zoneKey] }));
  };

  const expandAll = () => {
    const next = {};
    ZONES.forEach((z) => {
      next[z.key] = true;
    });
    setOpenZones(next);
  };

  const collapseAll = () => {
    setOpenZones({});
  };

  const updateSimpleField = (zoneKey, fieldPath, value) => {
    setDraft((prev) => ({
      ...prev,
      [zoneKey]: {
        ...prev[zoneKey],
        [fieldPath]: value,
      },
    }));
  };

  const updateArrayField = (zoneKey, arrayKey, itemIdx, fieldKey, value) => {
    setDraft((prev) => {
      const list = [...(prev[zoneKey]?.[arrayKey] || [])];
      list[itemIdx] = { ...list[itemIdx], [fieldKey]: value };
      return {
        ...prev,
        [zoneKey]: {
          ...prev[zoneKey],
          [arrayKey]: list,
        },
      };
    });
  };

  const updateFieldStyle = (styleKey, nextStyle) => {
    setDraft((prev) => {
      const nextStyles = { ...(prev._styles || {}) };
      const cleaned = {};
      if (nextStyle?.weight) cleaned.weight = nextStyle.weight;
      if (nextStyle?.color) cleaned.color = nextStyle.color;

      if (Object.keys(cleaned).length === 0) {
        delete nextStyles[styleKey];
      } else {
        nextStyles[styleKey] = cleaned;
      }

      return {
        ...prev,
        _styles: nextStyles,
      };
    });
  };

  const countStyledInZone = (zone) => {
    const styles = draft._styles || {};
    const zoneData = draft[zone.key] || {};
    let count = 0;

    (zone.fields || []).forEach((f) => {
      const k = `${zone.key}.${f.path}`;
      if (styles[k] || hasInlineTokens(zoneData[f.path])) count += 1;
    });

    (zone.arrayGroups || []).forEach((g) => {
      const items = zoneData[g.arrayKey] || [];
      items.forEach((item, idx) => {
        g.itemFields.forEach((sf) => {
          const k = `${zone.key}.${g.arrayKey}.${idx}.${sf.key}`;
          if (styles[k] || hasInlineTokens(item?.[sf.key])) count += 1;
        });
      });
    });

    return count;
  };

  const resetZone = (zoneKey) => {
    setDraft((prev) => {
      const nextStyles = { ...(prev._styles || {}) };
      Object.keys(nextStyles).forEach((k) => {
        if (k.startsWith(`${zoneKey}.`)) {
          delete nextStyles[k];
        }
      });
      return {
        ...prev,
        [zoneKey]: structuredCloneSafe(DEFAULT_PAGE_COPY[zoneKey]),
        _styles: nextStyles,
      };
    });
    onNotify?.('success', 'คืนค่าข้อความและสไตล์เริ่มต้นของโซนนี้แล้ว (กดบันทึกเพื่ออัปเดตขึ้นหน้าเว็บ)');
  };

  const resetAll = () => {
    setDraft(structuredCloneSafe(DEFAULT_PAGE_COPY));
    onNotify?.('success', 'คืนค่าข้อความและสไตล์เริ่มต้นทั้งหมดแล้ว (กดบันทึกเพื่ออัปเดตขึ้นหน้าเว็บ)');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSetting('page_copy', draft);
      await refreshSiteSettings();
      onNotify?.('success', 'บันทึกข้อความและสไตล์สี/ความหนาทั้งหมดเรียบร้อยแล้ว อัปเดตขึ้นหน้าเว็บจริงทันทีค่ะ');
    } catch (err) {
      onNotify?.('error', `บันทึกข้อความไม่สำเร็จ: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  return (
    <form onSubmit={handleSave} className="space-y-4">
      {/* Sticky Search & Save Bar */}
      <div className="sticky top-14 lg:top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-[#F5F5F5]/95 backdrop-blur-md border-b border-[#E5E5E5] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#878787] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='ค้นหาคำบนหน้าเว็บ เช่น "ประเมินราคา", "Source Code"...'
            className="w-full rounded-lg border border-[#D4D4D4] bg-white pl-10 pr-9 py-2 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#161616] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="ล้างคำค้นหา"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#878787] hover:text-[#161616]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowAllPreviews((prev) => !prev)}
            className={`h-9 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
              showAllPreviews
                ? 'bg-[#161616] border-[#161616] text-white'
                : 'bg-white border-[#D4D4D4] hover:border-[#161616] text-[#505050]'
            }`}
          >
            {showAllPreviews ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showAllPreviews ? 'ซ่อนพรีวิว' : 'พรีวิวทุกช่อง'}</span>
          </button>

          {!q && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={expandAll}
                className="h-9 px-2.5 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#161616] text-xs font-medium text-[#505050]"
              >
                กางทั้งหมด
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="h-9 px-2.5 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#161616] text-xs font-medium text-[#505050]"
              >
                พับทั้งหมด
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={resetAll}
            className="h-9 px-3 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#161616] text-xs font-semibold text-[#505050] hover:text-[#161616] inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>คืนค่าเดิม</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="h-9 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shadow-xs"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>กำลังบันทึก...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>บันทึกข้อความขึ้นหน้าเว็บ</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Formatting Guide Banner */}
      <div className="rounded-xl bg-white border border-[#E5E5E5] px-4 py-3 flex items-start gap-2.5 text-xs text-[#505050] leading-relaxed">
        <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#161616]">ปรับตัวหนา / ตัวบาง และสีข้อความได้ทุกช่อง:</strong>{' '}
          เลือกความหนาและสีด้านบนของแต่ละช่องเพื่อปรับทั้งข้อความ หรือ{' '}
          <strong className="text-[#161616]">ลากคลุมเฉพาะคำที่ต้องการ</strong>{' '}
          แล้วกดปุ่ม <code className="px-1 py-0.5 rounded bg-[#F0F0F0] text-[#161616] font-bold">B</code>{' '}
          <code className="px-1 py-0.5 rounded bg-[#F0F0F0] text-[#161616] font-light">บาง</code>{' '}
          หรือ <code className="px-1 py-0.5 rounded bg-[#F0F0F0] text-[#2563EB] font-bold">A</code>{' '}
          เพื่อไฮไลต์เฉพาะคำพร้อมดูพรีวิวบนพื้นหลังจริงทันที
        </p>
      </div>

      {/* 8 Collapsible Homepage Zones */}
      <div className="space-y-3">
        {ZONES.map((zone) => {
          const zoneData = draft[zone.key] || {};
          const styledCount = countStyledInZone(zone);

          const matchingFields = (zone.fields || []).filter((f) => {
            if (!q) return true;
            const currentVal = String(zoneData[f.path] || '').toLowerCase();
            return (
              f.label.toLowerCase().includes(q) ||
              currentVal.includes(q) ||
              zone.title.toLowerCase().includes(q)
            );
          });

          const matchingArrayGroups = (zone.arrayGroups || [])
            .map((group) => {
              const items = zoneData[group.arrayKey] || [];
              const matchedIndexes = items
                .map((item, idx) => ({ item, idx }))
                .filter(({ item }) => {
                  if (!q) return true;
                  if (group.groupLabel.toLowerCase().includes(q)) return true;
                  return group.itemFields.some((sf) =>
                    String(item?.[sf.key] || '')
                      .toLowerCase()
                      .includes(q)
                  );
                });
              return { ...group, matchedIndexes };
            })
            .filter((g) => g.matchedIndexes.length > 0);

          if (q && matchingFields.length === 0 && matchingArrayGroups.length === 0) {
            return null;
          }

          const isOpen = q ? true : Boolean(openZones[zone.key]);

          return (
            <div
              key={zone.key}
              className="rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleZone(zone.key)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-[#FAFAFA] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#161616] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {zone.num}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#161616] truncate">{zone.title}</h3>
                      {styledCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-semibold text-[#2563EB] shrink-0">
                          ปรับสไตล์ {styledCount} ช่อง
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#666666] truncate">{zone.subtitle}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#878787] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#2563EB]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-4 border-t border-[#EBEBEB] space-y-5">
                  {/* Simple Fields Grid */}
                  {matchingFields.length > 0 && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {matchingFields.map((field) => {
                        const styleKey = `${zone.key}.${field.path}`;
                        return (
                          <div
                            key={field.path}
                            className={field.multiline ? 'xl:col-span-2' : ''}
                          >
                            <StyledCopyField
                              label={field.label}
                              value={zoneData[field.path] || ''}
                              onChange={(val) => updateSimpleField(zone.key, field.path, val)}
                              multiline={field.multiline}
                              styleObj={draft._styles?.[styleKey]}
                              onStyleChange={(st) => updateFieldStyle(styleKey, st)}
                              surface={field.surface || zone.surface || 'light'}
                              previewSize={field.previewSize || 'base'}
                              defaultBold={field.defaultBold}
                              defaultColor={field.defaultColor}
                              forcePreview={showAllPreviews}
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Array Groups (e.g., 4 Process Steps, 3 Highlights, 3 Why Items) */}
                  {matchingArrayGroups.map((group) => (
                    <div
                      key={group.arrayKey}
                      className="pt-4 border-t border-[#F0F0F0] space-y-3"
                    >
                      <h4 className="text-xs font-bold text-[#2563EB] uppercase tracking-[0.03em]">
                        {group.groupLabel}
                      </h4>
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
                        {group.matchedIndexes.map(({ item, idx }) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 space-y-3"
                          >
                            <p className="font-mono text-[11px] font-bold text-[#161616]">
                              {group.itemPrefix} 0{idx + 1}
                            </p>
                            {group.itemFields.map((sf) => {
                              const styleKey = `${zone.key}.${group.arrayKey}.${idx}.${sf.key}`;
                              return (
                                <StyledCopyField
                                  key={sf.key}
                                  label={sf.label}
                                  value={item?.[sf.key] || ''}
                                  onChange={(val) =>
                                    updateArrayField(
                                      zone.key,
                                      group.arrayKey,
                                      idx,
                                      sf.key,
                                      val
                                    )
                                  }
                                  multiline={sf.multiline}
                                  styleObj={draft._styles?.[styleKey]}
                                  onStyleChange={(st) => updateFieldStyle(styleKey, st)}
                                  surface={sf.surface || group.surface || zone.surface || 'light'}
                                  defaultBold={sf.defaultBold}
                                  forcePreview={showAllPreviews}
                                  compactLabel
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Zone Footer Reset */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => resetZone(zone.key)}
                      className="text-xs font-medium text-[#878787] hover:text-[#161616] inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>คืนค่าเดิมเฉพาะโซนนี้</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </form>
  );
}
