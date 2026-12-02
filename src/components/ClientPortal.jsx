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
} from 'lucide-react';
import { CLIENT_PORTAL_PROJECTS, CASE_STUDIES } from '../data/portfolioData';
import { BrandMark } from './BrandMark';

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
  const [activeProjectId, setActiveProjectId] = useState(null);

  const [timeline, setTimeline] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const fileInputRef = useRef(null);

  const activeProject = activeProjectId ? CLIENT_PORTAL_PROJECTS[activeProjectId] : null;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProj = params.get('project');
    if (paramProj && CLIENT_PORTAL_PROJECTS[paramProj.toUpperCase()]) {
      setProjectIdInput(paramProj.toUpperCase());
    }
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${activeProject.projectId}`);
      if (saved) {
        setTimeline(JSON.parse(saved));
      } else {
        setTimeline(activeProject.initialTimeline);
      }
    } catch {
      setTimeline(activeProject.initialTimeline);
    }
  }, [activeProject]);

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

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const normalizedId = projectIdInput.trim().toUpperCase();
    const normalizedPin = pinInput.trim();
    const matched = CLIENT_PORTAL_PROJECTS[normalizedId];

    if (!matched) {
      setLoginError('ไม่พบรหัสโครงการนี้ในระบบ กรุณาตรวจสอบรหัสโครงการหรือเลือกดูข้อมูลโครงการตัวอย่างด้านบน');
      return;
    }
    if (matched.pin !== normalizedPin) {
      setLoginError(`รหัส PIN ไม่ถูกต้อง (รหัส PIN สำหรับโครงการตัวอย่าง ${normalizedId} คือ ${matched.pin})`);
      return;
    }

    setLoginError('');
    setActiveProjectId(matched.projectId);
  };

  const handleLogout = () => {
    setActiveProjectId(null);
    setCommentText('');
    setSelectedFile(null);
    setFileError('');
    setLinkCopied(false);
  };

  const handleCopyProjectLink = async () => {
    if (!activeProject) return;
    const url = `${window.location.origin}/track?project=${activeProject.projectId}`;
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

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError('ขนาดไฟล์แนบต้องไม่เกิน 5 MB');
      e.target.value = '';
      return;
    }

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
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed && !selectedFile) return;

    const timestamp = new Date().toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newItem = {
      id: `client-${Date.now()}`,
      weekLabel: `วันนี้ เวลา ${timestamp} น. · ข้อความจากผู้ว่าจ้าง`,
      author: activeProject.contactPerson,
      authorRole: 'client',
      title:
        selectedFile && !trimmed
          ? `เอกสารแนบเพิ่มเติม: ${selectedFile.name}`
          : 'บันทึกเพิ่มเติมจากผู้ว่าจ้าง',
      description: trimmed || 'แนบไฟล์เอกสารเพิ่มเติมเพื่อให้ทีมวิศวกรตรวจสอบ',
      deliverables: [],
      attachment: selectedFile,
    };

    const nextTimeline = [newItem, ...timeline];
    setTimeline(nextTimeline);

    try {
      const storable = nextTimeline.map((entry) => ({
        ...entry,
        attachment: entry.attachment
          ? {
              ...entry.attachment,
              previewUrl:
                entry.attachment.previewUrl && entry.attachment.previewUrl.length < 350000
                  ? entry.attachment.previewUrl
                  : null,
            }
          : null,
      }));
      localStorage.setItem(`${STORAGE_KEY_PREFIX}${activeProject.projectId}`, JSON.stringify(storable));
    } catch {
      // Ignore storage quota errors
    }

    setCommentText('');
    handleRemoveSelectedFile();
    setPostSuccess(true);
    setTimeout(() => setPostSuccess(false), 3000);
  };

  const handleResetTimeline = () => {
    if (!activeProject) return;
    setTimeline(activeProject.initialTimeline);
    try {
      localStorage.removeItem(`${STORAGE_KEY_PREFIX}${activeProject.projectId}`);
    } catch {
      // ignore
    }
  };

  const handleLaunchStaging = () => {
    if (!activeProject) return;
    const matchedStudy =
      CASE_STUDIES.find((c) => c.demoType === activeProject.stagingDemoType) || CASE_STUDIES[0];
    onOpenStagingDemo({
      ...matchedStudy,
      title: `ระบบทดสอบ (${activeProject.stagingVersion}): ${activeProject.projectName}`,
    });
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
            <p className="text-[11px] text-slate-400 truncate">
              ระบบติดตามความคืบหน้าโครงการ รายงานรายสัปดาห์ และส่งเอกสารถึงทีมวิศวกร
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mode === 'page' ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-white/[0.15] hover:border-white/[0.3] bg-white/[0.04] text-slate-200 hover:text-white text-xs font-medium transition-colors"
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
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg border border-white/[0.14] hover:border-white/[0.28] text-slate-300 hover:text-white font-mono text-[11px] transition-colors"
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
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Light Workspace Body */}
      <div className={`flex-1 overflow-y-auto thin-scroll bg-slate-50 pb-[max(1rem,env(safe-area-inset-bottom))] ${mode === 'page' ? 'py-8 sm:py-10' : ''}`}>
        {!activeProject ? (
          /* ===================== LOGIN VIEW ===================== */
          <div className="max-w-md mx-auto px-4 sm:px-5 py-8 sm:py-12">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-950">
                  เข้าสู่ระบบติดตามความคืบหน้าโครงการ
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  กรอกรหัสโครงการและรหัส PIN 4 หลักที่ได้รับจากทีมงาน SahaiTech
                </p>
              </div>

              {/* Formal Sample Project Access Box */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5 text-blue-600" />
                    ดูข้อมูลโครงการตัวอย่าง
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">SHT-2026 / 1234</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleFillSampleCredentials('SHT-2026', '1234')}
                    className="min-h-[38px] px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                  >
                    โครงการระหว่างพัฒนา (75%)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFillSampleCredentials('SHT-2027', '5678')}
                    className="min-h-[38px] px-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    โครงการที่ส่งมอบแล้ว (100%)
                  </button>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="portal-project-id" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                    รหัสโครงการ (Project ID)
                  </label>
                  <input
                    id="portal-project-id"
                    type="text"
                    required
                    value={projectIdInput}
                    onChange={(e) => setProjectIdInput(e.target.value)}
                    placeholder="เช่น SHT-2026"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base sm:text-sm font-semibold uppercase text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="portal-pin" className="block text-xs sm:text-sm font-semibold text-slate-800 mb-1.5">
                    รหัส PIN 4 หลัก
                  </label>
                  <input
                    id="portal-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="••••"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base sm:text-sm tracking-[0.35em] font-semibold text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 font-medium">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[44px] sm:h-11 rounded-xl bg-slate-950 hover:bg-blue-600 text-white font-semibold text-sm transition-colors"
                >
                  เข้าสู่ระบบติดตามโครงการ
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* ===================== DASHBOARD VIEW ===================== */
          <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
            {/* Project Overview Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-slate-950 text-white">
                    #{activeProject.projectId}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border ${
                      activeProject.overallProgress === 100
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}
                  >
                    {activeProject.statusLabel}
                  </span>
                  <span className="text-xs text-slate-500">
                    หัวหน้าทีมพัฒนา: <strong className="text-slate-800">{activeProject.leadEngineer}</strong>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-slate-950">
                  {activeProject.projectName}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600">
                  {activeProject.clientName} ({activeProject.contactPerson}) · เริ่มดำเนินการ{' '}
                  {activeProject.startDate} · กำหนดส่งมอบ{' '}
                  <strong className="text-slate-950">{activeProject.targetLaunchDate}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleLaunchStaging}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>เปิดระบบทดสอบ ({activeProject.stagingVersion})</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyProjectLink}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-medium transition-colors"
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
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>ออกจากระบบ</span>
                </button>
              </div>
            </div>

            {/* 4 Phases Progress Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-slate-950">
                    ภาพรวมความคืบหน้าโครงการ 4 ระยะ
                  </h4>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                    Staging URL: <span className="text-blue-600">{activeProject.stagingUrlLabel}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-36 h-2 rounded-full bg-slate-200 overflow-hidden">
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
                {activeProject.phases.map((phase) => {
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
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono font-semibold mb-1.5">
                        <span
                          className={
                            isDone
                              ? 'text-emerald-700'
                              : isInProgress
                              ? 'text-blue-700'
                              : 'text-slate-500'
                          }
                        >
                          ระยะที่ 0{phase.step}
                        </span>
                        <span
                          className={
                            isDone
                              ? 'text-emerald-700'
                              : isInProgress
                              ? 'text-blue-700'
                              : 'text-slate-500'
                          }
                        >
                          {phase.progress}%
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] font-semibold text-slate-950 leading-snug mb-2">
                        {phase.name}
                      </p>

                      <div className="w-full h-1.5 rounded-full bg-white border border-slate-200/80 overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${
                            isDone ? 'bg-emerald-500' : isInProgress ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>

                      <p className="text-[11px] text-slate-600 flex items-start gap-1.5">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : isInProgress ? (
                          <CircleDot className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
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
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="font-semibold text-sm sm:text-base text-slate-950">
                    บันทึกความคืบหน้ารายสัปดาห์ ({timeline.length})
                  </h4>
                  {timeline.length > activeProject.initialTimeline.length && (
                    <button
                      type="button"
                      onClick={handleResetTimeline}
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      คืนค่าเริ่มต้น
                    </button>
                  )}
                </div>

                <div className="space-y-4 border-l-2 border-slate-200 ml-2 pl-5">
                  {timeline.map((entry) => {
                    const isClient = entry.authorRole === 'client';
                    return (
                      <div
                        key={entry.id}
                        className={`relative rounded-xl p-4 border ${
                          isClient
                            ? 'bg-blue-50/60 border-blue-200'
                            : 'bg-slate-50/70 border-slate-200/80'
                        }`}
                      >
                        <span
                          className={`absolute -left-[27px] top-5 w-3 h-3 rounded-full border-2 border-white ${
                            isClient ? 'bg-blue-600' : 'bg-emerald-500'
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`font-semibold ${
                              isClient ? 'text-blue-700' : 'text-emerald-700'
                            }`}
                          >
                            {entry.weekLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <User className="w-3 h-3" />
                            {entry.author}
                          </span>
                        </div>

                        <h5 className="font-semibold text-sm text-slate-950 mt-1.5">
                          {entry.title}
                        </h5>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1 whitespace-pre-wrap">
                          {entry.description}
                        </p>

                        {entry.deliverables && entry.deliverables.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {entry.deliverables.map((d) => (
                              <span
                                key={d}
                                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-700"
                              >
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                {d}
                              </span>
                            ))}
                          </div>
                        )}

                        {entry.attachment && (
                          <div className="mt-3 rounded-xl bg-white border border-slate-200 p-3 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2 min-w-0">
                                {entry.attachment.isImage ? (
                                  <ImageIcon className="w-4 h-4 text-blue-600 shrink-0" />
                                ) : (
                                  <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                                )}
                                <span className="font-medium text-slate-900 truncate">
                                  {entry.attachment.name}
                                </span>
                              </div>
                              <span className="font-mono text-[10px] text-slate-500 shrink-0">
                                {formatBytes(entry.attachment.size)}
                              </span>
                            </div>
                            {entry.attachment.isImage && entry.attachment.previewUrl && (
                              <img
                                src={entry.attachment.previewUrl}
                                alt={entry.attachment.name}
                                className="max-h-40 rounded-lg border border-slate-200 object-contain bg-slate-50"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Client Feedback & Document Upload Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-slate-950">
                    ส่งข้อความและแนบเอกสารเพิ่มเติมถึงทีมวิศวกร
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    ข้อความและไฟล์แนบ (รูปภาพ, PDF, DOCX) จะถูกบันทึกลงในไทม์ไลน์โครงการทันทีเพื่อให้ตรวจสอบย้อนหลังได้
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
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white p-3.5 text-base sm:text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
                  />

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xlsx,.zip"
                      onChange={handleFileChange}
                      className="hidden"
                      id="portal-brief-file"
                    />

                    {!selectedFile ? (
                      <label
                        htmlFor="portal-brief-file"
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/40 text-xs font-medium text-slate-700 cursor-pointer transition-colors"
                      >
                        <Paperclip className="w-4 h-4 text-blue-600" />
                        <span>แนบไฟล์เอกสาร / รูปอ้างอิง (สูงสุด 5 MB)</span>
                      </label>
                    ) : (
                      <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          {selectedFile.isImage ? (
                            <ImageIcon className="w-4 h-4 text-blue-600 shrink-0" />
                          ) : (
                            <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 truncate">{selectedFile.name}</p>
                            <p className="font-mono text-[10px] text-slate-500">
                              {formatBytes(selectedFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveSelectedFile}
                          className="p-1 text-slate-500 hover:text-rose-600"
                          aria-label="ลบไฟล์ที่เลือก"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {fileError && <p className="text-xs text-rose-600 mt-1.5 font-medium">{fileError}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={!commentText.trim() && !selectedFile}
                    className="w-full min-h-[44px] sm:h-11 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>บันทึกลงไทม์ไลน์โครงการ</span>
                  </button>

                  {postSuccess && (
                    <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5 font-medium text-center">
                      บันทึกข้อมูลลงในไทม์ไลน์โครงการเรียบร้อยแล้ว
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
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="SahaiTech Client Portal"
      onClick={onClose}
    >
      {portalInner}
    </div>
  );
}
