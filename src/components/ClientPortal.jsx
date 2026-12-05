import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Lock,
  KeyRound,
  ExternalLink,
  CheckCircle2,
  CircleDot,
  Circle,
  Paperclip,
  Send,
  LogOut,
  FileText,
  Image as ImageIcon,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  User,
  FolderOpen,
  RefreshCw,
  Loader2,
  Download,
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Phone,
  Menu,
  Eye,
  EyeOff,
  CheckCheck,
  Globe,
  HelpCircle,
} from 'lucide-react';
import { BRAND_CONFIG, CASE_STUDIES } from '../data/portfolioData';
import { BrandMark } from './BrandMark';
import {
  loginClientPortal,
  postClientPortalComment,
} from '../services/portalService';

const STORAGE_KEY_PREFIX = 'sahaitech_portal_timeline_v1_';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getPhaseStatusText(status) {
  if (status === 'completed') return 'เสร็จเรียบร้อย';
  if (status === 'in_progress') return 'กำลังดำเนินการ';
  return 'รอดำเนินการ';
}

export function ClientPortal({
  mode = 'modal',
  isOpen,
  onClose,
  onOpenStagingDemo,
  onOpenFullPage,
  suspendEscape = false,
}) {
  const [projectIdInput, setProjectIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeProject, setActiveProject] = useState(null);
  const [activePin, setActivePin] = useState('');
  const [portalSource, setPortalSource] = useState('supabase');
  const [timeline, setTimeline] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'updates' | 'files'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [commentText, setCommentText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedRawFile, setSelectedRawFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProj = params.get('project');
    if (paramProj && paramProj.trim()) {
      setProjectIdInput(paramProj.trim().toUpperCase());
    }
  }, []);

  useEffect(() => {
    if (mode !== 'modal' || !isOpen || suspendEscape) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, isOpen, suspendEscape, onClose]);

  if (mode === 'modal' && !isOpen) return null;

  const handleFillSampleCredentials = (id = 'SHT-2026', pin = '1234') => {
    setProjectIdInput(id);
    setPinInput(pin);
    setLoginError('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (loggingIn) return;
    const normalizedId = projectIdInput.trim().toUpperCase();
    const normalizedPin = pinInput.trim();

    setLoginError('');
    setLoggingIn(true);
    try {
      const result = await loginClientPortal(normalizedId, normalizedPin);
      setActiveProject(result.project);
      setActivePin(normalizedPin);
      setPortalSource(result.source);
      setActiveTab('overview');

      if (result.source === 'demo-local') {
        try {
          const saved = localStorage.getItem(
            `${STORAGE_KEY_PREFIX}${result.project.projectId}`
          );
          setTimeline(saved ? JSON.parse(saved) : result.entries);
        } catch {
          setTimeline(result.entries);
        }
      } else {
        setTimeline(result.entries);
      }
    } catch (err) {
      setLoginError(
        err.message ||
          'ไม่พบรหัสโครงการหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง'
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleRefreshProject = async () => {
    if (!activeProject || !activePin || portalSource !== 'supabase') return;
    setRefreshing(true);
    try {
      const result = await loginClientPortal(activeProject.projectId, activePin);
      setActiveProject(result.project);
      setTimeline(result.entries);
    } catch {
      // Keep current view on temporary network glitch
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = () => {
    setActiveProject(null);
    setActivePin('');
    setTimeline([]);
    setCommentText('');
    setSelectedFile(null);
    setSelectedRawFile(null);
    setFileError('');
    setPostError('');
    setLinkCopied(false);
    setMobileMenuOpen(false);
  };

  const handleCopyProjectLink = async () => {
    if (!activeProject) return;
    const url = `${window.location.origin}/track?project=${encodeURIComponent(
      activeProject.projectId
    )}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const area = document.createElement('textarea');
        area.value = url;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(false);
    }
  };

  const handleFileChange = (e) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError('ขนาดไฟล์แนบต้องไม่เกิน 10 MB');
      e.target.value = '';
      return;
    }

    setSelectedRawFile(file);

    const isImage = file.type.startsWith('image/');
    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedFile({
          name: file.name,
          size: file.size,
          type: file.type,
          isImage: true,
          previewUrl: typeof reader.result === 'string' ? reader.result : null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile({
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        isImage: false,
        previewUrl: null,
      });
    }
  };

  const handleRemoveSelectedFile = () => {
    setSelectedFile(null);
    setSelectedRawFile(null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!activeProject || posting) return;
    const trimmed = commentText.trim();
    if (!trimmed && !selectedRawFile) return;

    setPostError('');
    setPosting(true);
    try {
      const newEntry = await postClientPortalComment({
        project: activeProject,
        pin: activePin,
        description: trimmed,
        file: selectedRawFile,
        source: portalSource,
      });

      const nextTimeline = [newEntry, ...timeline];
      setTimeline(nextTimeline);

      if (portalSource === 'demo-local') {
        try {
          const storable = nextTimeline.map((entry) => ({
            ...entry,
            attachment: entry.attachment
              ? {
                  ...entry.attachment,
                  previewUrl:
                    entry.attachment.previewUrl &&
                    entry.attachment.previewUrl.length < 350000
                      ? entry.attachment.previewUrl
                      : null,
                }
              : null,
          }));
          localStorage.setItem(
            `${STORAGE_KEY_PREFIX}${activeProject.projectId}`,
            JSON.stringify(storable)
          );
        } catch {
          // Ignore quota errors
        }
      }

      setCommentText('');
      handleRemoveSelectedFile();
      setPostSuccess(true);
      setTimeout(() => setPostSuccess(false), 4000);
    } catch (err) {
      setPostError(err.message || 'ส่งข้อความไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setPosting(false);
    }
  };

  const handleResetDemoTimeline = () => {
    if (!activeProject || portalSource !== 'demo-local') return;
    setTimeline(activeProject.initialTimeline || []);
    try {
      localStorage.removeItem(`${STORAGE_KEY_PREFIX}${activeProject.projectId}`);
    } catch {
      // ignore
    }
  };

  const hasBuiltInStagingDemo =
    activeProject &&
    ['stock', 'kiosk', 'clinic', 'classroom'].includes(activeProject.stagingDemoType);

  const hasPreviewSystem = Boolean(activeProject?.stagingUrl || hasBuiltInStagingDemo);

  const handleLaunchStaging = () => {
    if (!activeProject) return;
    if (activeProject.stagingUrl) {
      window.open(activeProject.stagingUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (hasBuiltInStagingDemo) {
      const matchedStudy =
        CASE_STUDIES.find((c) => c.demoType === activeProject.stagingDemoType) ||
        CASE_STUDIES[0];
      onOpenStagingDemo({
        ...matchedStudy,
        title: `ระบบตัวอย่าง: ${activeProject.projectName}`,
      });
    }
  };

  const handleSelectNav = (tabKey) => {
    setActiveTab(tabKey);
    setMobileMenuOpen(false);
  };

  const attachmentEntries = timeline.filter((entry) => Boolean(entry.attachment));

  // ===================== LOGIN VIEW (DARK EXECUTIVE — MATCHES /admin) =====================
  if (!activeProject) {
    const loginCard = (
      <div className="max-w-md w-full rounded-2xl bg-[#1D1D1D] border border-white/[0.12] p-6 sm:p-8 shadow-[0_28px_64px_rgba(0,0,0,0.45)] space-y-6 text-white">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/35 text-blue-400 flex items-center justify-center mx-auto">
            <KeyRound className="w-5 h-5" />
          </div>
          <h1 className="font-hero-thai text-xl sm:text-2xl font-bold text-white">
            ตรวจสอบความคืบหน้างานของคุณ
          </h1>
          <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
            กรอกรหัสโครงการและรหัสผ่าน 4 หลักที่ได้รับจากทีมงาน SahaiTech
          </p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="portal-project-id"
              className="block text-xs font-semibold text-white/90 mb-1.5"
            >
              รหัสโครงการ
            </label>
            <input
              id="portal-project-id"
              type="text"
              required
              value={projectIdInput}
              onChange={(e) => setProjectIdInput(e.target.value)}
              placeholder="เช่น SHT-2026-01"
              className="w-full rounded-lg border border-white/[0.16] bg-[#252525] px-4 py-3 font-mono text-base sm:text-sm font-semibold uppercase text-white placeholder:text-[#737373] focus:border-white/50 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="portal-pin"
              className="block text-xs font-semibold text-white/90 mb-1.5"
            >
              รหัสผ่านส่วนตัว (PIN 4 หลัก)
            </label>
            <div className="relative">
              <input
                id="portal-pin"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={6}
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="กรอกตัวเลข 4 หลัก"
                className="w-full rounded-lg border border-white/[0.16] bg-[#252525] px-4 py-3 pr-11 font-mono text-base sm:text-sm tracking-[0.25em] font-semibold text-white placeholder:tracking-normal placeholder:font-sans placeholder:font-normal placeholder:text-[#737373] focus:border-white/50 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-[#A3A3A3] hover:text-white"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {loginError && (
            <p className="text-xs text-rose-200 bg-rose-500/15 border border-rose-400/30 rounded-lg px-3.5 py-2.5 leading-relaxed">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full min-h-[48px] px-5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#3B3B3B] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            {loggingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>กำลังเปิดพื้นที่โครงการ...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>เปิดดูความคืบหน้าโครงการ</span>
              </>
            )}
          </button>
        </form>

        {/* Subtle Sample Project Preview */}
        <div className="pt-4 border-t border-white/[0.1] space-y-2.5">
          <p className="text-[11px] text-[#A3A3A3] text-center">
            ยังไม่มีโครงการ? ลองกดดูตัวอย่างหน้าติดตามงานได้ทันที
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillSampleCredentials('SHT-2026', '1234')}
              className="min-h-[38px] px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white text-xs font-medium transition-colors"
            >
              ตัวอย่างงานกำลังทำ (75%)
            </button>
            <button
              type="button"
              onClick={() => handleFillSampleCredentials('SHT-2027', '5678')}
              className="min-h-[38px] px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white text-xs font-medium transition-colors"
            >
              ตัวอย่างงานส่งมอบแล้ว (100%)
            </button>
          </div>
        </div>

        {/* Friendly Non-Tech Help Footer */}
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#A3A3A3] inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>ลืมรหัสเข้าใช้งาน?</span>
          </span>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${BRAND_CONFIG.mobile.replace(/[^0-9+]/g, '')}`}
              className="text-white hover:text-blue-400 font-medium transition-colors"
            >
              โทร {BRAND_CONFIG.mobile}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={BRAND_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              ทัก LINE
            </a>
          </div>
        </div>
      </div>
    );

    if (mode === 'page') {
      return (
        <div className="min-h-screen bg-[#161616] text-white flex flex-col justify-between p-4 sm:p-6">
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-sm font-bold text-white"
            >
              <BrandMark size={26} />
              <div className="text-left">
                <p className="leading-tight">
                  Sahai<span className="text-blue-400">Tech</span>
                </p>
                <p className="text-[10px] font-normal text-[#878787]">ศูนย์ติดตามงานลูกค้า</p>
              </div>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/[0.16] hover:border-white text-xs font-medium text-[#D4D4D4] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>กลับหน้าหลัก</span>
            </button>
          </div>

          <div className="my-auto py-8 flex justify-center">{loginCard}</div>

          <p className="text-center text-[11px] text-[#737373]">
            พื้นที่ส่วนตัวสำหรับลูกค้า SahaiTech · ข้อมูลโครงการถูกเก็บรักษาเป็นความลับเฉพาะผู้มีรหัสผ่านเท่านั้น
          </p>
        </div>
      );
    }

    return (
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="ศูนย์ติดตามงานลูกค้า SahaiTech"
        onClick={onClose}
      >
        <div
          className="relative w-full sm:max-w-md max-h-[92dvh] overflow-y-auto thin-scroll rounded-t-2xl sm:rounded-2xl bg-[#1D1D1D] border border-white/[0.12] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-5 py-3.5 bg-[#161616] border-b border-white/[0.08] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BrandMark size={22} />
              <span className="text-xs font-semibold text-white">ศูนย์ติดตามงานลูกค้า</span>
            </div>
            <div className="flex items-center gap-1.5">
              {onOpenFullPage && (
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="h-8 px-2.5 rounded-lg border border-white/[0.14] hover:border-white text-[11px] text-[#D4D4D4] hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>เต็มหน้าจอ</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่าง"
                className="w-8 h-8 rounded-lg text-[#B9B9B9] hover:text-white hover:bg-white/10 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="[&>div]:border-0 [&>div]:shadow-none [&>div]:rounded-none">
            {loginCard}
          </div>
        </div>
      </div>
    );
  }

  // ===================== AUTHENTICATED DASHBOARD (MATCHES /admin EXECUTIVE SIDEBAR) =====================
  const NAV_ITEMS = [
    { key: 'overview', label: 'ภาพรวมโครงการ', icon: LayoutDashboard },
    {
      key: 'updates',
      label: 'รายงานและพูดคุย',
      icon: MessageSquare,
      badge: String(timeline.length),
    },
    {
      key: 'files',
      label: 'เอกสารและไฟล์ทั้งหมด',
      icon: FolderOpen,
      badge: attachmentEntries.length > 0 ? String(attachmentEntries.length) : null,
    },
  ];

  const pageMeta = {
    overview: {
      title: 'ภาพรวมความคืบหน้าโครงการ',
      subtitle: 'ตรวจสอบสถานะปัจจุบัน ขั้นตอนการทำงาน และกำหนดส่งมอบได้ตลอด 24 ชม.',
    },
    updates: {
      title: 'รายงานความคืบหน้าและพูดคุยกับทีมงาน',
      subtitle: 'อ่านรายงานอัปเดตล่าสุดจากทีมงาน หรือส่งข้อความและแนบรูปเพิ่มเติมได้ทันที',
    },
    files: {
      title: 'เอกสารและไฟล์ทั้งหมดในโครงการ',
      subtitle: 'รวบรวมไฟล์เอกสารและรูปภาพอ้างอิงทั้งหมดไว้ในที่เดียว เปิดดูและดาวน์โหลดได้ตลอดเวลา',
    },
  }[activeTab];

  const phases = activeProject.phases || [];
  const completedPhasesCount = phases.filter((p) => p.status === 'completed').length;

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="px-5 h-16 flex items-center justify-between border-b border-white/[0.08] shrink-0">
        <button
          type="button"
          onClick={() => handleSelectNav('overview')}
          className="flex items-center gap-2.5 text-left"
        >
          <BrandMark size={26} />
          <div>
            <p className="font-bold text-sm text-white leading-tight tracking-[-0.02em]">
              Sahai<span className="text-blue-400">Tech</span>
            </p>
            <p className="text-[10px] text-[#878787]">ศูนย์ติดตามงานลูกค้า</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="ปิดเมนู"
          className="lg:hidden w-8 h-8 rounded-md text-[#A3A3A3] hover:text-white inline-flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Active Project Summary Card inside Sidebar */}
      <div className="px-4 pt-4 pb-2 shrink-0">
        <div className="rounded-xl bg-white/[0.05] border border-white/[0.09] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#161616]">
              #{activeProject.projectId}
            </span>
            <span className="font-mono text-xs font-bold text-emerald-400">
              {activeProject.overallProgress}%
            </span>
          </div>
          <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
            {activeProject.projectName}
          </p>
          <div className="w-full h-1.5 rounded-full bg-white/[0.12] overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${activeProject.overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav aria-label="เมนูห้องติดตามงาน" className="flex-1 px-3 py-3 space-y-1 overflow-y-auto thin-scroll">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelectNav(item.key)}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                isActive
                  ? 'bg-white text-[#161616] font-semibold'
                  : 'text-[#B9B9B9] hover:text-white hover:bg-white/[0.07] font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#878787]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span
                  className={`shrink-0 px-1.5 py-0.5 rounded font-mono text-[10px] font-semibold ${
                    isActive
                      ? 'bg-[#F0F0F0] text-[#161616]'
                      : 'bg-white/[0.08] text-[#D4D4D4]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {hasPreviewSystem && (
          <div className="pt-3 mt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={handleLaunchStaging}
              className="w-full h-10 px-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>เปิดทดลองใช้งานระบบจริง</span>
            </button>
          </div>
        )}
      </nav>

      {/* Support & Utility Footer */}
      <div className="p-3 border-t border-white/[0.08] space-y-2 shrink-0">
        <div className="px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06] space-y-2">
          <p className="text-[11px] font-medium text-[#B9B9B9]">ต้องการสอบถามด่วน?</p>
          <div className="grid grid-cols-2 gap-1.5">
            <a
              href={`tel:${BRAND_CONFIG.mobile.replace(/[^0-9+]/g, '')}`}
              className="h-8 rounded-md bg-white/[0.08] hover:bg-white/[0.15] text-white text-[11px] font-medium inline-flex items-center justify-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-blue-400" />
              <span>โทรหาทีม</span>
            </a>
            <a
              href={BRAND_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 rounded-md bg-[#06C755]/20 hover:bg-[#06C755]/30 border border-[#06C755]/35 text-emerald-300 text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors"
            >
              <span>แชท LINE</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={handleCopyProjectLink}
            className="h-9 px-2.5 rounded-lg border border-white/[0.14] hover:border-white text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">คัดลอกแล้ว</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">แชร์ลิงก์</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="h-9 px-2.5 rounded-lg bg-white/[0.08] hover:bg-rose-600 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">ออกระบบ</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-8 rounded-lg text-[#878787] hover:text-white text-[11px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>กลับหน้าหลักเว็บไซต์</span>
        </button>
      </div>
    </div>
  );

  // Shared inner tab body (used cleanly in both Full-Page and Modal modes)
  const workspaceContent = (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      {/* Top Executive Workspace Heading */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666]">
            <span className="font-mono font-bold text-[#161616]">#{activeProject.projectId}</span>
            <span>·</span>
            <span>
              {activeProject.clientName || activeProject.contactPerson || 'โครงการส่วนตัว'}
            </span>
          </div>
          <h1 className="font-hero-thai text-xl sm:text-2xl font-bold text-[#161616] tracking-[-0.02em]">
            {activeTab === 'overview' ? activeProject.projectName : pageMeta.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#666666]">{pageMeta.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {portalSource === 'supabase' && (
            <button
              type="button"
              disabled={refreshing}
              onClick={handleRefreshProject}
              className="h-9 px-3 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#161616] text-[#161616] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>อัปเดตข้อมูลล่าสุด</span>
            </button>
          )}

          {hasPreviewSystem && (
            <button
              type="button"
              onClick={handleLaunchStaging}
              className="h-9 px-3.5 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>เปิดทดลองใช้งานระบบ</span>
            </button>
          )}

          {activeTab !== 'updates' && (
            <button
              type="button"
              onClick={() => handleSelectNav('updates')}
              className="h-9 px-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>ส่งข้อความถึงทีมงาน</span>
            </button>
          )}
        </div>
      </div>

      {/* ===================== TAB 1: OVERVIEW ===================== */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 Clean Executive KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white border border-[#E5E5E5] p-4 sm:p-5 space-y-2">
              <p className="text-xs font-medium text-[#666666]">ความคืบหน้าโดยรวม</p>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#161616]">
                  {activeProject.overallProgress}%
                </p>
                <span className="text-[11px] font-medium text-emerald-700">
                  เสร็จแล้ว {completedPhasesCount}/{phases.length} ขั้นตอน
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#EBEBEB] overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${activeProject.overallProgress}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5E5E5] p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-medium text-[#666666]">สถานะงานปัจจุบัน</p>
              <p className="text-sm sm:text-base font-bold text-[#2563EB] leading-snug pt-0.5">
                {activeProject.statusLabel}
              </p>
              <p className="text-[11px] text-[#878787]">
                อัปเดตงานให้ตรวจสอบทุกสัปดาห์
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5E5E5] p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-medium text-[#666666] inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#878787]" />
                <span>กำหนดส่งมอบงาน</span>
              </p>
              <p className="text-sm sm:text-base font-bold text-[#161616] pt-0.5">
                {activeProject.targetLaunchDate || 'ตามแผนงานที่ตกลง'}
              </p>
              <p className="text-[11px] text-[#878787]">
                {activeProject.startDate
                  ? `เริ่มดำเนินงาน ${activeProject.startDate}`
                  : 'ดูแลหลังส่งมอบ 90 วัน'}
              </p>
            </div>

            <div className="rounded-2xl bg-[#161616] text-white border border-white/[0.1] p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-medium text-[#A3A3A3]">ผู้ดูแลโครงการของคุณ</p>
              <p className="text-sm sm:text-base font-bold text-white pt-0.5 leading-snug">
                {activeProject.leadEngineer || 'ทีมวิศวกร SahaiTech'}
              </p>
              <p className="text-[11px] text-emerald-400 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>พร้อมดูแลและตอบข้อสงสัย</span>
              </p>
            </div>
          </div>

          {/* 4-Step Clear Progress Roadmap Card */}
          <div className="rounded-2xl bg-white border border-[#E5E5E5] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EBEBEB]">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#161616]">
                  ขั้นตอนการทำงานทั้งหมด 4 ระยะ
                </h2>
                <p className="text-xs text-[#666666] mt-0.5">
                  แสดงความคืบหน้าแต่ละขั้นตอนเพื่อให้คุณติดตามได้ง่ายโดยไม่ซับซ้อน
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] text-[#161616]">
                เสร็จแล้ว {completedPhasesCount} จาก {phases.length} ขั้นตอน
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {phases.map((phase) => {
                const isDone = phase.status === 'completed';
                const isInProgress = phase.status === 'in_progress';

                return (
                  <div
                    key={phase.step}
                    className={`rounded-xl p-4 border flex flex-col justify-between gap-3 ${
                      isDone
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : isInProgress
                        ? 'bg-blue-50/60 border-blue-200 ring-1 ring-blue-200/70'
                        : 'bg-[#FAFAFA] border-[#E5E5E5]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : isInProgress
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#E5E5E5] text-[#666666]'
                          }`}
                        >
                          {isDone ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : phase.step}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            isDone
                              ? 'bg-emerald-100 text-emerald-800'
                              : isInProgress
                              ? 'bg-blue-100 text-[#2563EB]'
                              : 'bg-[#EBEBEB] text-[#666666]'
                          }`}
                        >
                          {getPhaseStatusText(phase.status)}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#161616] leading-snug">
                        {phase.name}
                      </h3>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-[#666666]">ความคืบหน้า</span>
                          <span className="font-bold text-[#161616]">{phase.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-white border border-[#E5E5E5] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isDone
                                ? 'bg-emerald-500'
                                : isInProgress
                                ? 'bg-[#2563EB]'
                                : 'bg-[#CCCCCC]'
                            }`}
                            style={{ width: `${phase.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {phase.note && (
                      <p className="text-xs text-[#505050] leading-relaxed pt-2 border-t border-black/[0.06]">
                        {phase.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Split: Latest Updates Preview + Easy Help Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Latest 2 Updates */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#EBEBEB] flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-[#161616]">อัปเดตงานล่าสุด</h2>
                <button
                  type="button"
                  onClick={() => handleSelectNav('updates')}
                  className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1"
                >
                  <span>ดูทั้งหมด ({timeline.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {timeline.length === 0 ? (
                <div className="p-8 text-center text-xs sm:text-sm text-[#666666]">
                  ยังไม่มีรายงานอัปเดตในขณะนี้ ทีมงานจะแจ้งความคืบหน้ารอบแรกเร็วๆ นี้ค่ะ
                </div>
              ) : (
                <div className="divide-y divide-[#F0F0F0]">
                  {timeline.slice(0, 2).map((entry) => {
                    const isClient = entry.authorRole === 'client';
                    return (
                      <div key={entry.id} className="p-5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`px-2 py-0.5 rounded font-semibold ${
                              isClient
                                ? 'bg-blue-50 text-[#2563EB]'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {isClient ? 'ข้อความของคุณ' : 'รายงานจากทีมงาน'}
                          </span>
                          <span className="text-[#878787]">{entry.weekLabel}</span>
                        </div>
                        <h3 className="text-sm font-bold text-[#161616]">{entry.title}</h3>
                        <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed line-clamp-3">
                          {entry.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Friendly Action & Guidance Card */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E5E5] p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-[#161616]">
                  ต้องการแจ้งเพิ่มเติม หรือส่งรูปให้ทีมงาน?
                </h2>
                <p className="text-xs text-[#666666] leading-relaxed">
                  คุณสามารถฝากข้อความ แนบภาพหน้าจอ หรือส่งเอกสารประกอบได้โดยตรงจากหน้านี้ ทีมงานจะได้รับแจ้งเตือนทันทีค่ะ
                </p>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleSelectNav('updates')}
                  className="w-full h-11 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>ส่งข้อความ / แนบเอกสารถึงทีมงาน</span>
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectNav('files')}
                  className="w-full h-11 px-4 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] border border-[#E5E5E5] text-[#161616] text-xs sm:text-sm font-semibold inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-[#505050]" />
                    <span>ดูเอกสารและไฟล์ทั้งหมด ({attachmentEntries.length})</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#878787]" />
                </button>

                <a
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-xl bg-white hover:bg-emerald-50 border border-[#E5E5E5] hover:border-emerald-200 text-[#161616] text-xs sm:text-sm font-medium inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>หรือคุยด่วนกับทีมงานทาง LINE OA</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#878787]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 2: UPDATES & MESSAGING ===================== */}
      {activeTab === 'updates' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 7 Cols: Chronological Updates */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EBEBEB]">
              <h2 className="font-bold text-sm sm:text-base text-[#161616]">
                ประวัติรายงานและข้อความทั้งหมด ({timeline.length})
              </h2>
              {portalSource === 'demo-local' &&
                timeline.length > (activeProject.initialTimeline?.length || 0) && (
                  <button
                    type="button"
                    onClick={handleResetDemoTimeline}
                    className="inline-flex items-center gap-1 text-xs text-[#666666] hover:text-[#161616]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>คืนค่าตัวอย่าง</span>
                  </button>
                )}
            </div>

            {timeline.length === 0 ? (
              <div className="py-10 text-center text-xs sm:text-sm text-[#666666]">
                ยังไม่มีรายการข้อความในขณะนี้ คุณสามารถส่งข้อความแรกหาทีมงานได้ที่กล่องด้านข้างค่ะ
              </div>
            ) : (
              <div className="space-y-4">
                {timeline.map((entry) => {
                  const isClient = entry.authorRole === 'client';
                  const fileHref = entry.attachment?.url || entry.attachment?.previewUrl || '';

                  return (
                    <div
                      key={entry.id}
                      className={`rounded-xl p-4 sm:p-5 border ${
                        isClient
                          ? 'bg-blue-50/55 border-blue-200'
                          : 'bg-[#FAFAFA] border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded font-semibold ${
                              isClient
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {isClient ? 'ข้อความของคุณ' : 'รายงานจากทีมงาน'}
                          </span>
                          <span className="font-medium text-[#505050]">{entry.weekLabel}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[#666666]">
                          <User className="w-3 h-3" />
                          <span>{entry.author}</span>
                        </span>
                      </div>

                      <h3 className="font-bold text-sm sm:text-[15px] text-[#161616] mt-2.5">
                        {entry.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#505050] leading-[1.7] mt-1.5 whitespace-pre-wrap">
                        {entry.description}
                      </p>

                      {entry.deliverables && entry.deliverables.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                          {entry.deliverables.map((d) => (
                            <span
                              key={d}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E5E5] text-[11px] font-medium text-[#161616]"
                            >
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                              <span>{d}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {entry.attachment && (
                        <div className="mt-3.5 rounded-xl bg-white border border-[#E5E5E5] p-3 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                              {entry.attachment.isImage ? (
                                <ImageIcon className="w-4 h-4 text-[#2563EB] shrink-0" />
                              ) : (
                                <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                              )}
                              <span className="font-semibold text-[#161616] truncate">
                                {entry.attachment.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono text-[10px] text-[#878787]">
                                {formatBytes(entry.attachment.size)}
                              </span>
                              {fileHref && (
                                <a
                                  href={fileHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#161616] hover:bg-[#2563EB] text-white text-[11px] font-semibold transition-colors"
                                >
                                  <Download className="w-3 h-3" />
                                  <span>เปิดดู</span>
                                </a>
                              )}
                            </div>
                          </div>

                          {entry.attachment.isImage && fileHref && (
                            <a
                              href={fileHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block"
                            >
                              <img
                                src={fileHref}
                                alt={entry.attachment.name}
                                className="max-h-52 rounded-lg border border-[#E5E5E5] object-contain bg-[#F8F8F8]"
                              />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5 Cols: Friendly Message & File Upload Composer */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-bold text-sm sm:text-base text-[#161616]">
                ส่งข้อความหรือแนบไฟล์ถึงทีมงาน
              </h2>
              <p className="text-xs text-[#666666] leading-relaxed">
                หากมีจุดที่อยากปรับแก้ หรือต้องการส่งรูปภาพและเอกสารเพิ่มเติม สามารถพิมพ์และแนบไฟล์ส่งตรงนี้ได้เลย ทีมงานจะได้รับแจ้งเตือนทันทีค่ะ
              </p>
            </div>

            <form onSubmit={handlePostComment} className="space-y-3.5">
              <div>
                <label
                  htmlFor="portal-comment"
                  className="block text-xs font-semibold text-[#161616] mb-1.5"
                >
                  ข้อความถึงทีมงาน
                </label>
                <textarea
                  id="portal-comment"
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="พิมพ์สิ่งที่ต้องการสอบถามหรือปรับแก้ เช่น อยากให้เพิ่มโลโก้บริษัทตรงหัวใบเสร็จ..."
                  className="w-full rounded-xl border border-[#D4D4D4] bg-[#FAFAFA] focus:bg-white p-3.5 text-base sm:text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xlsx,.zip,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                  id="portal-brief-file"
                />

                {!selectedFile ? (
                  <label
                    htmlFor="portal-brief-file"
                    className="flex items-center justify-center gap-2 w-full py-3 px-3 rounded-xl border border-dashed border-[#CCCCCC] hover:border-[#2563EB] bg-[#FAFAFA] hover:bg-blue-50/40 text-xs font-semibold text-[#505050] cursor-pointer transition-colors"
                  >
                    <Paperclip className="w-4 h-4 text-[#2563EB]" />
                    <span>คลิกเพื่อแนบรูปภาพ หรือไฟล์เอกสาร (ไม่เกิน 10 MB)</span>
                  </label>
                ) : (
                  <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {selectedFile.isImage ? (
                        <ImageIcon className="w-4 h-4 text-[#2563EB] shrink-0" />
                      ) : (
                        <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-[#161616] truncate">
                          {selectedFile.name}
                        </p>
                        <p className="font-mono text-[10px] text-[#666666]">
                          {formatBytes(selectedFile.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveSelectedFile}
                      className="p-1 text-[#666666] hover:text-rose-600"
                      aria-label="ลบไฟล์ที่เลือก"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {fileError && (
                  <p className="text-xs text-rose-600 mt-1.5 font-medium">{fileError}</p>
                )}
              </div>

              {postError && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 font-medium">
                  {postError}
                </p>
              )}

              <button
                type="submit"
                disabled={posting || (!commentText.trim() && !selectedRawFile)}
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#E5E5E5] disabled:text-[#878787] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                {posting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังส่งข้อความ...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>ส่งข้อความถึงทีมงาน</span>
                  </>
                )}
              </button>

              {postSuccess && (
                <div className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 font-medium flex items-center justify-center gap-1.5">
                  <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>ส่งข้อความและแจ้งเตือนทีมงานเรียบร้อยแล้วค่ะ</span>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* ===================== TAB 3: FILES & DOCUMENTS ===================== */}
      {activeTab === 'files' && (
        <div className="space-y-4">
          {attachmentEntries.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E5E5E5] p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] text-[#161616] flex items-center justify-center mx-auto">
                <FolderOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#161616]">
                  ยังไม่มีเอกสารหรือรูปภาพที่แนบไว้ในโครงการนี้
                </h2>
                <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto">
                  ไฟล์เอกสาร คู่มือ หรือภาพตัวอย่างทั้งหมดที่คุณหรือทีมงานแนบส่งหากัน จะถูกรวบรวมไว้ที่หน้านี้อัตโนมัติค่ะ
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectNav('updates')}
                className="h-10 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <Paperclip className="w-4 h-4" />
                <span>แนบไฟล์ส่งให้ทีมงาน</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {attachmentEntries.map((entry) => {
                const fileHref = entry.attachment?.url || entry.attachment?.previewUrl || '';
                const isClient = entry.authorRole === 'client';

                return (
                  <div
                    key={entry.id}
                    className="rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden flex flex-col justify-between"
                  >
                    {entry.attachment.isImage && fileHref ? (
                      <a
                        href={fileHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-[16/10] bg-[#F5F5F5] border-b border-[#EBEBEB] overflow-hidden"
                      >
                        <img
                          src={fileHref}
                          alt={entry.attachment.name}
                          className="w-full h-full object-cover"
                        />
                      </a>
                    ) : (
                      <div className="aspect-[16/10] bg-[#FAFAFA] border-b border-[#EBEBEB] flex items-center justify-center">
                        <FileText className="w-10 h-10 text-[#2563EB]" />
                      </div>
                    )}

                    <div className="p-4 space-y-3">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#161616] truncate">
                          {entry.attachment.name}
                        </p>
                        <p className="text-[11px] text-[#666666]">
                          ส่งโดย {isClient ? 'คุณ' : entry.author} · {entry.weekLabel}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#F0F0F0]">
                        <span className="font-mono text-[11px] text-[#878787]">
                          {formatBytes(entry.attachment.size)}
                        </span>
                        {fileHref && (
                          <a
                            href={fileHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-8 px-3 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>เปิด / ดาวน์โหลด</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ===================== PAGE MODE: FULL EXECUTIVE SIDEBAR LAYOUT =====================
  if (mode === 'page') {
    return (
      <div className="min-h-screen bg-[#F5F5F5] text-[#161616] flex flex-col lg:flex-row">
        {/* Desktop Sticky Dark Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-[#161616] text-white border-r border-white/[0.08] lg:sticky lg:top-0 lg:h-screen">
          {renderSidebarContent()}
        </aside>

        {/* Mobile Compact Top Header */}
        <header className="lg:hidden sticky top-0 z-30 h-14 bg-[#161616] text-white border-b border-white/[0.1] px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="เปิดเมนูโครงการ"
              className="w-9 h-9 -ml-1 rounded-lg hover:bg-white/10 inline-flex items-center justify-center text-white shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                #{activeProject.projectId} · {activeProject.overallProgress}%
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectNav('updates')}
            className="h-8 px-3 rounded-lg bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>ส่งข้อความ</span>
          </button>
        </header>

        {/* Mobile Slide-Over Sidebar Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
            />
            <aside className="relative z-10 w-72 max-w-[82vw] h-full bg-[#161616] text-white shadow-2xl">
              {renderSidebarContent()}
            </aside>
          </div>
        )}

        {/* Main Clean Workspace */}
        <main className="flex-1 min-w-0">{workspaceContent}</main>
      </div>
    );
  }

  // ===================== MODAL MODE: MATCHING EXECUTIVE TOP-TAB LAYOUT =====================
  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="ศูนย์ติดตามงานลูกค้า SahaiTech"
      onClick={onClose}
    >
      <div
        className="bg-[#F5F5F5] text-[#161616] rounded-t-2xl sm:rounded-2xl max-w-5xl w-full shadow-2xl border border-[#E5E5E5] max-h-[92dvh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Executive Bar */}
        <div className="bg-[#161616] text-white px-5 py-3.5 border-b border-white/[0.1] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark size={24} />
            <div className="min-w-0">
              <p className="font-semibold text-sm text-white truncate">
                ศูนย์ติดตามงานลูกค้า · #{activeProject.projectId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenFullPage && (
              <button
                type="button"
                onClick={onOpenFullPage}
                className="h-8 px-2.5 rounded-lg border border-white/[0.16] hover:border-white text-[#D4D4D4] hover:text-white text-xs font-medium inline-flex items-center gap-1 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">เปิดเต็มหน้าจอ</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="h-8 px-2.5 rounded-lg bg-white/[0.08] hover:bg-rose-600 text-white text-xs font-medium inline-flex items-center gap-1 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ออกระบบ</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="w-8 h-8 rounded-lg text-[#B9B9B9] hover:text-white hover:bg-white/10 inline-flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean Tab Bar inside Modal */}
        <div className="bg-white border-b border-[#E5E5E5] px-4 sm:px-6 flex items-center gap-2 overflow-x-auto thin-scroll shrink-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelectNav(item.key)}
                className={`shrink-0 py-3 px-2.5 text-xs sm:text-sm font-semibold border-b-2 inline-flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'border-[#2563EB] text-[#161616]'
                    : 'border-transparent text-[#666666] hover:text-[#161616]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#2563EB]' : 'text-[#878787]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Workspace Body */}
        <div className="flex-1 overflow-y-auto thin-scroll">{workspaceContent}</div>
      </div>
    </div>
  );
}
