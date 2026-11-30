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
  SlidersHorizontal,
  User,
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

  const handleAutoFillDemo = (id = 'SHT-2026', pin = '1234') => {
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
      setLoginError('ไม่พบรหัสโปรเจกต์นี้ในระบบ (กดปุ่ม “กรอกรหัสทดลองอัตโนมัติ” เพื่อเข้าสู่โหมดสาธิต)');
      return;
    }
    if (matched.pin !== normalizedPin) {
      setLoginError(`รหัส PIN ไม่ถูกต้อง (สำหรับรหัสตัวอย่าง ${normalizedId} กรุณาใช้ PIN: ${matched.pin})`);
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
  };

  const handleFileChange = (e) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError('ขนาดไฟล์ต้องไม่เกิน 5 MB');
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
      weekLabel: `วันนี้ เวลา ${timestamp} น. · คอมเมนต์จากลูกค้า`,
      author: activeProject.contactPerson,
      authorRole: 'client',
      title:
        selectedFile && !trimmed
          ? `อัปโหลดไฟล์บรีฟเพิ่มเติม: ${selectedFile.name}`
          : 'ข้อความ / บรีฟเพิ่มเติมจากลูกค้า',
      description: trimmed || 'แนบไฟล์เอกสารเพิ่มเติมสำหรับทีมพัฒนาตรวจสอบ',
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

  const handleResetDemoTimeline = () => {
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
      title: `Staging Preview (${activeProject.stagingVersion}): ${activeProject.projectName}`,
    });
  };

  const portalInner = (
    <div
      className={`bg-[#08090A] text-[#F7F8F8] overflow-hidden flex flex-col ${
        mode === 'modal'
          ? 'rounded-t-2xl sm:rounded-2xl max-w-5xl w-full shadow-2xl border-t sm:border border-white/[0.12] max-h-[92dvh]'
          : 'min-h-screen w-full'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Portal Header */}
      <div className="bg-[#0B0C0E] px-5 sm:px-6 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark size={28} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-sm sm:text-[15px] text-[#F7F8F8] truncate">
                SahaiTech Client Portal
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-400">
                <Lock className="w-2.5 h-2.5" />
                PRIVATE TRACKING
              </span>
            </div>
            <p className="text-[11px] text-[#8C929C] truncate">
              ตรวจสอบความคืบหน้าโปรเจกต์ อัปเดตรายสัปดาห์ และส่งไฟล์บรีฟถึงทีมพัฒนา
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mode === 'page' ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-white/[0.1] hover:border-white/[0.2] bg-white/[0.03] text-[#D0D6E0] text-xs font-medium transition-colors"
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
                  className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-white/[0.1] hover:border-white/[0.2] text-[#9DA3AE] hover:text-[#F7F8F8] font-mono text-[11px] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>/track</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดหน้าต่างระบบติดตามงาน"
                className="p-1.5 rounded-lg text-[#9DA3AE] hover:text-[#F7F8F8] hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 overflow-y-auto thin-scroll bg-[#08090A] ${mode === 'page' ? 'py-8' : ''}`}>
        {!activeProject ? (
          /* ===================== LOGIN VIEW ===================== */
          <div className="max-w-md mx-auto px-5 py-10 sm:py-12">
            <div className="linear-card rounded-xl p-6 sm:p-7 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] text-emerald-400 flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#F7F8F8]">เข้าสู่ระบบติดตามสถานะงาน</h3>
                <p className="text-xs sm:text-[13px] text-[#9DA3AE] leading-relaxed">
                  กรอกรหัสโปรเจกต์และรหัส PIN 4 หลักที่ได้รับจากทีมงาน SahaiTech
                </p>
              </div>

              {/* Demo Autofill Box */}
              <div className="rounded-lg bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#D0D6E0] inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#8A94FF]" />
                    โหมดทดลองใช้งาน
                  </span>
                  <span className="font-mono text-[11px] text-[#9FA8FF]">SHT-2026 / 1234</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleAutoFillDemo('SHT-2026', '1234')}
                    className="flex-1 h-8 px-3 rounded-md bg-[#5E6AD2] hover:bg-[#6E7BF2] text-white text-xs font-medium transition-colors"
                  >
                    กรอกรหัสทดลองอัตโนมัติ (75%)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAutoFillDemo('SHT-2027', '5678')}
                    className="h-8 px-3 rounded-md bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-[#D0D6E0] text-xs font-medium transition-colors"
                  >
                    โปรเจกต์เสร็จแล้ว
                  </button>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="portal-project-id" className="block text-xs font-medium text-[#D0D6E0] mb-1.5">
                    รหัสโปรเจกต์ (Project ID)
                  </label>
                  <input
                    id="portal-project-id"
                    type="text"
                    required
                    value={projectIdInput}
                    onChange={(e) => setProjectIdInput(e.target.value)}
                    placeholder="เช่น SHT-2026"
                    className="w-full rounded-lg border border-white/[0.1] bg-[#08090A] px-3.5 py-2.5 font-mono text-base sm:text-sm font-semibold uppercase text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="portal-pin" className="block text-xs font-medium text-[#D0D6E0] mb-1.5">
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
                    className="w-full rounded-lg border border-white/[0.1] bg-[#08090A] px-3.5 py-2.5 font-mono text-base sm:text-sm tracking-[0.35em] font-semibold text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3 py-2">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-10 rounded-lg bg-[#F7F8F8] hover:bg-white text-[#08090A] font-semibold text-sm transition-colors"
                >
                  เข้าสู่ห้องติดตามงาน
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* ===================== DASHBOARD VIEW ===================== */
          <div className="max-w-5xl mx-auto p-5 sm:p-6 space-y-5">
            {/* Project Header */}
            <div className="linear-card rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-white/[0.08] text-[#F7F8F8]">
                    #{activeProject.projectId}
                  </span>
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded border ${
                      activeProject.overallProgress === 100
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                        : 'bg-[#5E6AD2]/15 border-[#5E6AD2]/35 text-[#9FA8FF]'
                    }`}
                  >
                    {activeProject.statusLabel}
                  </span>
                  <span className="text-xs text-[#8C929C]">
                    Lead: <strong className="text-[#D0D6E0] font-medium">{activeProject.leadEngineer}</strong>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-[#F7F8F8]">
                  {activeProject.projectName}
                </h3>
                <p className="text-xs text-[#9DA3AE]">
                  {activeProject.clientName} ({activeProject.contactPerson}) · เริ่มงาน{' '}
                  {activeProject.startDate} · ส่งมอบ{' '}
                  <strong className="text-[#F7F8F8] font-medium">{activeProject.targetLaunchDate}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleLaunchStaging}
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>เปิดลิงก์ทดสอบระบบ ({activeProject.stagingVersion})</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-[#D0D6E0] text-xs font-medium transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>ออก</span>
                </button>
              </div>
            </div>

            {/* 4 Phases Progress Bar */}
            <div className="linear-card rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-sm text-[#F7F8F8]">ความคืบหน้าโครงการทั้ง 4 เฟส</h4>
                  <p className="text-[11px] font-mono text-[#8C929C] mt-0.5">
                    Staging: <span className="text-[#8A94FF]">{activeProject.stagingUrlLabel}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-36 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all"
                      style={{ width: `${activeProject.overallProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-sm font-semibold text-emerald-400">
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
                      className={`p-3.5 rounded-lg border ${
                        isDone
                          ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                          : isInProgress
                          ? 'bg-[#5E6AD2]/10 border-[#5E6AD2]/40'
                          : 'bg-[#08090A] border-white/[0.07]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                        <span
                          className={
                            isDone
                              ? 'text-emerald-400'
                              : isInProgress
                              ? 'text-[#9FA8FF]'
                              : 'text-[#8C929C]'
                          }
                        >
                          PHASE 0{phase.step}
                        </span>
                        <span
                          className={
                            isDone
                              ? 'text-emerald-400'
                              : isInProgress
                              ? 'text-[#9FA8FF]'
                              : 'text-[#8C929C]'
                          }
                        >
                          {phase.progress}%
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[#F7F8F8] leading-snug mb-2">
                        {phase.name}
                      </p>

                      <div className="w-full h-1 rounded-full bg-white/[0.08] overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${
                            isDone ? 'bg-emerald-400' : isInProgress ? 'bg-[#5E6AD2]' : 'bg-white/20'
                          }`}
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>

                      <p className="text-[11px] text-[#9DA3AE] flex items-start gap-1.5">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : isInProgress ? (
                          <CircleDot className="w-3.5 h-3.5 text-[#8A94FF] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[#8C929C] shrink-0 mt-0.5" />
                        )}
                        <span>{phase.note}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom 2-Col: Weekly Timeline + Comment & File Brief Upload */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Timeline */}
              <div className="lg:col-span-7 linear-card rounded-xl p-5">
                <div className="flex items-center justify-between mb-5">
                  <h4 className="font-semibold text-sm text-[#F7F8F8]">
                    ไทม์ไลน์อัปเดตงานรายสัปดาห์ ({timeline.length})
                  </h4>
                  {timeline.length > activeProject.initialTimeline.length && (
                    <button
                      type="button"
                      onClick={handleResetDemoTimeline}
                      className="inline-flex items-center gap-1 text-[11px] text-[#8C929C] hover:text-[#D0D6E0]"
                    >
                      <RotateCcw className="w-3 h-3" />
                      รีเซ็ตตัวอย่าง
                    </button>
                  )}
                </div>

                <div className="space-y-4 border-l border-white/[0.1] ml-2 pl-5">
                  {timeline.map((entry) => {
                    const isClient = entry.authorRole === 'client';
                    return (
                      <div
                        key={entry.id}
                        className={`relative rounded-lg p-4 border ${
                          isClient
                            ? 'bg-[#5E6AD2]/10 border-[#5E6AD2]/35'
                            : 'bg-[#08090A] border-white/[0.07]'
                        }`}
                      >
                        <span
                          className={`absolute -left-[25px] top-5 w-2.5 h-2.5 rounded-full border-2 border-[#0E1013] ${
                            isClient ? 'bg-[#5E6AD2]' : 'bg-emerald-400'
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span
                            className={`font-mono ${
                              isClient ? 'text-[#9FA8FF]' : 'text-emerald-400'
                            }`}
                          >
                            {entry.weekLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#8C929C]">
                            <User className="w-3 h-3" />
                            {entry.author}
                          </span>
                        </div>

                        <h5 className="font-semibold text-[13px] text-[#F7F8F8] mt-1.5">
                          {entry.title}
                        </h5>
                        <p className="text-xs text-[#9DA3AE] leading-relaxed mt-1 whitespace-pre-wrap">
                          {entry.description}
                        </p>

                        {entry.deliverables && entry.deliverables.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {entry.deliverables.map((d) => (
                              <span
                                key={d}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-[#D0D6E0]"
                              >
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                {d}
                              </span>
                            ))}
                          </div>
                        )}

                        {entry.attachment && (
                          <div className="mt-3 rounded-lg bg-[#0E1013] border border-white/[0.1] p-2.5 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2 min-w-0">
                                {entry.attachment.isImage ? (
                                  <ImageIcon className="w-4 h-4 text-[#8A94FF] shrink-0" />
                                ) : (
                                  <FileText className="w-4 h-4 text-[#8A94FF] shrink-0" />
                                )}
                                <span className="font-medium text-[#F7F8F8] truncate">
                                  {entry.attachment.name}
                                </span>
                              </div>
                              <span className="font-mono text-[10px] text-[#8C929C] shrink-0">
                                {formatBytes(entry.attachment.size)}
                              </span>
                            </div>
                            {entry.attachment.isImage && entry.attachment.previewUrl && (
                              <img
                                src={entry.attachment.previewUrl}
                                alt={entry.attachment.name}
                                className="max-h-40 rounded-md border border-white/[0.1] object-contain bg-[#08090A]"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Client Comment & File Brief Upload */}
              <div className="lg:col-span-5 linear-card rounded-xl p-5 space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-[#F7F8F8]">
                    ฝากคอมเมนต์ หรืออัปโหลดไฟล์บรีฟเพิ่มเติม
                  </h4>
                  <p className="text-xs text-[#9DA3AE] mt-1 leading-relaxed">
                    ข้อความและไฟล์แนบ (รูปภาพ, PDF, DOCX) จะขึ้นบนไทม์ไลน์โครงการทันที
                  </p>
                </div>

                <form onSubmit={handlePostComment} className="space-y-3">
                  <label htmlFor="portal-comment" className="sr-only">
                    คอมเมนต์หรือรายละเอียดเพิ่มเติมถึงทีมพัฒนา
                  </label>
                  <textarea
                    id="portal-comment"
                    rows={4}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="เช่น ขอเพิ่มช่องกรอกเลขผู้เสียภาษีในใบเสร็จ หรือแนบไฟล์โลโก้ใหม่..."
                    className="w-full rounded-lg border border-white/[0.1] bg-[#08090A] p-3 text-base sm:text-xs text-[#F7F8F8] placeholder:text-[#8C929C] focus:border-[#5E6AD2] focus:outline-none"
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
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg border border-dashed border-white/[0.16] hover:border-[#5E6AD2] bg-[#08090A] text-xs font-medium text-[#D0D6E0] cursor-pointer transition-colors"
                      >
                        <Paperclip className="w-3.5 h-3.5 text-[#8A94FF]" />
                        <span>แนบไฟล์บรีฟ / รูปตัวอย่าง (สูงสุด 5 MB)</span>
                      </label>
                    ) : (
                      <div className="rounded-lg bg-[#5E6AD2]/15 border border-[#5E6AD2]/35 p-2.5 flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          {selectedFile.isImage ? (
                            <ImageIcon className="w-4 h-4 text-[#9FA8FF] shrink-0" />
                          ) : (
                            <FileText className="w-4 h-4 text-[#9FA8FF] shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-[#F7F8F8] truncate">{selectedFile.name}</p>
                            <p className="font-mono text-[10px] text-[#9DA3AE]">
                              {formatBytes(selectedFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveSelectedFile}
                          className="p-1 text-[#9DA3AE] hover:text-rose-400"
                          aria-label="ลบไฟล์ที่เลือก"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {fileError && <p className="text-xs text-rose-400 mt-1.5">{fileError}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={!commentText.trim() && !selectedFile}
                    className="w-full h-10 px-4 rounded-lg bg-[#5E6AD2] hover:bg-[#6E7BF2] disabled:bg-white/[0.06] disabled:text-[#8C929C] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ส่งขึ้นไทม์ไลน์โปรเจกต์</span>
                  </button>

                  {postSuccess && (
                    <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-2 text-center">
                      บันทึกขึ้นไทม์ไลน์เรียบร้อยแล้ว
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="SahaiTech Client Portal"
      onClick={onClose}
    >
      {portalInner}
    </div>
  );
}
