import React, { useState, useEffect, useRef, useMemo } from 'react';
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
  Clock,
  Calendar,
  MessageSquare,
  FolderOpen,
  Layers,
  Filter,
  Sparkles,
  BookOpen,
  Play,
  Palette,
  CreditCard,
  Key,
  AlertCircle,
  Plus,
  ChevronDown,
  History,
  ShieldCheck,
  Maximize2,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import {
  loadPortalProjects,
  updateSingleProject,
  PORTAL_STORE_KEY,
  getLatestTeamPhaseDetail,
  getPhaseDisplayTitle,
} from '../data/portalStore';
import { BrandMark } from './BrandMark';

const STORAGE_KEY_PREFIX = 'sahaitech_portal_timeline_v1_';
const APPROVED_TASKS_PREFIX = 'sahaitech_portal_approved_tasks_v1_';
const MEETINGS_STORAGE_PREFIX = 'sahaitech_portal_meetings_v1_';

const TIME_SLOTS = [
  { id: 0, label: '09:00' },
  { id: 1, label: '11:00' },
  { id: 2, label: '13:30' },
];

const STATUS_META = {
  completed: {
    label: 'เสร็จสิ้น',
    pillClass: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    cardClass: 'bg-white border-[#E5E5E5] text-[#161616] hover:border-emerald-400',
    barTrack: 'bg-slate-100',
    barFill: 'bg-emerald-500',
    avatarClass: 'bg-[#F5F5F5] text-[#161616] border-white',
  },
  in_progress: {
    label: 'กำลังพัฒนา',
    pillClass: 'bg-[#161616] border-[#161616] text-white',
    cardClass: 'bg-[#161616] border-[#161616] text-white hover:bg-[#222222]',
    barTrack: 'bg-white/15',
    barFill: 'bg-[#2563EB]',
    avatarClass: 'bg-white/15 text-white border-[#161616]',
  },
  review: {
    label: 'รอตรวจรับ',
    pillClass: 'bg-blue-50 border-blue-200 text-[#2563EB]',
    cardClass: 'bg-[#2563EB] border-[#2563EB] text-white hover:bg-[#1D4ED8]',
    barTrack: 'bg-white/25',
    barFill: 'bg-white',
    avatarClass: 'bg-white/20 text-white border-[#2563EB]',
  },
  pending: {
    label: 'รอดำเนินการ',
    pillClass: 'bg-[#F5F5F5] border-[#E5E5E5] text-[#666666]',
    cardClass: 'bg-[#F5F5F5] border-[#E5E5E5] text-[#505050] hover:border-[#CCCCCC]',
    barTrack: 'bg-slate-200',
    barFill: 'bg-slate-400',
    avatarClass: 'bg-white text-[#505050] border-[#F5F5F5]',
  },
};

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
  onOpenAdmin,
  suspendEscape = false,
}) {
  const [projectsMap, setProjectsMap] = useState(() => loadPortalProjects());
  const [projectIdInput, setProjectIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeProjectId, setActiveProjectId] = useState(null);

  // Dashboard navigation & Task Management state
  const [activeNav, setActiveNav] = useState('tracker'); // 'tracker' | 'info' | 'timeline' | 'files'
  const [calendarView, setCalendarView] = useState('week'); // 'month' | 'day' | 'week'
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState(null); // null | 1 | 2 | 3 | 4
  const [selectedTask, setSelectedTask] = useState(null);
  const [expandedPhaseDetail, setExpandedPhaseDetail] = useState(null);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [approvedTaskIds, setApprovedTaskIds] = useState([]);

  // Multi-round meeting history state
  const [meetings, setMeetings] = useState([]);
  const [expandedMeetingId, setExpandedMeetingId] = useState(null);
  const [addingMeeting, setAddingMeeting] = useState(false);
  const [newMeetingTitle, setNewMeetingTitle] = useState('');
  const [newMeetingSummary, setNewMeetingSummary] = useState('');
  const [newMeetingDecision, setNewMeetingDecision] = useState('');

  // Timeline & file attachment state
  const [timeline, setTimeline] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const fileInputRef = useRef(null);

  const activeProject = activeProjectId ? projectsMap[activeProjectId] : null;

  useEffect(() => {
    const syncStore = () => setProjectsMap(loadPortalProjects());
    const onStorage = (e) => {
      if (e.key === PORTAL_STORE_KEY) syncStore();
    };
    window.addEventListener('sahaitech-portal-updated', syncStore);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('sahaitech-portal-updated', syncStore);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProj = params.get('project');
    const latest = loadPortalProjects();
    if (paramProj && latest[paramProj.toUpperCase()]) {
      setProjectIdInput(paramProj.toUpperCase());
    }
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${activeProject.projectId}`);
      setTimeline(saved ? JSON.parse(saved) : activeProject.initialTimeline);
    } catch {
      setTimeline(activeProject.initialTimeline);
    }
    try {
      const savedApproved = localStorage.getItem(
        `${APPROVED_TASKS_PREFIX}${activeProject.projectId}`
      );
      setApprovedTaskIds(savedApproved ? JSON.parse(savedApproved) : []);
    } catch {
      setApprovedTaskIds([]);
    }
    const defaultMeetings = activeProject.projectBrief?.meetingHistory || [];
    try {
      const savedMeetings = localStorage.getItem(
        `${MEETINGS_STORAGE_PREFIX}${activeProject.projectId}`
      );
      const parsedMeetings = savedMeetings ? JSON.parse(savedMeetings) : defaultMeetings;
      setMeetings(parsedMeetings);
      setExpandedMeetingId(parsedMeetings[0]?.id || null);
    } catch {
      setMeetings(defaultMeetings);
      setExpandedMeetingId(defaultMeetings[0]?.id || null);
    }
    setAddingMeeting(false);
    setActiveNav('tracker');
    setCalendarView('week');
    setSelectedPhaseFilter(null);
    setSelectedTask(null);
  }, [activeProject]);

  useEffect(() => {
    if (mode !== 'modal' || !isOpen || suspendEscape) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (previewMedia) {
          setPreviewMedia(null);
        } else if (selectedTask) {
          setSelectedTask(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, isOpen, suspendEscape, previewMedia, selectedTask, onClose]);

  const resolvedTasks = useMemo(() => {
    if (!activeProject?.tasks) return [];
    return activeProject.tasks.map((t) =>
      approvedTaskIds.includes(t.id)
        ? { ...t, status: 'completed', progress: 100 }
        : t
    );
  }, [activeProject, approvedTaskIds]);

  const filteredTasks = useMemo(() => {
    if (!selectedPhaseFilter) return resolvedTasks;
    return resolvedTasks.filter((t) => t.phaseStep === selectedPhaseFilter);
  }, [resolvedTasks, selectedPhaseFilter]);

  const allDeliverables = useMemo(() => {
    if (!activeProject) return [];
    const items = [];
    resolvedTasks.forEach((t) => {
      if (t.deliverable) {
        items.push({
          id: `del-${t.id}`,
          name: t.deliverable,
          source: `ระยะที่ 0${t.phaseStep} · ${t.title}`,
          status: t.status,
          type: 'deliverable',
        });
      }
    });
    timeline.forEach((entry) => {
      if (entry.attachment) {
        items.push({
          id: `att-${entry.id}`,
          name: entry.attachment.name,
          source: `${entry.author} · ${entry.weekLabel}`,
          size: entry.attachment.size,
          isImage: entry.attachment.isImage,
          previewUrl: entry.attachment.previewUrl,
          status: 'completed',
          type: 'attachment',
        });
      }
    });
    return items;
  }, [activeProject, resolvedTasks, timeline]);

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
    const latestProjects = loadPortalProjects();
    setProjectsMap(latestProjects);
    const matched = latestProjects[normalizedId];

    if (!matched) {
      setLoginError(
        'ไม่พบรหัสโครงการนี้ในระบบ กรุณาตรวจสอบรหัสโครงการหรือเลือกดูข้อมูลโครงการตัวอย่างด้านบน'
      );
      return;
    }
    if (matched.pin !== normalizedPin) {
      setLoginError(
        `รหัส PIN ไม่ถูกต้อง (รหัส PIN สำหรับโครงการตัวอย่าง ${normalizedId} คือ ${matched.pin})`
      );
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
    setSelectedTask(null);
  };

  const handleApproveTask = (task) => {
    if (!activeProject || !task) return;
    if (approvedTaskIds.includes(task.id)) return;
    const nextApproved = [...approvedTaskIds, task.id];
    setApprovedTaskIds(nextApproved);
    setSelectedTask({ ...task, status: 'completed', progress: 100 });
    try {
      localStorage.setItem(
        `${APPROVED_TASKS_PREFIX}${activeProject.projectId}`,
        JSON.stringify(nextApproved)
      );
    } catch {
      // ignore
    }
  };

  const handleAddMeetingRound = (e) => {
    e.preventDefault();
    if (!activeProject || !newMeetingTitle.trim()) return;
    const nextRound = (meetings[0]?.round || meetings.length) + 1;
    const nowTime = new Date().toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const decisionsList = newMeetingDecision
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newEntry = {
      id: `mtg-custom-${Date.now()}`,
      round: nextRound,
      date: `วันนี้ · ${nowTime} น.`,
      channel: 'บันทึกการพูดคุยเพิ่มเติม',
      tag: `รอบที่ ${nextRound}`,
      tagType: 'change',
      title: newMeetingTitle.trim(),
      attendees: `${activeProject.contactPerson}, ${activeProject.leadEngineer}`,
      summary: newMeetingSummary.trim() || 'บันทึกสรุปการพูดคุยเพิ่มเติมระหว่างดำเนินการ',
      decisions:
        decisionsList.length > 0
          ? decisionsList
          : ['บันทึกความต้องการเพิ่มเติมไว้ในประวัติโครงการเรียบร้อย'],
    };

    const nextMeetings = [newEntry, ...meetings];
    setMeetings(nextMeetings);
    setExpandedMeetingId(newEntry.id);
    setNewMeetingTitle('');
    setNewMeetingSummary('');
    setNewMeetingDecision('');
    setAddingMeeting(false);
    try {
      localStorage.setItem(
        `${MEETINGS_STORAGE_PREFIX}${activeProject.projectId}`,
        JSON.stringify(nextMeetings)
      );
    } catch {
      // ignore
    }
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
    updateSingleProject(activeProject.projectId, (proj) => ({
      ...proj,
      initialTimeline: [newItem, ...(proj.initialTimeline || [])],
    }));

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
      localStorage.setItem(
        `${STORAGE_KEY_PREFIX}${activeProject.projectId}`,
        JSON.stringify(storable)
      );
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

  const reviewCount = resolvedTasks.filter((t) => t.status === 'review').length;

  const portalInner = (
    <div
      className={`bg-[#F5F5F5] text-[#161616] overflow-hidden flex flex-col ${
        mode === 'modal'
          ? 'rounded-t-2xl sm:rounded-2xl max-w-6xl w-full shadow-2xl border border-[#E5E5E5] max-h-[94dvh]'
          : 'min-h-screen w-full'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Executive Dark Header */}
      <div className="bg-[#161616] text-white px-4 sm:px-6 py-3.5 border-b border-white/[0.1] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark size={26} />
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
              ระบบติดตามความคืบหน้าโครงการ ตาราง Task Management และส่งเอกสารถึงทีมวิศวกร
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
                  className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg border border-white/[0.14] hover:border-white/[0.28] text-slate-300 hover:text-white font-mono text-[11px] transition-colors"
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
                className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 overflow-y-auto thin-scroll bg-[#F8F9FA]">
        {!activeProject ? (
          /* ===================== LOGIN VIEW ===================== */
          <div className="max-w-md mx-auto px-4 sm:px-5 py-10 sm:py-14">
            <div className="bg-white rounded-2xl border border-[#EBEBEB] p-6 sm:p-8 shadow-sm space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#161616]">
                  เข้าสู่ระบบติดตามความคืบหน้าโครงการ
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  กรอกรหัสโครงการและรหัส PIN 4 หลักที่ได้รับจากทีมงาน SahaiTech
                </p>
              </div>

              {/* Formal Sample Project Access Box */}
              <div className="rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#161616] inline-flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5 text-[#2563EB]" />
                    ดูข้อมูลโครงการตัวอย่าง
                  </span>
                  <span className="font-mono text-[11px] text-[#878787]">SHT-2026 / 1234</span>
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
                    className="min-h-[38px] px-3 rounded-lg bg-white hover:bg-[#EBEBEB]/60 border border-[#DDDDDD] text-[#161616] text-xs font-semibold transition-colors"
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
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 font-mono text-base sm:text-sm font-semibold uppercase text-[#161616] placeholder:text-[#A3A3A3] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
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
                    maxLength={4}
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="••••"
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-2.5 font-mono text-base sm:text-sm tracking-[0.35em] font-semibold text-[#161616] placeholder:text-[#A3A3A3] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 font-medium">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[44px] sm:h-11 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors"
                >
                  เข้าสู่ระบบติดตามโครงการ
                </button>
              </form>

              {onOpenAdmin && (
                <div className="pt-3 border-t border-[#EBEBEB] flex items-center justify-between text-xs">
                  <span className="text-[#878787]">สำหรับทีมงาน SahaiTech</span>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#161616] hover:text-[#2563EB] transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>เปิดหน้า Admin (/admin)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ===================== DASHBOARD 2-PANE VIEW (SAHAITECH THEME) ===================== */
          <div className="flex flex-col lg:flex-row min-h-full">
            {/* LEFT SIDEBAR (Desktop) */}
            <aside className="hidden lg:flex w-56 shrink-0 bg-white border-r border-[#EBEBEB] flex-col justify-between p-4">
              <div className="space-y-6">
                {/* Project ID Badge */}
                <div className="flex items-center gap-2.5 px-2 pt-1">
                  <div className="w-8 h-8 rounded-lg bg-[#161616] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                    ST
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#161616] text-white">
                      #{activeProject.projectId}
                    </span>
                    <p className="text-[11px] text-[#878787] truncate mt-0.5">
                      ความคืบหน้ารวม {activeProject.overallProgress}%
                    </p>
                  </div>
                </div>

                {/* Main Menu Group */}
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#878787] mb-1.5">
                    Main
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveNav('tracker')}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeNav === 'tracker'
                        ? 'bg-[#161616] text-white shadow-xs'
                        : 'text-[#505050] hover:bg-[#F5F5F5] hover:text-[#161616]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>Task Tracker</span>
                    </span>
                    {reviewCount > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          activeNav === 'tracker'
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-blue-50 text-[#2563EB]'
                        }`}
                      >
                        {reviewCount}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('info')}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeNav === 'info'
                        ? 'bg-[#161616] text-white shadow-xs'
                        : 'text-[#505050] hover:bg-[#F5F5F5] hover:text-[#161616]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>ข้อมูลโครงการ</span>
                    </span>
                    <span
                      className={`text-[10px] font-mono ${
                        activeNav === 'info' ? 'text-white/75' : 'text-[#878787]'
                      }`}
                    >
                      Ref
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('timeline')}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeNav === 'timeline'
                        ? 'bg-[#161616] text-white shadow-xs'
                        : 'text-[#505050] hover:bg-[#F5F5F5] hover:text-[#161616]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Layers className="w-4 h-4 shrink-0" />
                      <span>รายงานรายสัปดาห์</span>
                    </span>
                    <span
                      className={`text-[10px] font-mono ${
                        activeNav === 'timeline' ? 'text-white/75' : 'text-[#878787]'
                      }`}
                    >
                      {timeline.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('files')}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      activeNav === 'files'
                        ? 'bg-[#161616] text-white shadow-xs'
                        : 'text-[#505050] hover:bg-[#F5F5F5] hover:text-[#161616]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      <span>ไฟล์ส่งมอบ</span>
                    </span>
                    <span
                      className={`text-[10px] font-mono ${
                        activeNav === 'files' ? 'text-white/75' : 'text-[#878787]'
                      }`}
                    >
                      {allDeliverables.length}
                    </span>
                  </button>
                </div>

                {/* Communication Group */}
                <div className="space-y-1">
                  <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#878787] mb-1.5">
                    Communication
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveNav('timeline')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#505050] hover:bg-[#F5F5F5] hover:text-[#161616] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>ทีมวิศวกร</span>
                    </span>
                    <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white font-mono text-[10px] font-bold inline-flex items-center justify-center">
                      {timeline.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleLaunchStaging}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#2563EB] hover:bg-blue-50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    <span className="truncate">เปิดระบบ Staging</span>
                  </button>
                </div>
              </div>

              {/* Sidebar Footer Actions */}
              <div className="pt-4 border-t border-[#EBEBEB] space-y-2">
                <button
                  type="button"
                  onClick={handleCopyProjectLink}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#161616] text-xs font-semibold transition-colors"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>คัดลอกลิงก์แล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>คัดลอกลิงก์โครงการ</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#EBEBEB] hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-[#666666] text-xs font-semibold transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>ออกจากระบบ</span>
                </button>
              </div>
            </aside>

            {/* MAIN CONTENT WORKSPACE */}
            <div className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 space-y-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {/* Mobile Tab Bar */}
              <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setActiveNav('tracker')}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    activeNav === 'tracker'
                      ? 'bg-[#161616] text-white border-[#161616]'
                      : 'bg-white text-[#505050] border-[#EBEBEB]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Task Tracker</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNav('info')}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    activeNav === 'info'
                      ? 'bg-[#161616] text-white border-[#161616]'
                      : 'bg-white text-[#505050] border-[#EBEBEB]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>ข้อมูลโครงการ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNav('timeline')}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    activeNav === 'timeline'
                      ? 'bg-[#161616] text-white border-[#161616]'
                      : 'bg-white text-[#505050] border-[#EBEBEB]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>รายงาน ({timeline.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveNav('files')}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    activeNav === 'files'
                      ? 'bg-[#161616] text-white border-[#161616]'
                      : 'bg-white text-[#505050] border-[#EBEBEB]'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>ไฟล์ส่งมอบ ({allDeliverables.length})</span>
                </button>
              </div>

              {/* Project Header Strip */}
              <div className="bg-white rounded-2xl border border-[#EBEBEB] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-[0_2px_10px_rgba(22,22,22,0.03)]">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#161616] text-white">
                      #{activeProject.projectId}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                        activeProject.overallProgress === 100
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-blue-50 border-blue-200 text-[#2563EB]'
                      }`}
                    >
                      {activeProject.statusLabel}
                    </span>
                    <span className="text-xs text-[#666666]">
                      หัวหน้าทีมพัฒนา:{' '}
                      <strong className="text-[#161616]">{activeProject.leadEngineer}</strong>
                    </span>
                  </div>

                  <h3 className="font-hero-thai text-base sm:text-lg font-bold text-[#161616] leading-snug">
                    {activeProject.projectName}
                  </h3>
                  <p className="text-xs text-[#666666]">
                    {activeProject.clientName} ({activeProject.contactPerson}) · เริ่มดำเนินการ{' '}
                    {activeProject.startDate} · กำหนดส่งมอบ{' '}
                    <strong className="text-[#161616]">{activeProject.targetLaunchDate}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleLaunchStaging}
                    className="inline-flex items-center gap-2 min-h-[38px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors shadow-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>เปิดระบบทดสอบ ({activeProject.stagingVersion})</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="lg:hidden inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#161616] text-xs font-medium transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>ออก</span>
                  </button>
                </div>
              </div>

              {/* ==================== TAB 1: TASK TRACKER (4 PHASE CARDS + TASK MANAGEMENT) ==================== */}
              {activeNav === 'tracker' && (
                <div className="space-y-5">
                  {/* 4 Phase Summary Cards (SahaiTech Monochrome + Cobalt + Emerald) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                    {activeProject.phases.map((phase) => {
                      const isDone = phase.status === 'completed';
                      const isInProgress = phase.status === 'in_progress';
                      const isSelected = selectedPhaseFilter === phase.step;
                      const latestTeamItem = getLatestTeamPhaseDetail(phase);
                      const displayTitle = getPhaseDisplayTitle(phase);
                      const hasTeamWork = Boolean(displayTitle);

                      return (
                        <div
                          key={phase.step}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            if (window.getSelection()?.toString()) return;
                            setSelectedPhaseFilter((prev) =>
                              prev === phase.step ? null : phase.step
                            );
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedPhaseFilter((prev) =>
                                prev === phase.step ? null : phase.step
                              );
                            }
                          }}
                          className={`group text-left rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-3.5 select-text cursor-pointer ${
                            isInProgress
                              ? 'bg-[#161616] text-white border-[#161616] shadow-[0_12px_28px_rgba(22,22,22,0.16)]'
                              : isDone
                              ? 'bg-white text-[#161616] border-[#E5E5E5] hover:border-emerald-400 shadow-[0_4px_14px_rgba(22,22,22,0.03)]'
                              : 'bg-[#F5F5F5] text-[#505050] border-[#E5E5E5] hover:border-[#CCCCCC]'
                          } ${isSelected ? 'ring-2 ring-[#2563EB] ring-offset-2' : ''}`}
                        >
                          <div className="space-y-2.5 w-full">
                            {/* Top Row: Phase Number + Percentage */}
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-hero-thai text-sm font-bold ${
                                  isInProgress
                                    ? 'text-white'
                                    : isDone
                                    ? 'text-[#161616]'
                                    : 'text-[#666666]'
                                }`}
                              >
                                ระยะที่ 0{phase.step}
                              </span>
                              <span
                                className={`font-mono text-sm font-bold ${
                                  isInProgress
                                    ? 'text-[#60A5FA]'
                                    : isDone
                                    ? 'text-emerald-600'
                                    : 'text-[#878787]'
                                }`}
                              >
                                {phase.progress}%
                              </span>
                            </div>

                            {/* Crisp Progress Bar */}
                            <div
                              className={`w-full h-1.5 rounded-full overflow-hidden ${
                                isInProgress ? 'bg-white/15' : 'bg-[#EBEBEB]'
                              }`}
                            >
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isDone
                                    ? 'bg-emerald-500'
                                    : isInProgress
                                    ? 'bg-[#2563EB]'
                                    : 'bg-[#BDBDBD]'
                                }`}
                                style={{ width: `${phase.progress}%` }}
                              />
                            </div>

                            {/* Phase Title (Synced from Header custom title or latest Team detail; empty state if none) */}
                            {hasTeamWork ? (
                              <p
                                className={`text-[13px] font-bold leading-snug pt-0.5 ${
                                  isInProgress ? 'text-white' : 'text-[#161616]'
                                }`}
                              >
                                {displayTitle}
                              </p>
                            ) : (
                              <p
                                className={`text-[13px] font-semibold leading-snug pt-0.5 ${
                                  isInProgress ? 'text-slate-400' : 'text-[#878787]'
                                }`}
                              >
                                ยังไม่มีงานในเฟสนี้
                              </p>
                            )}
                          </div>

                          {/* Bottom Status Icon + Note */}
                          <div className="space-y-2 pt-1">
                            <div className="flex items-start gap-2">
                              {hasTeamWork && isDone ? (
                                <span className="w-5 h-5 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </span>
                              ) : hasTeamWork && isInProgress ? (
                                <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                                  <CircleDot className="w-3 h-3" />
                                </span>
                              ) : (
                                <span className="w-5 h-5 rounded-full bg-white border border-[#D4D4D4] text-[#A3A3A3] inline-flex items-center justify-center shrink-0 mt-0.5">
                                  <Circle className="w-2.5 h-2.5" />
                                </span>
                              )}
                              <span
                                className={`text-[11.5px] leading-relaxed line-clamp-2 ${
                                  isInProgress ? 'text-slate-300' : 'text-[#666666]'
                                }`}
                              >
                                {hasTeamWork
                                  ? latestTeamItem?.description || phase.note || 'ทีมงานกำลังดำเนินการ'
                                  : (phase.details?.length || 0) > 0
                                  ? 'รอทีมงานอัปเดตงานในเฟสนี้'
                                  : 'รอทีมงานเพิ่มรายละเอียดงาน'}
                              </span>
                            </div>

                            {phase.details && phase.details.length > 0 && (
                              <div
                                className={`text-[10.5px] font-semibold inline-flex items-center gap-1 pt-1 ${
                                  isInProgress ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                                }`}
                              >
                                <FileText className="w-3 h-3" />
                                <span>
                                  {isSelected
                                    ? `กำลังดูรายละเอียด (${phase.details.length})`
                                    : `คลิกดูรายละเอียด (${phase.details.length} รายการ)`}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Selected Phase Detail Drawer (Synced from Admin!) */}
                  {selectedPhaseFilter && (() => {
                    const activePhaseObj = activeProject.phases.find(
                      (p) => p.step === selectedPhaseFilter
                    );
                    if (!activePhaseObj) return null;
                    const phaseDetails = activePhaseObj.details || [];
                    const activeDisplayTitle = getPhaseDisplayTitle(activePhaseObj);
                    const typeLabels = {
                      requirement: { label: 'Requirement', actor: 'client', cls: 'bg-[#161616] text-white border-[#161616]' },
                      revision: { label: 'ลูกค้าขอปรับแก้', actor: 'client', cls: 'bg-blue-50 text-[#2563EB] border-blue-200' },
                      note: { label: 'บันทึกเพิ่มเติม', actor: 'client', cls: 'bg-[#F5F5F5] text-[#505050] border-[#E5E5E5]' },
                      team_progress: { label: 'ทีมงานกำลังแก้ไข', actor: 'team', cls: 'bg-[#2563EB] text-white border-[#2563EB]' },
                      team_ui: { label: 'ปรับแก้ UI / ระบบ', actor: 'team', cls: 'bg-[#161616] text-white border-[#161616]' },
                      deliverable: { label: 'ส่งมอบงาน', actor: 'team', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                    };
                    return (
                      <div className="bg-white rounded-2xl border border-[#2563EB]/35 p-4 sm:p-5 shadow-2xs space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#161616] text-white">
                              ระยะที่ 0{activePhaseObj.step}
                            </span>
                            <h4 className="font-hero-thai text-sm sm:text-base font-bold text-[#161616]">
                              รายละเอียด: {activeDisplayTitle || 'ยังไม่มีงานในเฟสนี้'} ({phaseDetails.length} รายการ)
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedPhaseFilter(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#161616]"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>ปิดรายละเอียด</span>
                          </button>
                        </div>

                        {phaseDetails.length === 0 ? (
                          <p className="text-xs text-[#878787] py-2">
                            ยังไม่มีรายการรายละเอียดเพิ่มเติมในระยะนี้
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {phaseDetails.map((item, idx) => {
                              const tm = typeLabels[item.type] || typeLabels.note;
                              const isTeamItem = item.actor === 'team' || tm.actor === 'team';
                              return (
                                <div
                                  key={item.id}
                                  className={`rounded-xl border p-3.5 space-y-1.5 ${
                                    isTeamItem
                                      ? 'bg-blue-50/55 border-blue-200'
                                      : 'bg-[#FAFAFA] border-[#EBEBEB]'
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="font-mono text-[10px] font-bold text-[#878787]">
                                        #{idx + 1}
                                      </span>
                                      <span
                                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                          isTeamItem
                                            ? 'bg-[#2563EB]/15 text-[#2563EB]'
                                            : 'bg-white border border-[#E5E5E5] text-[#505050]'
                                        }`}
                                      >
                                        {isTeamItem ? '🛠️ ทีมงาน' : '👤 ลูกค้า'}
                                      </span>
                                      <span
                                        className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${tm.cls}`}
                                      >
                                        {tm.label}
                                      </span>
                                    </div>
                                    <span
                                      className={`text-[10.5px] font-semibold px-2 py-0.5 rounded ${
                                        item.done
                                          ? 'bg-emerald-50 text-emerald-700'
                                          : 'bg-blue-50 text-[#2563EB]'
                                      }`}
                                    >
                                      {item.done ? 'เรียบร้อย ✓' : 'กำลังดำเนินการ'}
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-[13px] font-bold text-[#161616]">
                                    {item.title}
                                  </p>
                                  <p className="text-xs text-[#666666] leading-relaxed">
                                    {item.description}
                                  </p>
                                  {item.attachments && item.attachments.length > 0 && (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1.5">
                                      {item.attachments.map((att) => (
                                        <button
                                          key={att.id}
                                          type="button"
                                          onClick={() =>
                                            setPreviewMedia({
                                              type: att.type === 'youtube' ? 'youtube' : att.type,
                                              src: att.type === 'youtube' ? att.embedUrl : att.src,
                                              title: item.title,
                                              tag: isTeamItem ? 'ทีมงาน' : 'ลูกค้า',
                                              note: att.name || item.description,
                                            })
                                          }
                                          className="group relative aspect-video rounded-lg overflow-hidden border border-[#D4D4D4] bg-[#161616] text-left focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                                        >
                                          {att.type === 'image' ? (
                                            <img
                                              src={att.src}
                                              alt={att.name || item.title}
                                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                          ) : att.type === 'video' ? (
                                            <>
                                              <video
                                                src={att.src}
                                                muted
                                                className="w-full h-full object-cover opacity-80"
                                              />
                                              <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                                                <span className="w-8 h-8 rounded-full bg-white/95 text-[#161616] flex items-center justify-center shadow">
                                                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                                </span>
                                              </span>
                                            </>
                                          ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-[#161616] text-white px-2">
                                              <span className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center shadow">
                                                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                              </span>
                                              <span className="text-[10px] font-semibold text-slate-200 truncate max-w-full">
                                                วิดีโอ YouTube
                                              </span>
                                            </div>
                                          )}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#EBEBEB]/80">
                                    <p className="font-mono text-[10px] text-[#878787]">
                                      อัปเดต: {item.date}
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedPhaseDetail({
                                          item,
                                          idx,
                                          phaseStep: activePhaseObj.step,
                                          phaseTitle: activeDisplayTitle || `ระยะที่ 0${activePhaseObj.step}`,
                                          isTeamItem,
                                          typeMeta: tm,
                                        })
                                      }
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#161616] text-[#161616] hover:text-white border border-[#D4D4D4] hover:border-[#161616] text-[11px] font-semibold transition-colors"
                                    >
                                      <Maximize2 className="w-3 h-3" />
                                      <span>ขยายดูเต็มจอ</span>
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* ==================== TASK MANAGEMENT PANEL ==================== */}
                  <div className="bg-white rounded-2xl border border-[#EBEBEB] shadow-[0_4px_20px_rgba(22,22,22,0.03)] overflow-hidden">
                    {/* Task Management Header Bar */}
                    <div className="px-4 sm:px-6 py-4 border-b border-[#EBEBEB] flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="font-hero-thai text-base sm:text-lg font-bold text-[#161616]">
                          Task Management
                        </h4>
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#505050] bg-[#F5F5F5] border border-[#EBEBEB] px-3 py-1 rounded-full">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{activeProject.dateRangeFull}</span>
                        </span>

                        {selectedPhaseFilter && (
                          <button
                            type="button"
                            onClick={() => setSelectedPhaseFilter(null)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] hover:bg-blue-100 transition-colors"
                          >
                            <Filter className="w-3 h-3" />
                            <span>เฉพาะระยะที่ 0{selectedPhaseFilter}</span>
                            <X className="w-3 h-3 ml-0.5" />
                          </button>
                        )}
                      </div>

                      {/* Month / Day / Week Pill Switcher */}
                      <div className="inline-flex items-center bg-[#F5F5F5] border border-[#EBEBEB] p-1 rounded-full self-start md:self-auto">
                        {[
                          { id: 'month', label: 'Month' },
                          { id: 'day', label: 'Day' },
                          { id: 'week', label: 'Week' },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setCalendarView(tab.id)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                              calendarView === tab.id
                                ? 'bg-[#2563EB] text-white shadow-xs'
                                : 'text-[#666666] hover:text-[#161616]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Legend Strip */}
                    <div className="px-4 sm:px-6 py-2.5 bg-[#FAFAFA] border-b border-[#EBEBEB] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#666666]">
                      <div className="flex flex-wrap items-center gap-3.5">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          เสร็จสิ้น
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#161616]" />
                          กำลังพัฒนา
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                          รอลูกค้าตรวจรับ
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          รอดำเนินการ
                        </span>
                      </div>
                      <span className="text-[11px] text-[#878787]">
                        คลิกที่การ์ดงานเพื่อดูรายละเอียดและกดตรวจรับ
                      </span>
                    </div>

                    {/* ---------- VIEW A: WEEK CALENDAR GRID (DEFAULT) ---------- */}
                    {calendarView === 'week' && (
                      <div className="overflow-x-auto thin-scroll">
                        <div className="min-w-[780px] p-4 sm:p-5">
                          {/* Day Column Headers */}
                          <div className="grid grid-cols-[62px_repeat(7,minmax(0,1fr))] gap-2 mb-3">
                            <div />
                            {(activeProject.activeWeekDays || []).map((day, idx) => (
                              <div
                                key={day.short}
                                className={`text-center py-2 px-1 rounded-xl border ${
                                  day.isToday
                                    ? 'bg-[#161616] text-white border-[#161616]'
                                    : 'bg-white text-[#505050] border-transparent'
                                }`}
                              >
                                <div className="text-xs font-bold">{day.short}</div>
                                <div
                                  className={`font-mono text-[10px] mt-0.5 ${
                                    day.isToday ? 'text-slate-300' : 'text-[#878787]'
                                  }`}
                                >
                                  {day.date}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Time Rows + Live Blue Indicator Line */}
                          <div className="relative space-y-2.5">
                            {/* Subtle Blue Current-Time Indicator Line across Row 2 */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute left-[54px] right-0 top-[46%] z-10 flex items-center"
                            >
                              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] ring-4 ring-[#2563EB]/15 shrink-0" />
                              <div className="h-[1.5px] flex-1 bg-[#2563EB]/70" />
                            </div>

                            {TIME_SLOTS.map((slot) => (
                              <div
                                key={slot.id}
                                className="grid grid-cols-[62px_repeat(7,minmax(0,1fr))] gap-2 items-stretch min-h-[118px]"
                              >
                                {/* Time Label */}
                                <div className="font-mono text-[11px] font-semibold text-[#878787] pt-2 pr-2 text-right">
                                  {slot.label}
                                </div>

                                {/* 7 Day Cells */}
                                {(activeProject.activeWeekDays || []).map((day, dayIdx) => {
                                  const cellTasks = filteredTasks.filter(
                                    (t) => t.dayIndex === dayIdx && t.timeSlot === slot.id
                                  );

                                  return (
                                    <div
                                      key={`${slot.id}-${dayIdx}`}
                                      className={`rounded-xl p-1.5 border border-dashed transition-colors flex flex-col gap-1.5 ${
                                        day.isToday
                                          ? 'bg-[#F5F5F5]/90 border-[#D4D4D4]'
                                          : 'bg-[#FAFAFA]/60 border-[#EFEFEF]'
                                      }`}
                                    >
                                      {cellTasks.map((task) => {
                                        const meta = STATUS_META[task.status] || STATUS_META.pending;
                                        return (
                                          <div
                                            key={task.id}
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => {
                                              if (window.getSelection()?.toString()) return;
                                              setSelectedTask(task);
                                            }}
                                            onKeyDown={(e) => {
                                              if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setSelectedTask(task);
                                              }
                                            }}
                                            className={`w-full flex-1 text-left rounded-xl p-2.5 border transition-all shadow-2xs flex flex-col justify-between gap-2 select-text cursor-pointer ${meta.cardClass}`}
                                          >
                                            {/* Top Row: Phase Tag + Overlapping Team Avatars */}
                                            <div className="flex items-center justify-between gap-1">
                                              <span
                                                className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                                                  task.status === 'in_progress' ||
                                                  task.status === 'review'
                                                    ? 'bg-white/15 text-white'
                                                    : 'bg-[#F5F5F5] text-[#505050]'
                                                }`}
                                              >
                                                P0{task.phaseStep}
                                              </span>
                                              <div className="flex items-center -space-x-1.5">
                                                {task.assignees.map((initials) => (
                                                  <span
                                                    key={initials}
                                                    className={`w-5 h-5 rounded-full border text-[9px] font-bold inline-flex items-center justify-center ${meta.avatarClass}`}
                                                  >
                                                    {initials}
                                                  </span>
                                                ))}
                                              </div>
                                            </div>

                                            {/* Task Title */}
                                            <p className="text-[11.5px] font-bold leading-snug line-clamp-2">
                                              {task.title}
                                            </p>

                                            {/* Bottom Progress Bar */}
                                            <div className="space-y-1">
                                              <div
                                                className={`w-full h-1 rounded-full overflow-hidden ${meta.barTrack}`}
                                              >
                                                <div
                                                  className={`h-full rounded-full ${meta.barFill}`}
                                                  style={{ width: `${task.progress}%` }}
                                                />
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ---------- VIEW B: DAY / CHECKLIST VIEW ---------- */}
                    {calendarView === 'day' && (
                      <div className="p-4 sm:p-5 space-y-2.5">
                        {filteredTasks.length === 0 ? (
                          <p className="text-center text-xs text-[#878787] py-10">
                            ไม่มีรายการงานในระยะที่เลือก
                          </p>
                        ) : (
                          filteredTasks.map((task) => {
                            const meta = STATUS_META[task.status] || STATUS_META.pending;
                            return (
                              <div
                                key={task.id}
                                className="rounded-xl border border-[#EBEBEB] bg-white hover:border-[#2563EB]/40 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                              >
                                <div
                                  className="space-y-1 min-w-0 cursor-pointer flex-1"
                                  onClick={() => setSelectedTask(task)}
                                >
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5F5F5] text-[#505050]">
                                      ระยะที่ 0{task.phaseStep}
                                    </span>
                                    <span
                                      className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${meta.pillClass}`}
                                    >
                                      {meta.label}
                                    </span>
                                    <span className="font-mono text-[11px] text-[#878787]">
                                      {task.dateLabel} · {task.timeLabel}
                                    </span>
                                  </div>
                                  <h5 className="text-sm font-bold text-[#161616]">
                                    {task.title}
                                  </h5>
                                  <p className="text-xs text-[#666666] leading-relaxed">
                                    {task.description}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2.5 shrink-0">
                                  <div className="w-20">
                                    <div className="flex justify-between font-mono text-[10px] font-bold text-[#505050] mb-1">
                                      <span>ความคืบหน้า</span>
                                      <span>{task.progress}%</span>
                                    </div>
                                    <div className="w-full h-1.5 rounded-full bg-[#EBEBEB] overflow-hidden">
                                      <div
                                        className={`h-full rounded-full ${
                                          task.status === 'completed'
                                            ? 'bg-emerald-500'
                                            : 'bg-[#2563EB]'
                                        }`}
                                        style={{ width: `${task.progress}%` }}
                                      />
                                    </div>
                                  </div>

                                  {task.status === 'review' ? (
                                    <button
                                      type="button"
                                      onClick={() => handleApproveTask(task)}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      <span>อนุมัติตรวจรับ</span>
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setSelectedTask(task)}
                                      className="px-3 py-2 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#161616] text-xs font-semibold transition-colors"
                                    >
                                      รายละเอียด
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}

                    {/* ---------- VIEW C: MONTH MILESTONE ROADMAP ---------- */}
                    {calendarView === 'month' && (
                      <div className="p-4 sm:p-5 space-y-4">
                        {activeProject.phases.map((phase) => {
                          const phaseTasks = resolvedTasks.filter(
                            (t) => t.phaseStep === phase.step
                          );
                          return (
                            <div
                              key={phase.step}
                              className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-4 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#161616] text-white">
                                    ระยะที่ 0{phase.step}
                                  </span>
                                  <span className="text-sm font-bold text-[#161616]">
                                    {phase.name}
                                  </span>
                                </div>
                                <span className="font-mono text-xs font-bold text-[#2563EB]">
                                  {phase.progress}%
                                </span>
                              </div>

                              {phaseTasks.length === 0 ? (
                                <p className="text-xs text-[#878787]">{phase.note}</p>
                              ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                  {phaseTasks.map((task) => {
                                    const meta = STATUS_META[task.status] || STATUS_META.pending;
                                    return (
                                      <button
                                        key={task.id}
                                        type="button"
                                        onClick={() => setSelectedTask(task)}
                                        className="text-left rounded-xl bg-white border border-[#E5E5E5] hover:border-[#2563EB] p-3 flex items-center justify-between gap-3 transition-colors"
                                      >
                                        <div className="min-w-0">
                                          <p className="text-xs font-bold text-[#161616] truncate">
                                            {task.title}
                                          </p>
                                          <p className="font-mono text-[10px] text-[#878787] mt-0.5">
                                            {task.dateLabel} · {task.deliverable}
                                          </p>
                                        </div>
                                        <span
                                          className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded border ${meta.pillClass}`}
                                        >
                                          {meta.label}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ==================== TAB 1.5: PROJECT INFO & BRIEF (ข้อมูลโครงการ) ==================== */}
              {activeNav === 'info' && activeProject.projectBrief && (
                <div className="space-y-5">
                  {/* 1. ข้อมูลที่คุยกันก่อนเริ่มงาน (Kickoff Brief & Scope) */}
                  <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 sm:p-6 shadow-2xs space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBEBEB] pb-4">
                      <div>
                        <h4 className="font-hero-thai text-base sm:text-lg font-bold text-[#161616]">
                          1. ข้อมูลที่คุยกันก่อนเริ่มงาน &amp; ขอบเขตโครงการ (Kickoff Brief)
                        </h4>
                        <p className="text-xs text-[#666666] mt-0.5">
                          สรุปจากการประชุม Kickoff: {activeProject.projectBrief.kickoffDate}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700">
                        ยืนยันขอบเขตแล้ว
                      </span>
                    </div>

                    {/* Goal Banner */}
                    <div className="rounded-xl bg-[#161616] text-white p-4 sm:p-5 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#60A5FA]">
                        เป้าหมายหลักของโครงการ (Project Goal)
                      </span>
                      <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-medium">
                        {activeProject.projectBrief.goal}
                      </p>
                    </div>

                    {/* Pain Points + Scope Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Pain Points */}
                      <div className="rounded-xl bg-[#FAFAFA] border border-[#EBEBEB] p-4 space-y-2.5">
                        <h5 className="text-xs sm:text-sm font-bold text-[#161616] flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 text-[#2563EB]" />
                          ปัญหาเดิมที่ต้องการแก้ (Pain Points)
                        </h5>
                        <ul className="space-y-2 text-xs text-[#505050] leading-relaxed">
                          {activeProject.projectBrief.painPoints.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#161616] mt-1.5 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* In Scope / Out of Scope */}
                      <div className="rounded-xl bg-[#FAFAFA] border border-[#EBEBEB] p-4 space-y-3">
                        <div className="space-y-2">
                          <h5 className="text-xs sm:text-sm font-bold text-[#161616] flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ขอบเขตงานที่ตกลงกัน (Included Scope)
                          </h5>
                          <ul className="space-y-1.5 text-xs text-[#505050]">
                            {activeProject.projectBrief.inScope.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {activeProject.projectBrief.outOfScope?.length > 0 && (
                          <div className="pt-2.5 border-t border-[#E5E5E5] space-y-1.5">
                            <p className="text-[11px] font-bold text-[#878787]">
                              นอกขอบเขตเฟสนี้ (Out of Scope):
                            </p>
                            <ul className="space-y-1 text-[11.5px] text-[#737373]">
                              {activeProject.projectBrief.outOfScope.map((item) => (
                                <li key={item}>— {item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Multi-Round Meeting & Requirement History Log */}
                    <div className="pt-4 border-t border-[#EBEBEB] space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h5 className="text-xs sm:text-sm font-bold text-[#161616] flex items-center gap-1.5">
                            <History className="w-4 h-4 text-[#2563EB]" />
                            ประวัติการพูดคุยและสรุปมติทุกรอบ ({meetings.length} รอบ)
                          </h5>
                          <p className="text-[11.5px] text-[#666666] mt-0.5">
                            เก็บบันทึกทุกครั้งที่มีการคุยรอบ 1, รอบ 2, รอบ 3 หรือปรับเปลี่ยนความต้องการ เพื่อตรวจสอบย้อนหลังได้ตลอด
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAddingMeeting((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{addingMeeting ? 'ปิดฟอร์ม' : 'บันทึกรอบการคุยใหม่'}</span>
                        </button>
                      </div>

                      {/* Inline Add Meeting Round Form */}
                      {addingMeeting && (
                        <form
                          onSubmit={handleAddMeetingRound}
                          className="rounded-xl bg-[#F5F5F5] border border-[#DDDDDD] p-4 space-y-3"
                        >
                          <div className="text-xs font-bold text-[#161616]">
                            + บันทึกการพูดคุยรอบที่ {(meetings[0]?.round || meetings.length) + 1}
                          </div>
                          <input
                            type="text"
                            required
                            value={newMeetingTitle}
                            onChange={(e) => setNewMeetingTitle(e.target.value)}
                            placeholder="หัวข้อที่คุย เช่น คุยรอบที่ 4 — ปรับรูปแบบใบเสร็จและเพิ่มตัวกรองสาขา"
                            className="w-full rounded-lg border border-[#D4D4D4] bg-white px-3 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                          />
                          <textarea
                            rows={2}
                            value={newMeetingSummary}
                            onChange={(e) => setNewMeetingSummary(e.target.value)}
                            placeholder="สรุปประเด็นที่คุยกันโดยย่อ..."
                            className="w-full rounded-lg border border-[#D4D4D4] bg-white px-3 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                          />
                          <textarea
                            rows={2}
                            value={newMeetingDecision}
                            onChange={(e) => setNewMeetingDecision(e.target.value)}
                            placeholder="มติที่ตกลงร่วมกัน (ขึ้นบรรทัดใหม่เพื่อแยกทีละข้อ)"
                            className="w-full rounded-lg border border-[#D4D4D4] bg-white px-3 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setAddingMeeting(false)}
                              className="px-3 py-1.5 rounded-lg bg-white border border-[#D4D4D4] text-xs font-semibold text-[#505050]"
                            >
                              ยกเลิก
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold"
                            >
                              บันทึกเข้าระบบ
                            </button>
                          </div>
                        </form>
                      )}

                      {/* Chronological Accordion List of All Rounds */}
                      <div className="space-y-2.5">
                        {meetings.map((mtg, idx) => {
                          const isOpenRound = expandedMeetingId === mtg.id;
                          const isLatest = idx === 0;
                          return (
                            <div
                              key={mtg.id}
                              className={`rounded-xl border transition-colors overflow-hidden ${
                                isOpenRound
                                  ? 'bg-white border-[#2563EB]/40 shadow-2xs'
                                  : 'bg-[#FAFAFA] border-[#EBEBEB] hover:border-[#D4D4D4]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedMeetingId(isOpenRound ? null : mtg.id)
                                }
                                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
                              >
                                <div className="flex flex-wrap items-center gap-2 min-w-0">
                                  <span
                                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                                      isLatest
                                        ? 'bg-[#161616] text-white'
                                        : 'bg-[#EBEBEB] text-[#505050]'
                                    }`}
                                  >
                                    รอบที่ {mtg.round}
                                  </span>
                                  <span
                                    className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${
                                      mtg.tagType === 'change'
                                        ? 'bg-blue-50 border-blue-200 text-[#2563EB]'
                                        : mtg.tagType === 'approved'
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                        : 'bg-white border-[#E5E5E5] text-[#505050]'
                                    }`}
                                  >
                                    {mtg.tag}
                                  </span>
                                  <span className="text-xs sm:text-[13px] font-bold text-[#161616] truncate">
                                    {mtg.title}
                                  </span>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="hidden sm:inline font-mono text-[11px] text-[#878787]">
                                    {mtg.date}
                                  </span>
                                  <ChevronDown
                                    className={`w-4 h-4 text-[#878787] transition-transform ${
                                      isOpenRound ? 'rotate-180 text-[#2563EB]' : ''
                                    }`}
                                  />
                                </div>
                              </button>

                              {isOpenRound && (
                                <div className="px-4 pb-4 pt-1 border-t border-[#F0F0F0] space-y-3">
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#878787]">
                                    <span>📅 {mtg.date}</span>
                                    <span>📍 {mtg.channel}</span>
                                    <span>👥 {mtg.attendees}</span>
                                  </div>

                                  <p className="text-xs text-[#505050] leading-relaxed">
                                    {mtg.summary}
                                  </p>

                                  {mtg.decisions?.length > 0 && (
                                    <div className="rounded-lg bg-[#F8F9FA] border border-[#EBEBEB] p-3 space-y-1.5">
                                      <p className="text-[11px] font-bold text-[#161616]">
                                        มติที่ตกลงร่วมกันในรอบนี้:
                                      </p>
                                      <ul className="space-y-1 text-xs text-[#505050]">
                                        {mtg.decisions.map((dec) => (
                                          <li key={dec} className="flex items-start gap-2">
                                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                            <span>{dec}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 2. รูปภาพ & วิดีโออ้างอิง (Visual References) */}
                  <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 sm:p-6 shadow-2xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-hero-thai text-base sm:text-lg font-bold text-[#161616]">
                          2. รูปภาพ &amp; วิดีโออ้างอิง (Reference Gallery)
                        </h4>
                        <p className="text-xs text-[#666666] mt-0.5">
                          คลิกที่รูปภาพหรือวิดีโอเพื่อเปิดดูขนาดเต็มประกอบการอ้างอิงดีไซน์และฟังก์ชัน
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#878787]">
                        {activeProject.projectBrief.references.length} รายการ
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeProject.projectBrief.references.map((refItem) => (
                        <button
                          key={refItem.id}
                          type="button"
                          onClick={() => setPreviewMedia(refItem)}
                          className="group text-left rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] hover:border-[#2563EB] overflow-hidden flex flex-col transition-all shadow-2xs"
                        >
                          <div className="relative aspect-[16/10] w-full bg-[#161616] overflow-hidden">
                            <img
                              src={refItem.type === 'video' ? refItem.poster : refItem.src}
                              alt={refItem.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#161616]/85 text-white backdrop-blur-xs">
                              {refItem.tag}
                            </span>
                            {refItem.type === 'video' && (
                              <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                                <span className="w-11 h-11 rounded-full bg-white/95 text-[#161616] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                  <Play className="w-5 h-5 fill-[#161616] ml-0.5" />
                                </span>
                              </span>
                            )}
                          </div>
                          <div className="p-3.5 space-y-1 flex-1">
                            <h5 className="text-xs sm:text-[13px] font-bold text-[#161616] leading-snug">
                              {refItem.title}
                            </h5>
                            <p className="text-[11.5px] text-[#666666] leading-relaxed">
                              {refItem.note}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. ส่วนเสริมแนะนำ: แนวทางดีไซน์ + งวดชำระเงิน 3 งวด + เช็กลิสต์ข้อมูลที่ต้องใช้ */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Brand Direction & Payments (Left 7 cols) */}
                    <div className="lg:col-span-7 space-y-5">
                      {/* Brand Direction */}
                      <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 shadow-2xs space-y-3.5">
                        <h4 className="text-sm font-bold text-[#161616] flex items-center gap-2">
                          <Palette className="w-4 h-4 text-[#2563EB]" />
                          แนวทางดีไซน์ &amp; โทนสีที่ตกลงกัน (Brand Direction)
                        </h4>

                        <div className="flex flex-wrap items-center gap-2">
                          {activeProject.projectBrief.brandDirection.mood.map((m) => (
                            <span
                              key={m}
                              className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F5] border border-[#EBEBEB] text-[#161616]"
                            >
                              {m}
                            </span>
                          ))}
                          <span className="text-xs font-mono text-[#666666] ml-auto">
                            Font: <strong className="text-[#161616]">{activeProject.projectBrief.brandDirection.font}</strong>
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                          {activeProject.projectBrief.brandDirection.colors.map((c) => (
                            <div
                              key={c.hex}
                              className="rounded-xl border border-[#EBEBEB] p-2.5 flex items-center gap-2.5 bg-[#FAFAFA]"
                            >
                              <span
                                className="w-7 h-7 rounded-lg border border-black/10 shrink-0"
                                style={{ backgroundColor: c.hex }}
                              />
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-[#161616] truncate">
                                  {c.name}
                                </p>
                                <p className="font-mono text-[10px] text-[#878787]">{c.hex}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Payment Milestones (40 / 30 / 30) */}
                      <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 shadow-2xs space-y-3.5">
                        <h4 className="text-sm font-bold text-[#161616] flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-[#2563EB]" />
                          ตารางงวดชำระเงิน (แบ่งชำระ 3 งวดตามผลงานจริง)
                        </h4>

                        <div className="space-y-2.5">
                          {activeProject.projectBrief.payments.map((pay) => {
                            const isPaid = pay.status === 'paid';
                            return (
                              <div
                                key={pay.step}
                                className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-[#161616]">
                                      {pay.step}
                                    </span>
                                    <span className="text-xs text-[#505050] font-medium">
                                      {pay.title}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-[#878787] mt-0.5">
                                    กำหนด: {pay.date}
                                  </p>
                                </div>
                                <span
                                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                                    isPaid
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                      : 'bg-white border-[#D4D4D4] text-[#666666]'
                                  }`}
                                >
                                  {isPaid ? 'ชำระแล้ว ✓' : 'รอส่งมอบงาน'}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Credentials & Assets Checklist (Right 5 cols) */}
                    <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EBEBEB] p-5 shadow-2xs flex flex-col justify-between gap-4">
                      <div className="space-y-3.5">
                        <div>
                          <h4 className="text-sm font-bold text-[#161616] flex items-center gap-2">
                            <Key className="w-4 h-4 text-[#2563EB]" />
                            รายการข้อมูล &amp; บัญชีที่ต้องใช้
                          </h4>
                          <p className="text-xs text-[#666666] mt-1">
                            เช็กลิสต์เอกสารและบัญชีเชื่อมต่อที่ลูกค้าต้องเตรียมให้ทีมพัฒนา
                          </p>
                        </div>

                        <div className="space-y-2.5">
                          {activeProject.projectBrief.accessChecklist.map((chk) => {
                            const isDone = chk.status === 'done';
                            return (
                              <div
                                key={chk.item}
                                className={`rounded-xl border p-3 flex items-start justify-between gap-2.5 text-xs ${
                                  isDone
                                    ? 'bg-[#FAFAFA] border-[#EBEBEB] text-[#505050]'
                                    : 'bg-blue-50/60 border-blue-200 text-[#161616]'
                                }`}
                              >
                                <span className="font-medium leading-snug">{chk.item}</span>
                                <span
                                  className={`shrink-0 text-[10.5px] font-semibold px-2 py-0.5 rounded ${
                                    isDone
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-[#2563EB] text-white'
                                  }`}
                                >
                                  {isDone ? 'ได้รับแล้ว' : 'รอส่งมอบ'}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveNav('timeline')}
                        className="w-full min-h-[42px] px-4 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>ส่งข้อมูล / แนบไฟล์เพิ่มเติมให้ทีม</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== TAB 2: WEEKLY TIMELINE + CLIENT FEEDBACK ==================== */}
              {activeNav === 'timeline' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Weekly Timeline */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EBEBEB] p-5 sm:p-6 shadow-2xs">
                    <div className="flex items-center justify-between mb-5">
                      <h4 className="font-semibold text-sm sm:text-base text-[#161616]">
                        บันทึกความคืบหน้ารายสัปดาห์ ({timeline.length})
                      </h4>
                      {timeline.length > activeProject.initialTimeline.length && (
                        <button
                          type="button"
                          onClick={handleResetTimeline}
                          className="inline-flex items-center gap-1 text-xs text-[#666666] hover:text-[#161616]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          คืนค่าเริ่มต้น
                        </button>
                      )}
                    </div>

                    <div className="space-y-4 border-l-2 border-[#EBEBEB] ml-2 pl-5">
                      {timeline.map((entry) => {
                        const isClient = entry.authorRole === 'client';
                        return (
                          <div
                            key={entry.id}
                            className={`relative rounded-xl p-4 border ${
                              isClient
                                ? 'bg-blue-50/60 border-blue-200'
                                : 'bg-[#FAFAFA] border-[#EBEBEB]'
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
                              <span className="inline-flex items-center gap-1 text-[#878787]">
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
                                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-[#EBEBEB] text-[11px] text-[#505050]"
                                  >
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                    {d}
                                  </span>
                                ))}
                              </div>
                            )}

                            {entry.attachment && (
                              <div className="mt-3 rounded-xl bg-white border border-[#EBEBEB] p-3 space-y-2">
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
                                  <span className="font-mono text-[10px] text-[#878787] shrink-0">
                                    {formatBytes(entry.attachment.size)}
                                  </span>
                                </div>
                                {entry.attachment.isImage && entry.attachment.previewUrl && (
                                  <img
                                    src={entry.attachment.previewUrl}
                                    alt={entry.attachment.name}
                                    className="max-h-40 rounded-lg border border-[#EBEBEB] object-contain bg-[#F5F5F5]"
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
                  <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EBEBEB] p-5 sm:p-6 shadow-2xs space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base text-[#161616]">
                        ส่งข้อความและแนบเอกสารเพิ่มเติมถึงทีมวิศวกร
                      </h4>
                      <p className="text-xs text-[#666666] mt-1 leading-relaxed">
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
                        className="w-full rounded-xl border border-[#D4D4D4] bg-[#FAFAFA] focus:bg-white p-3.5 text-base sm:text-sm text-[#161616] placeholder:text-[#A3A3A3] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 focus:outline-none"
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
                            className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border border-dashed border-[#CCCCCC] hover:border-[#2563EB] bg-[#FAFAFA] hover:bg-blue-50/40 text-xs font-medium text-[#505050] cursor-pointer transition-colors"
                          >
                            <Paperclip className="w-4 h-4 text-[#2563EB]" />
                            <span>แนบไฟล์เอกสาร / รูปอ้างอิง (สูงสุด 5 MB)</span>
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

                      <button
                        type="submit"
                        disabled={!commentText.trim() && !selectedFile}
                        className="w-full min-h-[44px] sm:h-11 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#EBEBEB] disabled:text-[#A3A3A3] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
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
              )}

              {/* ==================== TAB 3: FILES & DELIVERABLES ==================== */}
              {activeNav === 'files' && (
                <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-hero-thai text-base font-bold text-[#161616]">
                        ไฟล์และเอกสารส่งมอบโครงการ ({allDeliverables.length})
                      </h4>
                      <p className="text-xs text-[#666666] mt-0.5">
                        รวมเอกสารงานที่ส่งมอบแล้วและไฟล์แนบทั้งหมดในโครงการนี้
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('timeline')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      <span>อัปโหลดเอกสารเพิ่ม</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {allDeliverables.map((item) => {
                      const meta = STATUS_META[item.status] || STATUS_META.completed;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-white border border-[#EBEBEB] text-[#2563EB] flex items-center justify-center shrink-0">
                              {item.isImage ? (
                                <ImageIcon className="w-5 h-5" />
                              ) : (
                                <FileText className="w-5 h-5" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-bold text-[#161616] truncate">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-[#666666] truncate mt-0.5">
                                {item.source}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`shrink-0 text-[10.5px] font-semibold px-2.5 py-1 rounded-md border ${meta.pillClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ==================== EXPANDED PHASE DETAIL MODAL (LARGE VIEW) ==================== */}
      {expandedPhaseDetail && (() => {
        const { item, idx, phaseStep, phaseTitle, isTeamItem, typeMeta } = expandedPhaseDetail;
        return (
          <div
            className="fixed inset-0 z-[65] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
            onClick={() => setExpandedPhaseDetail(null)}
          >
            <div
              className="bg-white text-[#161616] rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[92dvh] border border-[#EBEBEB] shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-[#161616] text-white px-5 sm:px-6 py-4 flex items-start justify-between gap-3 shrink-0">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#2563EB] text-white">
                      ระยะที่ 0{phaseStep}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        isTeamItem
                          ? 'bg-[#2563EB]/25 text-[#93C5FD]'
                          : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {isTeamItem ? '🛠️ ทีมงาน' : '👤 ลูกค้า'}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/10 text-white">
                      {typeMeta.label}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        item.done
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-blue-500/20 text-blue-200'
                      }`}
                    >
                      {item.done ? 'เรียบร้อย ✓' : 'กำลังดำเนินการ'}
                    </span>
                  </div>
                  <h3 className="font-hero-thai text-base sm:text-xl font-bold text-white leading-snug select-text">
                    {item.title}
                  </h3>
                  <p className="text-[11.5px] text-slate-400">
                    {phaseTitle} · อัปเดตเมื่อ {item.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedPhaseDetail(null)}
                  aria-label="ปิดหน้าต่างรายละเอียด"
                  className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto thin-scroll p-5 sm:p-6 space-y-5 select-text">
                <div className="rounded-xl bg-[#FAFAFA] border border-[#EBEBEB] p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#878787] mb-2">
                    รายละเอียดเพิ่มเติม
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#161616] leading-relaxed whitespace-pre-wrap">
                    {item.description || 'ไม่มีรายละเอียดเพิ่มเติม'}
                  </p>
                </div>

                {item.attachments && item.attachments.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-[#161616]">
                        ไฟล์รูปภาพ / วิดีโอแนบ ({item.attachments.length} รายการ)
                      </p>
                      <span className="text-[11px] text-[#878787]">
                        คลิกที่รูปเพื่อซูมเต็มจอ
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {item.attachments.map((att) => (
                        <div
                          key={att.id}
                          className="rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] overflow-hidden"
                        >
                          {att.type === 'image' ? (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewMedia({
                                  type: 'image',
                                  src: att.src,
                                  title: item.title,
                                  tag: isTeamItem ? 'ทีมงาน' : 'ลูกค้า',
                                  note: att.name || item.description,
                                })
                              }
                              className="w-full bg-black/5 hover:bg-black/10 transition-colors flex items-center justify-center cursor-zoom-in"
                            >
                              <img
                                src={att.src}
                                alt={att.name || item.title}
                                className="w-full max-h-[520px] object-contain"
                              />
                            </button>
                          ) : att.type === 'video' ? (
                            <video
                              src={att.src}
                              controls
                              playsInline
                              className="w-full max-h-[520px] bg-black"
                            />
                          ) : (
                            <iframe
                              src={att.embedUrl}
                              title={att.name || item.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="w-full aspect-video"
                            />
                          )}
                          {att.name && (
                            <div className="px-4 py-2 bg-white border-t border-[#EBEBEB] text-xs text-[#666666] flex items-center justify-between gap-2">
                              <span className="truncate font-medium">{att.name}</span>
                              {att.type === 'youtube' && (
                                <a
                                  href={att.src}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[#2563EB] font-semibold hover:underline shrink-0"
                                >
                                  เปิดใน YouTube
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 sm:px-6 py-3.5 bg-[#FAFAFA] border-t border-[#EBEBEB] flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setExpandedPhaseDetail(null)}
                  className="px-5 py-2 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================== REFERENCE MEDIA LIGHTBOX MODAL ==================== */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewMedia(null)}
        >
          <div
            className="bg-[#161616] text-white rounded-2xl max-w-3xl w-full border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#2563EB] text-white mr-2">
                  {previewMedia.tag}
                </span>
                <span className="text-sm font-semibold text-white">{previewMedia.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMedia(null)}
                aria-label="ปิดพรีวิว"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center">
              {previewMedia.type === 'youtube' ? (
                <iframe
                  src={previewMedia.src}
                  title={previewMedia.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full aspect-video max-h-[70dvh]"
                />
              ) : previewMedia.type === 'video' ? (
                <video
                  src={previewMedia.src}
                  poster={previewMedia.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70dvh] w-full object-contain"
                />
              ) : (
                <img
                  src={previewMedia.src}
                  alt={previewMedia.title}
                  className="max-h-[70dvh] w-full object-contain"
                />
              )}
            </div>
            <div className="px-5 py-3.5 bg-[#1C1C1E] text-xs text-slate-300">
              {previewMedia.note}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TASK DETAIL POPOVER MODAL ==================== */}
      {selectedTask && (
        <div
          className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="bg-white text-[#161616] rounded-t-2xl sm:rounded-2xl max-w-md w-full border border-[#EBEBEB] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#161616] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white/15 text-white">
                  ระยะที่ 0{selectedTask.phaseStep}
                </span>
                <span className="font-mono text-xs text-slate-300">
                  {selectedTask.dateLabel} · {selectedTask.timeLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                aria-label="ปิดรายละเอียดงาน"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-1.5">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                    (STATUS_META[selectedTask.status] || STATUS_META.pending).pillClass
                  }`}
                >
                  {(STATUS_META[selectedTask.status] || STATUS_META.pending).label}
                </span>
                <h4 className="font-hero-thai text-base font-bold text-[#161616]">
                  {selectedTask.title}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed">
                  {selectedTask.description}
                </p>
              </div>

              {/* Progress + Deliverable */}
              <div className="rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#666666] font-medium">ความคืบหน้างานนี้</span>
                  <span className="font-mono font-bold text-[#161616]">
                    {selectedTask.progress}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white border border-[#E5E5E5] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      selectedTask.status === 'completed' ? 'bg-emerald-500' : 'bg-[#2563EB]'
                    }`}
                    style={{ width: `${selectedTask.progress}%` }}
                  />
                </div>
                {selectedTask.deliverable && (
                  <div className="pt-1 flex items-center justify-between text-xs border-t border-[#E5E5E5]">
                    <span className="text-[#666666]">สิ่งส่งมอบ:</span>
                    <span className="font-mono font-semibold text-[#161616]">
                      {selectedTask.deliverable}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                {selectedTask.status === 'review' && (
                  <button
                    type="button"
                    onClick={() => handleApproveTask(selectedTask)}
                    className="flex-1 min-h-[42px] px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>อนุมัติตรวจรับงานนี้</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTask(null);
                    setActiveNav('timeline');
                  }}
                  className="flex-1 min-h-[42px] px-4 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#161616] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>ส่งฟีดแบ็กถึงทีม</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (mode === 'page') {
    return portalInner;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="SahaiTech Client Portal"
      onClick={onClose}
    >
      {portalInner}
    </div>
  );
}
