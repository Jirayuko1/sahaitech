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
  Copy,
  Check,
  User,
  FolderKanban,
  RefreshCw,
  Loader2,
  Download,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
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
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeProject, setActiveProject] = useState(null);
  const [activePin, setActivePin] = useState('');
  const [portalSource, setPortalSource] = useState('supabase');
  const [timeline, setTimeline] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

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
      setLoginError(err.message || 'ไม่สามารถเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง');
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
      // Keep current state on temporary network error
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
          // Ignore storage quota errors
        }
      }

      setCommentText('');
      handleRemoveSelectedFile();
      setPostSuccess(true);
      setTimeout(() => setPostSuccess(false), 3500);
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
        title: `ระบบทดสอบ (${activeProject.stagingVersion}): ${activeProject.projectName}`,
      });
    }
  };

  const portalInner = (
    <div
      className={`bg-[#F5F5F5] text-[#161616] overflow-hidden flex flex-col ${
        mode === 'modal'
          ? 'rounded-t-xl sm:rounded-xl max-w-5xl w-full shadow-2xl border border-[#EBEBEB] max-h-[92dvh]'
          : 'min-h-screen w-full'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Executive Dark Header */}
      <div className="bg-[#161616] text-white px-5 sm:px-6 py-4 border-b border-white/[0.1] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark size={28} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-sm sm:text-[15px] text-white truncate">
                SahaiTech Client Portal
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono text-emerald-300">
                <Lock className="w-2.5 h-2.5" />
                SECURE ACCESS
              </span>
            </div>
            <p className="text-[11px] text-[#A3A3A3] truncate">
              ระบบติดตามความคืบหน้าโครงการ รายงานรายสัปดาห์ และส่งเอกสารถึงทีมวิศวกร
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mode === 'page' ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-white/[0.15] hover:border-white/[0.3] bg-white/[0.04] text-[#E5E5E5] hover:text-white text-xs font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>กลับหน้าหลัก</span>
            </button>
          ) : (
            <>
              {onOpenFullPage && (
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg border border-white/[0.14] hover:border-white/[0.28] text-[#D4D4D4] hover:text-white font-mono text-[11px] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span className="hidden sm:inline">เปิดหน้าเต็ม /track</span>
                  <span className="sm:hidden">/track</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างระบบติดตามโครงการ"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-[#B9B9B9] hover:text-white hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Light Workspace Body */}
      <div
        className={`flex-1 overflow-y-auto thin-scroll bg-[#F5F5F5] pb-[max(1rem,env(safe-area-inset-bottom))] ${
          mode === 'page' ? 'py-8 sm:py-10' : ''
        }`}
      >
        {!activeProject ? (
          /* ===================== LOGIN VIEW ===================== */
          <div className="max-w-md mx-auto px-4 sm:px-5 py-8 sm:py-12">
            <div className="bg-white rounded-2xl border border-[#E5E5E5] p-6 sm:p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#161616]">
                  เข้าสู่ระบบติดตามความคืบหน้าโครงการ
                </h3>
                <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                  กรอกรหัสโครงการและรหัส PIN 4 หลักที่ได้รับจากทีมงาน SahaiTech
                </p>
              </div>

              {/* Formal Sample Project Access Box */}
              <div className="rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#161616] inline-flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5 text-[#2563EB]" />
                    ดูข้อมูลโครงการตัวอย่าง
                  </span>
                  <span className="font-mono text-[11px] text-[#666666]">SHT-2026 / 1234</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleFillSampleCredentials('SHT-2026', '1234')}
                    className="min-h-[38px] px-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                  >
                    โครงการระหว่างพัฒนา (75%)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFillSampleCredentials('SHT-2027', '5678')}
                    className="min-h-[38px] px-3 rounded-lg bg-white hover:bg-[#EBEBEB] border border-[#D4D4D4] text-[#161616] text-xs font-semibold transition-colors"
                  >
                    โครงการที่ส่งมอบแล้ว (100%)
                  </button>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="portal-project-id"
                    className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5"
                  >
                    รหัสโครงการ (Project ID)
                  </label>
                  <input
                    id="portal-project-id"
                    type="text"
                    required
                    value={projectIdInput}
                    onChange={(e) => setProjectIdInput(e.target.value)}
                    placeholder="เช่น SHT-2026"
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 font-mono text-base sm:text-sm font-semibold uppercase text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-pin"
                    className="block text-xs sm:text-sm font-semibold text-[#161616] mb-1.5"
                  >
                    รหัส PIN 4 หลัก
                  </label>
                  <input
                    id="portal-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="••••"
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 font-mono text-base sm:text-sm tracking-[0.35em] font-semibold text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 font-medium">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full min-h-[44px] sm:h-11 rounded-xl bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#878787] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {loggingIn ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>กำลังตรวจสอบรหัสโครงการ...</span>
                    </>
                  ) : (
                    <span>เข้าสู่ระบบติดตามโครงการ</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* ===================== DASHBOARD VIEW ===================== */
          <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
            {/* Project Overview Card */}
            <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#161616] text-white">
                    #{activeProject.projectId}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${
                      activeProject.overallProgress === 100
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-blue-50 border-blue-200 text-[#2563EB]'
                    }`}
                  >
                    {activeProject.statusLabel}
                  </span>
                  {activeProject.leadEngineer && (
                    <span className="text-xs text-[#666666]">
                      หัวหน้าทีมพัฒนา:{' '}
                      <strong className="text-[#161616]">{activeProject.leadEngineer}</strong>
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-[#161616]">
                  {activeProject.projectName}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#505050]">
                  {activeProject.clientName}
                  {activeProject.contactPerson ? ` (${activeProject.contactPerson})` : ''}
                  {activeProject.startDate ? ` · เริ่มดำเนินการ ${activeProject.startDate}` : ''}
                  {activeProject.targetLaunchDate ? (
                    <>
                      {' '}
                      · กำหนดส่งมอบ{' '}
                      <strong className="text-[#161616]">{activeProject.targetLaunchDate}</strong>
                    </>
                  ) : null}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {(activeProject.stagingUrl || hasBuiltInStagingDemo) && (
                  <button
                    type="button"
                    onClick={handleLaunchStaging}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>เปิดระบบทดสอบ ({activeProject.stagingVersion || 'Staging'})</span>
                  </button>
                )}

                {portalSource === 'supabase' && (
                  <button
                    type="button"
                    disabled={refreshing}
                    onClick={handleRefreshProject}
                    aria-label="รีเฟรชข้อมูลล่าสุด"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white hover:bg-[#F5F5F5] border border-[#D4D4D4] text-[#161616] text-xs font-medium transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">อัปเดต</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyProjectLink}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white hover:bg-[#F5F5F5] border border-[#D4D4D4] text-[#161616] text-xs font-medium transition-colors"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>คัดลอกลิงก์แล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>คัดลอกลิงก์</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-[#EBEBEB] hover:bg-[#DFDFDF] text-[#161616] text-xs font-medium transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>ออกจากระบบ</span>
                </button>
              </div>
            </div>

            {/* 4 Phases Progress Card */}
            <div className="bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-[#161616]">
                    ภาพรวมความคืบหน้าโครงการ 4 ระยะ
                  </h4>
                  {(activeProject.stagingUrl || activeProject.stagingUrlLabel) && (
                    <p className="text-[11px] font-mono text-[#666666] mt-0.5">
                      Staging URL:{' '}
                      {activeProject.stagingUrl ? (
                        <a
                          href={activeProject.stagingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2563EB] hover:underline"
                        >
                          {activeProject.stagingUrlLabel || activeProject.stagingUrl}
                        </a>
                      ) : (
                        <span className="text-[#2563EB]">{activeProject.stagingUrlLabel}</span>
                      )}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-36 h-2 rounded-full bg-[#EBEBEB] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${activeProject.overallProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-sm sm:text-base font-bold text-emerald-700">
                    {activeProject.overallProgress}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(activeProject.phases || []).map((phase) => {
                  const isDone = phase.status === 'completed';
                  const isInProgress = phase.status === 'in_progress';

                  return (
                    <div
                      key={phase.step}
                      className={`p-4 rounded-xl border ${
                        isDone
                          ? 'bg-emerald-50/60 border-emerald-200'
                          : isInProgress
                          ? 'bg-blue-50/70 border-blue-200'
                          : 'bg-[#F8F8F8] border-[#E5E5E5]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono font-semibold mb-1.5">
                        <span
                          className={
                            isDone
                              ? 'text-emerald-700'
                              : isInProgress
                              ? 'text-[#2563EB]'
                              : 'text-[#666666]'
                          }
                        >
                          ระยะที่ 0{phase.step}
                        </span>
                        <span
                          className={
                            isDone
                              ? 'text-emerald-700'
                              : isInProgress
                              ? 'text-[#2563EB]'
                              : 'text-[#666666]'
                          }
                        >
                          {phase.progress}%
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] font-semibold text-[#161616] leading-snug mb-2">
                        {phase.name}
                      </p>

                      <div className="w-full h-1.5 rounded-full bg-white border border-[#E5E5E5] overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${
                            isDone ? 'bg-emerald-500' : isInProgress ? 'bg-[#2563EB]' : 'bg-[#CCCCCC]'
                          }`}
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>

                      <p className="text-[11px] text-[#505050] flex items-start gap-1.5">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : isInProgress ? (
                          <CircleDot className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[#A3A3A3] shrink-0 mt-0.5" />
                        )}
                        <span>{phase.note}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom 2-Col: Weekly Timeline + Feedback & File Attachment */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Weekly Timeline */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="font-semibold text-sm sm:text-base text-[#161616]">
                    บันทึกความคืบหน้ารายสัปดาห์ ({timeline.length})
                  </h4>
                  {portalSource === 'demo-local' &&
                    timeline.length > (activeProject.initialTimeline?.length || 0) && (
                      <button
                        type="button"
                        onClick={handleResetDemoTimeline}
                        className="inline-flex items-center gap-1 text-xs text-[#666666] hover:text-[#161616]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        คืนค่าเริ่มต้น
                      </button>
                    )}
                </div>

                {timeline.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#666666] py-6 text-center">
                    ยังไม่มีบันทึกความคืบหน้าในขณะนี้ ทีมวิศวกรจะอัปเดตรายงานรอบแรกเร็วๆ นี้ค่ะ
                  </p>
                ) : (
                  <div className="space-y-4 border-l-2 border-[#E5E5E5] ml-2 pl-5">
                    {timeline.map((entry) => {
                      const isClient = entry.authorRole === 'client';
                      const fileHref = entry.attachment?.url || entry.attachment?.previewUrl || '';
                      return (
                        <div
                          key={entry.id}
                          className={`relative rounded-xl p-4 border ${
                            isClient
                              ? 'bg-blue-50/60 border-blue-200'
                              : 'bg-[#FAFAFA] border-[#E5E5E5]'
                          }`}
                        >
                          <span
                            className={`absolute -left-[27px] top-5 w-3 h-3 rounded-full border-2 border-white ${
                              isClient ? 'bg-[#2563EB]' : 'bg-emerald-500'
                            }`}
                          />

                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span
                              className={`font-semibold ${
                                isClient ? 'text-[#2563EB]' : 'text-emerald-700'
                              }`}
                            >
                              {entry.weekLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#666666]">
                              <User className="w-3 h-3" />
                              {entry.author}
                            </span>
                          </div>

                          <h5 className="font-semibold text-sm text-[#161616] mt-1.5">
                            {entry.title}
                          </h5>
                          <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed mt-1 whitespace-pre-wrap">
                            {entry.description}
                          </p>

                          {entry.deliverables && entry.deliverables.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {entry.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-[#E5E5E5] text-[11px] text-[#161616]"
                                >
                                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                  {d}
                                </span>
                              ))}
                            </div>
                          )}

                          {entry.attachment && (
                            <div className="mt-3 rounded-xl bg-white border border-[#E5E5E5] p-3 space-y-2">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2 min-w-0">
                                  {entry.attachment.isImage ? (
                                    <ImageIcon className="w-4 h-4 text-[#2563EB] shrink-0" />
                                  ) : (
                                    <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                                  )}
                                  <span className="font-medium text-[#161616] truncate">
                                    {entry.attachment.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-mono text-[10px] text-[#666666]">
                                    {formatBytes(entry.attachment.size)}
                                  </span>
                                  {fileHref && (
                                    <a
                                      href={fileHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F5F5F5] hover:bg-[#161616] text-[#161616] hover:text-white text-[10px] font-semibold transition-colors"
                                    >
                                      <Download className="w-3 h-3" />
                                      <span>เปิดไฟล์</span>
                                    </a>
                                  )}
                                </div>
                              </div>
                              {entry.attachment.isImage &&
                                (entry.attachment.previewUrl || entry.attachment.url) && (
                                  <a
                                    href={entry.attachment.url || entry.attachment.previewUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block"
                                  >
                                    <img
                                      src={entry.attachment.previewUrl || entry.attachment.url}
                                      alt={entry.attachment.name}
                                      className="max-h-48 rounded-lg border border-[#E5E5E5] object-contain bg-[#F8F8F8]"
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

              {/* Client Feedback & Document Upload Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E5E5] p-5 sm:p-6 shadow-2xs space-y-4">
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-[#161616]">
                    ส่งข้อความและแนบเอกสารเพิ่มเติมถึงทีมวิศวกร
                  </h4>
                  <p className="text-xs text-[#666666] mt-1 leading-relaxed">
                    ข้อความและไฟล์แนบ (รูปภาพ, PDF, DOCX, ZIP) จะถูกบันทึกลงในไทม์ไลน์โครงการและแจ้งเตือนถึงทีมวิศวกรทันที
                  </p>
                </div>

                <form onSubmit={handlePostComment} className="space-y-3.5">
                  <label htmlFor="portal-comment" className="sr-only">
                    ข้อความหรือรายละเอียดเพิ่มเติมถึงทีมวิศวกร
                  </label>
                  <textarea
                    id="portal-comment"
                    rows={4}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="ระบุรายละเอียดเพิ่มเติม เช่น ขอเพิ่มช่องเลขประจำตัวผู้เสียภาษีในใบเสร็จ หรือแนบไฟล์เอกสารอ้างอิง..."
                    className="w-full rounded-xl border border-[#D4D4D4] bg-[#F8F8F8] focus:bg-white p-3.5 text-base sm:text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
                  />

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
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border border-dashed border-[#CCCCCC] hover:border-[#2563EB] bg-[#F8F8F8] hover:bg-blue-50/40 text-xs font-medium text-[#505050] cursor-pointer transition-colors"
                      >
                        <Paperclip className="w-4 h-4 text-[#2563EB]" />
                        <span>แนบไฟล์เอกสาร / รูปอ้างอิง (สูงสุด 10 MB)</span>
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
                    className="w-full min-h-[44px] sm:h-11 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#E5E5E5] disabled:text-[#878787] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    {posting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>กำลังบันทึกและอัปโหลด...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>บันทึกลงไทม์ไลน์โครงการ</span>
                      </>
                    )}
                  </button>

                  {postSuccess && (
                    <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5 font-medium text-center">
                      บันทึกข้อมูลและแจ้งเตือนทีมวิศวกรเรียบร้อยแล้ว
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (mode === 'page') {
    return portalInner;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="SahaiTech Client Portal"
      onClick={onClose}
    >
      {portalInner}
    </div>
  );
}
