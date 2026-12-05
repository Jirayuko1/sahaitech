import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Layers,
  HelpCircle,
  ShieldCheck,
  Save,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  RotateCcw,
  Loader2,
  AlertCircle,
  QrCode,
  UserPlus,
  Type,
} from 'lucide-react';
import { BUDGET_OPTIONS } from '../data/portfolioData';
import { AdminPageCopyEditor } from './AdminPageCopyEditor';
import {
  DEFAULT_SITE_SETTINGS,
  saveSiteSetting,
  uploadBrandQrImage,
  fetchAdminUsers,
  addAdminUser,
  removeAdminUser,
} from '../services/siteSettingsService';
import { useSiteSettings } from '../context/SiteSettingsContext';

export function AdminSettingsPanel({ currentAdminEmail = '', onNotify }) {
  const {
    brandConfig,
    servicePackages,
    faqItems,
    settingsError,
    refreshSiteSettings,
  } = useSiteSettings();

  const [subTab, setSubTab] = useState('copy'); // 'copy' | 'brand' | 'packages' | 'faqs' | 'team'

  // Editable drafts
  const [brandDraft, setBrandDraft] = useState(() => ({ ...brandConfig }));
  const [packagesDraft, setPackagesDraft] = useState(() =>
    servicePackages.map((p) => ({ ...p, features: [...(p.features || [])] }))
  );
  const [faqsDraft, setFaqsDraft] = useState(() => faqItems.map((f) => ({ ...f })));

  // Upload & Save loading states
  const [uploadingQr, setUploadingQr] = useState(false);
  const [savingBrand, setSavingBrand] = useState(false);
  const [savingPackages, setSavingPackages] = useState(false);
  const [savingFaqs, setSavingFaqs] = useState(false);
  const qrInputRef = useRef(null);

  // Team Admin Users state
  const [adminUsers, setAdminUsers] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(false);
  const [teamError, setTeamError] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [removingEmail, setRemovingEmail] = useState(null);

  useEffect(() => {
    setBrandDraft({ ...brandConfig });
  }, [brandConfig]);

  useEffect(() => {
    setPackagesDraft(
      servicePackages.map((p) => ({ ...p, features: [...(p.features || [])] }))
    );
  }, [servicePackages]);

  useEffect(() => {
    setFaqsDraft(faqItems.map((f) => ({ ...f })));
  }, [faqItems]);

  const loadTeam = async () => {
    setLoadingTeam(true);
    setTeamError('');
    try {
      const list = await fetchAdminUsers();
      setAdminUsers(list);
    } catch (err) {
      setTeamError(err.message || 'ไม่สามารถโหลดรายชื่อแอดมินได้');
    } finally {
      setLoadingTeam(false);
    }
  };

  useEffect(() => {
    if (subTab === 'team') {
      loadTeam();
    }
  }, [subTab]);

  /* ==================== BRAND HANDLERS ==================== */
  const handleUploadQr = async (file) => {
    if (!file) return;
    setUploadingQr(true);
    try {
      const publicUrl = await uploadBrandQrImage(file);
      setBrandDraft((prev) => ({ ...prev, lineQrImage: publicUrl }));
      onNotify?.('success', 'อัปโหลดรูป QR Code LINE OA เรียบร้อยแล้ว (อย่าลืมกดบันทึก)');
    } catch (err) {
      onNotify?.('error', `อัปโหลดรูป QR ไม่สำเร็จ: ${err.message}`);
    } finally {
      setUploadingQr(false);
    }
  };

  const handleSaveBrand = async (e) => {
    e.preventDefault();
    setSavingBrand(true);
    try {
      const cleanBrand = {
        ...brandDraft,
        email: String(brandDraft.email || '').trim(),
        mobile: String(brandDraft.mobile || '').trim(),
        lineId: String(brandDraft.lineId || '').trim(),
        lineUrl: String(brandDraft.lineUrl || '').trim(),
        lineQrImage: String(brandDraft.lineQrImage || '').trim(),
        location: String(brandDraft.location || '').trim(),
        workingHours: String(brandDraft.workingHours || '').trim(),
        responseSla: String(brandDraft.responseSla || '').trim(),
      };
      await saveSiteSetting('brand', cleanBrand);
      await refreshSiteSettings();
      onNotify?.('success', 'บันทึกข้อมูลติดต่อและ QR LINE OA ขึ้นหน้าเว็บเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `บันทึกข้อมูลติดต่อไม่สำเร็จ: ${err.message}`);
    } finally {
      setSavingBrand(false);
    }
  };

  /* ==================== PACKAGES HANDLERS ==================== */
  const updatePackageField = (pkgIdx, field, value) => {
    setPackagesDraft((prev) =>
      prev.map((pkg, idx) => (idx === pkgIdx ? { ...pkg, [field]: value } : pkg))
    );
  };

  const setPopularPackage = (pkgIdx) => {
    setPackagesDraft((prev) =>
      prev.map((pkg, idx) => ({
        ...pkg,
        popular: idx === pkgIdx,
        popularLabel: idx === pkgIdx ? pkg.popularLabel || 'ยอดนิยม' : pkg.popularLabel,
      }))
    );
  };

  const updatePackageFeature = (pkgIdx, featIdx, value) => {
    setPackagesDraft((prev) =>
      prev.map((pkg, idx) => {
        if (idx !== pkgIdx) return pkg;
        const nextFeatures = [...pkg.features];
        nextFeatures[featIdx] = value;
        return { ...pkg, features: nextFeatures };
      })
    );
  };

  const addPackageFeature = (pkgIdx) => {
    setPackagesDraft((prev) =>
      prev.map((pkg, idx) =>
        idx === pkgIdx ? { ...pkg, features: [...pkg.features, ''] } : pkg
      )
    );
  };

  const removePackageFeature = (pkgIdx, featIdx) => {
    setPackagesDraft((prev) =>
      prev.map((pkg, idx) =>
        idx === pkgIdx
          ? { ...pkg, features: pkg.features.filter((_, i) => i !== featIdx) }
          : pkg
      )
    );
  };

  const handleSavePackages = async (e) => {
    e.preventDefault();
    setSavingPackages(true);
    try {
      const cleaned = packagesDraft.map((pkg) => ({
        ...pkg,
        name: String(pkg.name || '').trim(),
        formValue: String(pkg.name || pkg.formValue || '').trim(),
        bestFor: String(pkg.bestFor || '').trim(),
        subtitle: String(pkg.subtitle || '').trim(),
        startingPrice: String(pkg.startingPrice || '').trim(),
        unit: String(pkg.unit || 'บาท').trim(),
        duration: String(pkg.duration || '').trim(),
        features: (pkg.features || []).map((f) => String(f).trim()).filter(Boolean),
      }));
      await saveSiteSetting('packages', cleaned);
      await refreshSiteSettings();
      onNotify?.('success', 'บันทึกแพ็กเกจและราคาเริ่มต้นขึ้นหน้าเว็บเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `บันทึกแพ็กเกจไม่สำเร็จ: ${err.message}`);
    } finally {
      setSavingPackages(false);
    }
  };

  /* ==================== FAQ HANDLERS ==================== */
  const updateFaq = (idx, field, value) => {
    setFaqsDraft((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const addFaq = () => {
    setFaqsDraft((prev) => [...prev, { question: '', answer: '' }]);
  };

  const removeFaq = (idx) => {
    setFaqsDraft((prev) => prev.filter((_, i) => i !== idx));
  };

  const moveFaq = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= faqsDraft.length) return;
    setFaqsDraft((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleSaveFaqs = async (e) => {
    e.preventDefault();
    setSavingFaqs(true);
    try {
      const cleaned = faqsDraft
        .map((item) => ({
          question: String(item.question || '').trim(),
          answer: String(item.answer || '').trim(),
        }))
        .filter((item) => item.question && item.answer);

      if (cleaned.length === 0) {
        onNotify?.('error', 'กรุณามีคำถามอย่างน้อย 1 ข้อ');
        setSavingFaqs(false);
        return;
      }

      await saveSiteSetting('faqs', cleaned);
      await refreshSiteSettings();
      onNotify?.('success', 'บันทึกคำถามที่พบบ่อย (FAQ) ขึ้นหน้าเว็บเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `บันทึก FAQ ไม่สำเร็จ: ${err.message}`);
    } finally {
      setSavingFaqs(false);
    }
  };

  /* ==================== TEAM HANDLERS ==================== */
  const handleAddAdmin = async (e) => {
    e.preventDefault();
    if (!newAdminEmail.trim() || addingAdmin) return;
    setAddingAdmin(true);
    try {
      await addAdminUser(newAdminEmail);
      setNewAdminEmail('');
      await loadTeam();
      onNotify?.('success', 'เพิ่มสิทธิ์แอดมินเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `เพิ่มแอดมินไม่สำเร็จ: ${err.message}`);
    } finally {
      setAddingAdmin(false);
    }
  };

  const handleRemoveAdmin = async (email) => {
    setRemovingEmail(email);
    try {
      await removeAdminUser(email);
      await loadTeam();
      onNotify?.('success', `ถอดสิทธิ์แอดมินของ ${email} เรียบร้อยแล้ว`);
    } catch (err) {
      onNotify?.('error', `ถอดสิทธิ์ไม่สำเร็จ: ${err.message}`);
    } finally {
      setRemovingEmail(null);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:outline-none transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#161616] mb-1.5';

  const SUB_TABS = [
    { key: 'copy', label: 'ข้อความทั้งหน้าเว็บ', icon: Type },
    { key: 'brand', label: 'ข้อมูลติดต่อ & QR LINE', icon: Phone },
    { key: 'packages', label: 'แพ็กเกจ & ราคา', icon: Layers },
    { key: 'faqs', label: 'คำถามที่พบบ่อย (FAQ)', icon: HelpCircle },
    { key: 'team', label: 'ทีมแอดมิน', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-5">
      {/* Missing Table Warning */}
      {settingsError && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">ยังไม่ได้รันไฟล์ SQL ของระบบตั้งค่าเว็บ (เฟส 3)</p>
            <p className="text-amber-800 leading-relaxed">
              นำไฟล์ <code className="font-mono font-semibold">supabase/phase3_settings.sql</code>{' '}
              ไปกด Run ใน Supabase SQL Editor ก่อนกดบันทึกค่ะ ({settingsError})
            </p>
          </div>
        </div>
      )}

      {/* Sub-Tabs Strip */}
      <div className="flex items-center gap-2 overflow-x-auto thin-scroll pb-1">
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSubTab(tab.key)}
              className={`shrink-0 h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center gap-2 transition-colors ${
                active
                  ? 'bg-[#161616] border-[#161616] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#505050] hover:border-[#161616] hover:text-[#161616]'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-blue-400' : 'text-[#878787]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================== SUB-TAB 0: ALL PAGE COPY EDITOR ===================== */}
      {subTab === 'copy' && <AdminPageCopyEditor onNotify={onNotify} />}

      {/* ===================== SUB-TAB 1: BRAND & QR LINE ===================== */}
      {subTab === 'brand' && (
        <form onSubmit={handleSaveBrand} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E5E5] p-5 sm:p-6 space-y-4">
            <div className="pb-3 border-b border-[#EBEBEB]">
              <h2 className="text-sm font-bold text-[#161616]">
                ช่องทางติดต่อหลักของแบรนด์ (อัปเดตทั้งเว็บอัตโนมัติ)
              </h2>
              <p className="text-xs text-[#666666] mt-0.5">
                ใช้ร่วมกันใน Navbar, โซนติดต่อ, ท้ายเว็บ (Footer), หน้าต่าง LINE, แชท และหน้าติดตามงานลูกค้า
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>เบอร์โทรศัพท์ติดต่อหลัก</label>
                <input
                  type="text"
                  value={brandDraft.mobile || ''}
                  onChange={(e) => setBrandDraft({ ...brandDraft, mobile: e.target.value })}
                  placeholder="091-928-1756"
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label className={labelClass}>อีเมลติดต่อหลัก</label>
                <input
                  type="email"
                  value={brandDraft.email || ''}
                  onChange={(e) => setBrandDraft({ ...brandDraft, email: e.target.value })}
                  placeholder="contact@sahaitech.com"
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>LINE Official ID</label>
                <input
                  type="text"
                  value={brandDraft.lineId || ''}
                  onChange={(e) => setBrandDraft({ ...brandDraft, lineId: e.target.value })}
                  placeholder="@sahaitech"
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label className={labelClass}>ลิงก์เพิ่มเพื่อน LINE OA</label>
                <input
                  type="url"
                  value={brandDraft.lineUrl || ''}
                  onChange={(e) => setBrandDraft({ ...brandDraft, lineUrl: e.target.value })}
                  placeholder="https://line.me/R/ti/p/@sahaitech"
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>เวลาทำการ</label>
                <input
                  type="text"
                  value={brandDraft.workingHours || ''}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, workingHours: e.target.value })
                  }
                  placeholder="จันทร์ – เสาร์ 09:00 – 18:30 น."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>ข้อความรับประกันเวลาตอบกลับ</label>
                <input
                  type="text"
                  value={brandDraft.responseSla || ''}
                  onChange={(e) =>
                    setBrandDraft({ ...brandDraft, responseSla: e.target.value })
                  }
                  placeholder="ตอบกลับและประเมินราคาเบื้องต้นภายใน 24 ชม."
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>ที่ตั้ง / พื้นที่ให้บริการ (แสดงท้ายเว็บ)</label>
              <input
                type="text"
                value={brandDraft.location || ''}
                onChange={(e) => setBrandDraft({ ...brandDraft, location: e.target.value })}
                placeholder="กรุงเทพมหานคร (รับพัฒนาและดูแลลูกค้าทั่วประเทศ)"
                className={inputClass}
              />
            </div>

            <div className="pt-3 border-t border-[#EBEBEB] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setBrandDraft({ ...DEFAULT_SITE_SETTINGS.brand })}
                className="h-10 px-3.5 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-xs font-semibold text-[#505050] hover:text-[#161616] inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>คืนค่าเริ่มต้น</span>
              </button>

              <button
                type="submit"
                disabled={savingBrand || uploadingQr}
                className="h-10 px-5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                {savingBrand ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังบันทึก...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>บันทึกข้อมูลติดต่อ</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 5 Cols: LINE OA QR Code Uploader */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E5E5] p-5 sm:p-6 space-y-4">
            <div className="pb-3 border-b border-[#EBEBEB]">
              <h2 className="text-sm font-bold text-[#161616] inline-flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#2563EB]" />
                <span>รูป QR Code ของ LINE OA</span>
              </h2>
              <p className="text-xs text-[#666666] mt-0.5">
                เมื่ออัปโหลดแล้ว ปุ่มบนหน้าเว็บจะเปลี่ยนเป็น &ldquo;ดู QR Code&rdquo; ให้ลูกค้าสแกนเพิ่มเพื่อนได้ทันที
              </p>
            </div>

            <div className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-5 flex flex-col items-center justify-center gap-3 min-h-[220px]">
              {brandDraft.lineQrImage ? (
                <img
                  src={brandDraft.lineQrImage}
                  alt="QR Code LINE OA"
                  className="w-44 h-44 object-contain rounded-lg bg-white p-2 border border-[#E5E5E5]"
                />
              ) : (
                <div className="text-center space-y-1.5 text-[#878787]">
                  <QrCode className="w-10 h-10 mx-auto opacity-40" />
                  <p className="text-xs">ยังไม่ได้อัปโหลดรูป QR Code</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={qrInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUploadQr(file);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                disabled={uploadingQr}
                onClick={() => qrInputRef.current?.click()}
                className="flex-1 h-10 px-4 rounded-lg bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {uploadingQr ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังอัปโหลด...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" />
                    <span>อัปโหลดรูป QR Code</span>
                  </>
                )}
              </button>

              {brandDraft.lineQrImage && (
                <button
                  type="button"
                  onClick={() => setBrandDraft({ ...brandDraft, lineQrImage: '' })}
                  className="h-10 px-3.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-semibold"
                >
                  ลบรูป QR
                </button>
              )}
            </div>

            <input
              type="text"
              value={brandDraft.lineQrImage || ''}
              onChange={(e) => setBrandDraft({ ...brandDraft, lineQrImage: e.target.value })}
              placeholder="หรือวาง URL รูป QR Code..."
              className={`${inputClass} font-mono text-xs`}
            />
          </div>
        </form>
      )}

      {/* ===================== SUB-TAB 2: SERVICE PACKAGES ===================== */}
      {subTab === 'packages' && (
        <form onSubmit={handleSavePackages} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5E5E5] px-5 py-3.5">
            <p className="text-xs sm:text-sm text-[#505050]">
              ปรับแก้ราคา ชื่อแพ็กเกจ รายการฟีเจอร์ และป้าย <strong className="text-[#161616]">แนะนำยอดนิยม</strong> ได้ทันที
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPackagesDraft(
                    DEFAULT_SITE_SETTINGS.packages.map((p) => ({
                      ...p,
                      features: [...p.features],
                    }))
                  )
                }
                className="h-9 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-xs font-semibold text-[#505050] inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>คืนค่าเริ่มต้น</span>
              </button>
              <button
                type="submit"
                disabled={savingPackages}
                className="h-9 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {savingPackages ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังบันทึก...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>บันทึกแพ็กเกจทั้งหมด</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {packagesDraft.map((pkg, pkgIdx) => (
              <div
                key={pkg.id || pkgIdx}
                className={`rounded-2xl bg-white border p-5 sm:p-6 space-y-4 ${
                  pkg.popular ? 'border-[#2563EB] ring-1 ring-[#2563EB]/30' : 'border-[#E5E5E5]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EBEBEB]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#161616] text-white">
                      แพ็กเกจ 0{pkgIdx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-[#161616]">{pkg.name}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPopularPackage(pkgIdx)}
                    className={`h-8 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      pkg.popular
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#505050] border border-[#E2E2E2]'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${pkg.popular ? 'fill-current' : ''}`} />
                    <span>{pkg.popular ? 'แนะนำยอดนิยม (เลือกอยู่)' : 'ตั้งเป็นแนะนำยอดนิยม'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  <div className="sm:col-span-5">
                    <label className={labelClass}>ชื่อแพ็กเกจ</label>
                    <input
                      type="text"
                      value={pkg.name}
                      onChange={(e) => updatePackageField(pkgIdx, 'name', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>ราคาเริ่มต้น (เช่น 15,000)</label>
                    <input
                      type="text"
                      value={pkg.startingPrice}
                      onChange={(e) =>
                        updatePackageField(pkgIdx, 'startingPrice', e.target.value)
                      }
                      className={`${inputClass} font-mono font-semibold`}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className={labelClass}>ระยะเวลาพัฒนา</label>
                    <input
                      type="text"
                      value={pkg.duration}
                      onChange={(e) => updatePackageField(pkgIdx, 'duration', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className={labelClass}>เหมาะสำหรับ (บรรทัดใต้ชื่อ)</label>
                    <input
                      type="text"
                      value={pkg.bestFor}
                      onChange={(e) => updatePackageField(pkgIdx, 'bestFor', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>ช่วงงบประมาณอัตโนมัติในฟอร์มขอราคา</label>
                    <select
                      value={pkg.recommendedBudget}
                      onChange={(e) =>
                        updatePackageField(pkgIdx, 'recommendedBudget', e.target.value)
                      }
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
                  <label className={labelClass}>คำอธิบายสรุปแพ็กเกจ</label>
                  <textarea
                    rows={2}
                    value={pkg.subtitle}
                    onChange={(e) => updatePackageField(pkgIdx, 'subtitle', e.target.value)}
                    className={inputClass}
                  />
                </div>

                {/* Feature Checklist Editor */}
                <div className="pt-2 border-t border-[#F0F0F0] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#161616]">
                      รายการฟีเจอร์ที่ได้รับ ({pkg.features.length} ข้อ)
                    </label>
                    <button
                      type="button"
                      onClick={() => addPackageFeature(pkgIdx)}
                      className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>เพิ่มฟีเจอร์</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {pkg.features.map((feat, featIdx) => (
                      <div key={featIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={feat}
                          onChange={(e) =>
                            updatePackageFeature(pkgIdx, featIdx, e.target.value)
                          }
                          placeholder="รายละเอียดฟีเจอร์..."
                          className={inputClass}
                        />
                        <button
                          type="button"
                          onClick={() => removePackageFeature(pkgIdx, featIdx)}
                          aria-label="ลบฟีเจอร์นี้"
                          className="w-9 h-9 rounded-lg border border-[#E5E5E5] hover:border-rose-300 hover:bg-rose-50 text-[#878787] hover:text-rose-600 inline-flex items-center justify-center shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </form>
      )}

      {/* ===================== SUB-TAB 3: FAQ MANAGER ===================== */}
      {subTab === 'faqs' && (
        <form onSubmit={handleSaveFaqs} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#E5E5E5] px-5 py-3.5">
            <button
              type="button"
              onClick={addFaq}
              className="h-9 px-3.5 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มคำถามใหม่</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setFaqsDraft(DEFAULT_SITE_SETTINGS.faqs.map((f) => ({ ...f })))
                }
                className="h-9 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-xs font-semibold text-[#505050] inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>คืนค่าเริ่มต้น</span>
              </button>
              <button
                type="submit"
                disabled={savingFaqs}
                className="h-9 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {savingFaqs ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังบันทึก...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>บันทึก FAQ ทั้งหมด</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {faqsDraft.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E5E5E5] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#2563EB]">
                    FAQ #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveFaq(idx, -1)}
                      aria-label="เลื่อนขึ้น"
                      className="w-8 h-8 rounded-lg border border-[#E5E5E5] hover:border-[#161616] disabled:opacity-30 inline-flex items-center justify-center text-[#505050]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === faqsDraft.length - 1}
                      onClick={() => moveFaq(idx, 1)}
                      aria-label="เลื่อนลง"
                      className="w-8 h-8 rounded-lg border border-[#E5E5E5] hover:border-[#161616] disabled:opacity-30 inline-flex items-center justify-center text-[#505050]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFaq(idx)}
                      aria-label="ลบคำถามนี้"
                      className="w-8 h-8 rounded-lg border border-rose-200 hover:bg-rose-600 text-rose-600 hover:text-white inline-flex items-center justify-center transition-colors ml-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>คำถาม</label>
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                    placeholder="พิมพ์คำถามที่ลูกค้ามักถาม..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>คำตอบ</label>
                  <textarea
                    rows={3}
                    value={item.answer}
                    onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                    placeholder="พิมพ์คำตอบที่ชัดเจนและเข้าใจง่าย..."
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>
        </form>
      )}

      {/* ===================== SUB-TAB 4: TEAM ADMIN ACCESS ===================== */}
      {subTab === 'team' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#EBEBEB] flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#161616]">
                รายชื่อแอดมินที่มีสิทธิ์เข้าใช้งานหลังบ้าน ({adminUsers.length})
              </h2>
            </div>

            {teamError && (
              <div className="p-4 text-xs text-rose-700 bg-rose-50 border-b border-rose-200">
                {teamError}
              </div>
            )}

            {loadingTeam ? (
              <div className="p-8 flex items-center justify-center gap-2 text-xs text-[#666666]">
                <Loader2 className="w-4 h-4 animate-spin text-[#2563EB]" />
                <span>กำลังโหลดรายชื่อแอดมิน...</span>
              </div>
            ) : (
              <div className="divide-y divide-[#F0F0F0]">
                {adminUsers.map((admin) => {
                  const isSelf =
                    admin.email.toLowerCase() === currentAdminEmail.toLowerCase();
                  return (
                    <div
                      key={admin.email}
                      className="px-5 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#161616] truncate">
                            {admin.email}
                          </span>
                          {isSelf && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-semibold text-[#2563EB]">
                              บัญชีที่คุณใช้งานอยู่
                            </span>
                          )}
                        </div>
                        {admin.created_at && (
                          <p className="text-[11px] text-[#878787] mt-0.5">
                            เพิ่มเมื่อ{' '}
                            {new Date(admin.created_at).toLocaleDateString('th-TH', {
                              dateStyle: 'medium',
                            })}
                          </p>
                        )}
                      </div>

                      {!isSelf && (
                        <button
                          type="button"
                          disabled={removingEmail === admin.email}
                          onClick={() => handleRemoveAdmin(admin.email)}
                          className="h-8 px-3 rounded-lg border border-rose-200 hover:bg-rose-600 text-rose-600 hover:text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors shrink-0"
                        >
                          {removingEmail === admin.email ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                          <span>ถอดสิทธิ์</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <form
            onSubmit={handleAddAdmin}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E5E5] p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[#161616] inline-flex items-center gap-1.5">
                <UserPlus className="w-4 h-4 text-[#2563EB]" />
                <span>เพิ่มสิทธิ์แอดมินให้ทีมงาน</span>
              </h2>
              <p className="text-xs text-[#666666] leading-relaxed">
                เพิ่มอีเมลลงในรายการอนุญาตด้านล่าง จากนั้นอย่าลืมสร้างบัญชีและตั้งรหัสผ่านให้อีเมลนี้ใน{' '}
                <strong className="text-[#161616]">Supabase → Authentication → Users</strong> ด้วยนะคะ
              </p>
            </div>

            <div>
              <label htmlFor="new-admin-email" className={labelClass}>
                อีเมลของทีมงาน
              </label>
              <input
                id="new-admin-email"
                type="email"
                required
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="teammate@sahaitech.com"
                className={`${inputClass} font-mono`}
              />
            </div>

            <button
              type="submit"
              disabled={addingAdmin || !newAdminEmail.trim()}
              className="w-full h-10 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#CCCCCC] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              {addingAdmin ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>กำลังเพิ่มสิทธิ์...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>เพิ่มสิทธิ์แอดมิน</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
