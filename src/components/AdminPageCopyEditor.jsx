import React, { useState, useEffect } from 'react';
import {
  Search,
  Save,
  RotateCcw,
  ChevronDown,
  Loader2,
  X,
} from 'lucide-react';
import {
  DEFAULT_PAGE_COPY,
  structuredCloneSafe,
} from '../data/defaultPageCopy';
import { saveSiteSetting } from '../services/siteSettingsService';
import { useSiteSettings } from '../context/SiteSettingsContext';

const ZONES = [
  {
    key: 'navbar',
    num: '01',
    title: 'แถบเมนูด้านบน (Navbar)',
    subtitle: 'ชื่อเมนูนำทางและปุ่มด้านขวาบน',
    fields: [
      { path: 'linkServices', label: 'เมนูที่ 1 (บริการ)' },
      { path: 'linkPortfolio', label: 'เมนูที่ 2 (ผลงาน)' },
      { path: 'linkProcess', label: 'เมนูที่ 3 (ขั้นตอน)' },
      { path: 'linkContact', label: 'เมนูที่ 4 (ติดต่อเรา)' },
      { path: 'linkFaq', label: 'เมนูคำถามที่พบบ่อย (ในเมนูมือถือ/Footer)' },
      { path: 'portalButton', label: 'ปุ่มติดตามสถานะงาน (คอมพิวเตอร์)' },
      { path: 'primaryCta', label: 'ปุ่มสีน้ำเงินขวาบน' },
      { path: 'mobilePortalButton', label: 'ปุ่มติดตามสถานะงาน (มือถือ)' },
      { path: 'mobileCallButton', label: 'ปุ่มโทรปรึกษา (มือถือ)' },
    ],
  },
  {
    key: 'hero',
    num: '02',
    title: 'ส่วนแรกของหน้าเว็บ (Hero)',
    subtitle: 'หัวข้อใหญ่และคำโปรยบนพื้นหลังวิดีโอหน้าแรก',
    fields: [
      { path: 'headlineLead', label: 'พาดหัวบรรทัดที่ 1 (ตัวปกติ)' },
      { path: 'headlineHighlight', label: 'พาดหัวบรรทัดที่ 2 (ตัวหนาเด่น)' },
      { path: 'subheadline', label: 'คำอธิบายสั้นใต้หัวข้อ', multiline: true },
      { path: 'primaryCta', label: 'ข้อความบนปุ่มหลัก' },
    ],
  },
  {
    key: 'services',
    num: '03',
    title: 'โซนบริการ & เครื่องคำนวณงบ 15 วินาที',
    subtitle: 'หัวข้อโซนราคาและข้อความในกล่องเครื่องคำนวณงบประมาณ',
    fields: [
      { path: 'headingLine1', label: 'หัวข้อโซน บรรทัดที่ 1' },
      { path: 'headingLine2Lead', label: 'หัวข้อโซน บรรทัดที่ 2 (ข้อความปกติ)' },
      { path: 'headingHighlight', label: 'หัวข้อโซน คำเน้นสีน้ำเงิน' },
      { path: 'selectPackageCta', label: 'ข้อความปุ่มเลือกแพ็กเกจ (ในการ์ดทั้ง 3 ใบ)' },
      { path: 'estimatorTitle', label: 'หัวข้อกล่องเครื่องคำนวณงบ 15 วิ' },
      { path: 'estimatorSubtitle', label: 'คำอธิบายใต้หัวข้อเครื่องคำนวณงบ', multiline: true },
      { path: 'estimatorCta', label: 'ข้อความปุ่มส่งสเปกจากเครื่องคำนวณ' },
      { path: 'estimatorFootnote', label: 'หมายเหตุด้านล่างเครื่องคำนวณงบ', multiline: true },
    ],
  },
  {
    key: 'portfolio',
    num: '04',
    title: 'โซนผลงานที่ผ่านมา (Portfolio)',
    subtitle: 'หัวข้อโซนและปุ่มในการ์ดผลงาน',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน (ส่วนข้อความปกติ)' },
      { path: 'headingHighlight', label: 'หัวข้อโซน (ส่วนตัวหนาเด่น)' },
      { path: 'cardCta', label: 'ข้อความลิงก์มุมขวาล่างของการ์ดผลงาน' },
    ],
  },
  {
    key: 'portalShowcase',
    num: '05',
    title: 'โซนห้องติดตามงานลูกค้า (Client Portal)',
    subtitle: 'หัวข้อ, ปุ่ม, การ์ดจุดเด่น 3 ใบ และหน้าต่างวิธีใช้งาน',
    fields: [
      { path: 'headingPart1', label: 'หัวข้อ ส่วนที่ 1 (ปกติ)' },
      { path: 'headingBold1', label: 'หัวข้อ ส่วนที่ 2 (ตัวหนา)' },
      { path: 'headingPart2', label: 'หัวข้อ ส่วนที่ 3 (ปกติ)' },
      { path: 'headingPart3', label: 'หัวข้อ บรรทัดใหม่ ส่วนปกติ' },
      { path: 'headingBold2', label: 'หัวข้อ บรรทัดใหม่ ตัวหนา' },
      { path: 'primaryCta', label: 'ปุ่มหลัก (สีดำ)' },
      { path: 'secondaryCta', label: 'ปุ่มรอง (ขอบดำ)' },
      { path: 'guideTitle', label: 'หัวข้อหน้าต่าง "ดูวิธีการใช้งาน"' },
      { path: 'guideSubtitle', label: 'คำอธิบายใต้หัวข้อหน้าต่างวิธีใช้งาน' },
    ],
    arrayGroups: [
      {
        arrayKey: 'highlights',
        groupLabel: 'การ์ดจุดเด่น 3 ใบใต้ภาพ MacBook',
        itemPrefix: 'จุดเด่นที่',
        itemFields: [
          { key: 'title', label: 'หัวข้อจุดเด่น' },
          { key: 'description', label: 'คำอธิบายสั้น' },
        ],
      },
      {
        arrayKey: 'guideSteps',
        groupLabel: '3 ขั้นตอนในหน้าต่าง "ดูวิธีการใช้งาน"',
        itemPrefix: 'ขั้นตอนที่',
        itemFields: [
          { key: 'title', label: 'หัวข้อขั้นตอน' },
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
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน บรรทัดที่ 1' },
      { path: 'headingHighlight', label: 'หัวข้อโซน บรรทัดที่ 2 (ตัวหนา)' },
      { path: 'laptopBadgeTitle', label: 'ป้ายลอย MacBook บรรทัดบน' },
      { path: 'laptopBadgeSubtitle', label: 'ป้ายลอย MacBook บรรทัดล่าง' },
      { path: 'whyTitle', label: 'หัวข้อแถบ "ทำไมต้องเลือกเรา?"' },
      { path: 'whyDescription', label: 'คำอธิบายใต้หัวข้อ "ทำไมต้องเลือกเรา?"', multiline: true },
      { path: 'whyCta', label: 'ข้อความบนปุ่มสีขาว (ด้านขวา)' },
      { path: 'whySubCta', label: 'ข้อความเล็กใต้ปุ่มสีขาว' },
    ],
    arrayGroups: [
      {
        arrayKey: 'steps',
        groupLabel: 'การ์ดขั้นตอนการทำงานทั้ง 4 ระยะ',
        itemPrefix: 'ขั้นตอนที่',
        itemFields: [
          { key: 'title', label: 'ชื่อขั้นตอน' },
          { key: 'description', label: 'คำอธิบายขั้นตอน', multiline: true },
          { key: 'deliverable', label: 'สิ่งที่ส่งมอบ (ป้ายดำท้ายการ์ด)' },
        ],
      },
      {
        arrayKey: 'whyItems',
        groupLabel: 'จุดเด่นการันตี 3 ข้อ (แถบ "ทำไมต้องเลือกเรา?")',
        itemPrefix: 'จุดเด่นที่',
        itemFields: [
          { key: 'title', label: 'หัวข้อหลัก' },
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
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซน (ข้อความปกติ)' },
      { path: 'headingHighlight', label: 'หัวข้อโซน (ตัวหนา)' },
      { path: 'contactLinkText', label: 'ข้อความลิงก์ "มีคำถามเพิ่มเติม?"' },
    ],
  },
  {
    key: 'contactFooter',
    num: '08',
    title: 'โซนฟอร์มติดต่อ & ท้ายเว็บ (Contact & Footer)',
    subtitle: 'หัวข้อฟอร์มขอใบเสนอราคา, การ์ด LINE/โทร, ปุ่มส่งฟอร์ม และข้อความ Footer',
    fields: [
      { path: 'headingLead', label: 'หัวข้อโซนติดต่อ (ข้อความปกติ)' },
      { path: 'headingHighlight', label: 'หัวข้อโซนติดต่อ (ตัวหนา)' },
      { path: 'ndaTitle', label: 'หัวข้อรับรองความลับ (NDA)' },
      { path: 'ndaSubtitle', label: 'คำอธิบายใต้หัวข้อ NDA' },
      { path: 'lineCardTitle', label: 'หัวข้อการ์ด LINE Official' },
      { path: 'lineCardCta', label: 'ปุ่มเปิดแชท LINE OA' },
      { path: 'phoneCardTitle', label: 'หัวข้อการ์ดโทรปรึกษา' },
      { path: 'phoneCardCta', label: 'ปุ่มโทรออก' },
      { path: 'submitButtonText', label: 'ข้อความปุ่มส่งฟอร์มขอใบเสนอราคา' },
      { path: 'formFootnote', label: 'ข้อความหมายเหตุใต้ปุ่มส่งฟอร์ม', multiline: true },
      { path: 'footerDescription', label: 'คำอธิบายบริษัทในท้ายเว็บ (Footer)', multiline: true },
      { path: 'footerTagline', label: 'แถบข้อความสรุปภาษาอังกฤษท้ายเว็บ' },
    ],
  },
];

export function AdminPageCopyEditor({ onNotify }) {
  const { pageCopy, refreshSiteSettings } = useSiteSettings();
  const [draft, setDraft] = useState(() => structuredCloneSafe(pageCopy));
  const [searchQuery, setSearchQuery] = useState('');
  const [openZones, setOpenZones] = useState(() => ({ hero: true, navbar: false }));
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

  const resetZone = (zoneKey) => {
    setDraft((prev) => ({
      ...prev,
      [zoneKey]: structuredCloneSafe(DEFAULT_PAGE_COPY[zoneKey]),
    }));
    onNotify?.('success', 'คืนค่าข้อความเริ่มต้นของโซนนี้แล้ว (กดบันทึกเพื่ออัปเดตขึ้นหน้าเว็บ)');
  };

  const resetAll = () => {
    setDraft(structuredCloneSafe(DEFAULT_PAGE_COPY));
    onNotify?.('success', 'คืนค่าข้อความเริ่มต้นทั้งหมดแล้ว (กดบันทึกเพื่ออัปเดตขึ้นหน้าเว็บ)');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSetting('page_copy', draft);
      await refreshSiteSettings();
      onNotify?.('success', 'บันทึกข้อความหน้าเว็บทั้งหมดเรียบร้อยแล้ว อัปเดตขึ้นหน้าเว็บจริงทันทีค่ะ');
    } catch (err) {
      onNotify?.('error', `บันทึกข้อความไม่สำเร็จ: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const inputClass =
    'w-full rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:outline-none transition-colors';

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

      {/* 8 Collapsible Homepage Zones */}
      <div className="space-y-3">
        {ZONES.map((zone) => {
          const zoneData = draft[zone.key] || {};

          // Filter simple fields when searching
          const matchingFields = (zone.fields || []).filter((f) => {
            if (!q) return true;
            const currentVal = String(zoneData[f.path] || '').toLowerCase();
            return (
              f.label.toLowerCase().includes(q) ||
              currentVal.includes(q) ||
              zone.title.toLowerCase().includes(q)
            );
          });

          // Filter array groups when searching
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
                    <h3 className="text-sm font-bold text-[#161616] truncate">{zone.title}</h3>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {matchingFields.map((field) => (
                        <div
                          key={field.path}
                          className={field.multiline ? 'md:col-span-2' : ''}
                        >
                          <label className="block text-xs font-semibold text-[#161616] mb-1.5">
                            {field.label}
                          </label>
                          {field.multiline ? (
                            <textarea
                              rows={2}
                              value={zoneData[field.path] || ''}
                              onChange={(e) =>
                                updateSimpleField(zone.key, field.path, e.target.value)
                              }
                              className={inputClass}
                            />
                          ) : (
                            <input
                              type="text"
                              value={zoneData[field.path] || ''}
                              onChange={(e) =>
                                updateSimpleField(zone.key, field.path, e.target.value)
                              }
                              className={inputClass}
                            />
                          )}
                        </div>
                      ))}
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {group.matchedIndexes.map(({ item, idx }) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 space-y-3"
                          >
                            <p className="font-mono text-[11px] font-bold text-[#161616]">
                              {group.itemPrefix} 0{idx + 1}
                            </p>
                            {group.itemFields.map((sf) => (
                              <div key={sf.key}>
                                <label className="block text-[11px] font-semibold text-[#505050] mb-1">
                                  {sf.label}
                                </label>
                                {sf.multiline ? (
                                  <textarea
                                    rows={2}
                                    value={item?.[sf.key] || ''}
                                    onChange={(e) =>
                                      updateArrayField(
                                        zone.key,
                                        group.arrayKey,
                                        idx,
                                        sf.key,
                                        e.target.value
                                      )
                                    }
                                    className={inputClass}
                                  />
                                ) : (
                                  <input
                                    type="text"
                                    value={item?.[sf.key] || ''}
                                    onChange={(e) =>
                                      updateArrayField(
                                        zone.key,
                                        group.arrayKey,
                                        idx,
                                        sf.key,
                                        e.target.value
                                      )
                                    }
                                    className={inputClass}
                                  />
                                )}
                              </div>
                            ))}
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
