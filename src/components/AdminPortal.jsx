import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowLeft,
  ExternalLink,
  Plus,
  Trash2,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  BookOpen,
  CreditCard,
  Key,
  RotateCcw,
  Send,
  FolderKanban,
  Sliders,
  X,
  Lock,
  History,
  User,
  ChevronRight,
  FileText,
  Pencil,
  Image as ImageIcon,
  Video,
  Link2,
} from 'lucide-react';
import {
  loadPortalProjects,
  updateSingleProject,
  createNewPortalProject,
  resetPortalProjects,
  PORTAL_STORE_KEY,
  getLatestTeamPhaseDetail,
  getPhaseDisplayTitle,
} from '../data/portalStore';
import { BrandMark } from './BrandMark';

const ADMIN_PASSCODE = 'admin2026';

const DAY_OPTIONS = [
  { value: 0, label: 'จันทร์' },
  { value: 1, label: 'อังคาร' },
  { value: 2, label: 'พุธ' },
  { value: 3, label: 'พฤหัสบดี' },
  { value: 4, label: 'ศุกร์' },
  { value: 5, label: 'เสาร์' },
  { value: 6, label: 'อาทิตย์' },
];

const TIME_OPTIONS = [
  { value: 0, label: '09:00 – 10:30' },
  { value: 1, label: '11:00 – 12:30' },
  { value: 2, label: '13:30 – 15:00' },
];

const TASK_STATUS_OPTIONS = [
  { value: 'pending', label: 'รอดำเนินการ' },
  { value: 'in_progress', label: 'กำลังพัฒนา' },
  { value: 'review', label: 'รอลูกค้าตรวจรับ' },
  { value: 'completed', label: 'เสร็จสิ้น' },
];

const PHASE_DETAIL_TYPES = {
  requirement: { label: 'Requirement', actor: 'client', badge: 'bg-[#161616] text-white border-[#161616]' },
  revision: { label: 'ลูกค้าขอปรับแก้', actor: 'client', badge: 'bg-blue-50 text-[#2563EB] border-blue-200' },
  note: { label: 'บันทึกเพิ่มเติม', actor: 'client', badge: 'bg-[#F5F5F5] text-[#505050] border-[#E5E5E5]' },
  team_progress: { label: 'ทีมงานกำลังแก้ไข', actor: 'team', badge: 'bg-[#2563EB] text-white border-[#2563EB]' },
  team_ui: { label: 'ปรับแก้ UI / ระบบ', actor: 'team', badge: 'bg-[#161616] text-white border-[#161616]' },
  deliverable: { label: 'ส่งมอบงาน', actor: 'team', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};

function compressImageToDataUrl(file, maxWidth = 1280) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
        resolve(reader.result);
        return;
      }
      const img = new window.Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function buildMediaFromUrl(rawUrl) {
  const url = rawUrl.trim();
  if (!url) return null;
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'youtube',
      name: 'วิดีโอ YouTube',
      src: url,
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}`,
    };
  }
  if (/\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url)) {
    return {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'video',
      name: 'ลิงก์วิดีโอ',
      src: url,
    };
  }
  return {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: 'image',
    name: 'รูปภาพจากลิงก์',
    src: url,
  };
}

export function AdminPortal({ onBackHome, onOpenClientTrack }) {
  const [isAuthed, setIsAuthed] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [projectsMap, setProjectsMap] = useState(() => loadPortalProjects());
  const [selectedId, setSelectedId] = useState(() => Object.keys(loadPortalProjects())[0] || 'SHT-2026');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'tasks' | 'timeline' | 'brief'
  const [toastMsg, setToastMsg] = useState('');

  // Phase Detail Manager Modal state
  const [editingPhaseStep, setEditingPhaseStep] = useState(null);
  const [isEditingHeaderTitle, setIsEditingHeaderTitle] = useState(false);
  const [headerTitleDraft, setHeaderTitleDraft] = useState('');
  const [editingDetailId, setEditingDetailId] = useState(null);
  const [editDetailDraft, setEditDetailDraft] = useState({
    actor: 'client',
    type: 'requirement',
    title: '',
    description: '',
    attachments: [],
  });
  const [newPhaseDetail, setNewPhaseDetail] = useState({
    actor: 'client', // 'client' | 'team'
    type: 'requirement',
    title: '',
    description: '',
    attachments: [],
  });
  const [showMediaUrlBox, setShowMediaUrlBox] = useState(false);
  const [mediaUrlInput, setMediaUrlInput] = useState('');
  const [mediaUploadError, setMediaUploadError] = useState('');

  // Create New Project modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newProjForm, setNewProjForm] = useState({
    projectId: 'SHT-2028',
    pin: '8888',
    projectName: '',
    clientName: '',
    contactPerson: '',
    leadEngineer: 'คุณกิตติภพ (Lead Full-Stack)',
    targetLaunchDate: '30 ม.ค. 2027',
  });

  // Add Task form
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    phaseStep: 3,
    dayIndex: 2,
    timeSlot: 0,
    status: 'in_progress',
    deliverable: '',
  });

  // Add Timeline Update form
  const [newUpdate, setNewUpdate] = useState({
    weekLabel: '',
    title: '',
    description: '',
    deliverablesText: '',
  });

  // Add Meeting Round form
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    channel: 'Google Meet',
    tag: 'อัปเดตเพิ่มเติม',
    summary: '',
    decisionsText: '',
  });

  useEffect(() => {
    const sync = () => setProjectsMap(loadPortalProjects());
    const onStorage = (e) => {
      if (e.key === PORTAL_STORE_KEY) sync();
    };
    window.addEventListener('sahaitech-portal-updated', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('sahaitech-portal-updated', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const showToast = (msg = 'บันทึกและซิงก์ไปหน้า /track เรียบร้อยแล้ว ✓') => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  const projectList = Object.values(projectsMap);
  const activeProject = projectsMap[selectedId] || projectList[0] || null;

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passInput.trim() === ADMIN_PASSCODE) {
      setIsAuthed(true);
      setAuthError('');
    } else {
      setAuthError(`รหัสผ่านไม่ถูกต้อง (รหัส Admin ตัวอย่างคือ ${ADMIN_PASSCODE})`);
    }
  };

  const mutateProject = (updater, toastText) => {
    if (!activeProject) return;
    const next = updateSingleProject(activeProject.projectId, updater);
    setProjectsMap(next);
    showToast(toastText);
  };

  const handlePhaseChange = (step, field, value) => {
    mutateProject((proj) => {
      const nextPhases = proj.phases.map((p) => {
        if (p.step !== step) return p;
        const updated = { ...p, [field]: value };
        if (field === 'progress') {
          const num = Number(value);
          updated.progress = num;
          updated.status = num === 100 ? 'completed' : num > 0 ? 'in_progress' : 'pending';
        }
        if (field === 'status') {
          if (value === 'completed') updated.progress = 100;
          if (value === 'pending') updated.progress = 0;
          if (value === 'in_progress' && (updated.progress === 0 || updated.progress === 100)) {
            updated.progress = 50;
          }
        }
        return updated;
      });
      const avg = Math.round(
        nextPhases.reduce((sum, p) => sum + Number(p.progress || 0), 0) / nextPhases.length
      );
      return { ...proj, phases: nextPhases, overallProgress: avg };
    }, 'อัปเดตความคืบหน้าเฟสและซิงก์ไปหน้า /track แล้ว ✓');
  };

  const handlePhaseMediaFiles = async (fileList, targetMode = 'new') => {
    setMediaUploadError('');
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const added = [];
    for (const file of files) {
      if (file.type.startsWith('image/')) {
        try {
          const dataUrl = await compressImageToDataUrl(file);
          added.push({
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            type: 'image',
            name: file.name,
            src: dataUrl,
          });
        } catch {
          setMediaUploadError(`ไม่สามารถอ่านไฟล์รูป ${file.name} ได้`);
        }
      } else if (file.type.startsWith('video/')) {
        if (file.size > 4 * 1024 * 1024) {
          setMediaUploadError(
            `ไฟล์วิดีโอ "${file.name}" ใหญ่เกิน 4 MB แนะนำใช้ปุ่ม "แนบลิงก์วิดีโอ" (YouTube / MP4) แทนครับ`
          );
          continue;
        }
        try {
          const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = reject;
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          });
          added.push({
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            type: 'video',
            name: file.name,
            src: dataUrl,
          });
        } catch {
          setMediaUploadError(`ไม่สามารถอ่านไฟล์วิดีโอ ${file.name} ได้`);
        }
      }
    }

    if (added.length > 0) {
      if (targetMode === 'edit') {
        setEditDetailDraft((prev) => ({
          ...prev,
          attachments: [...(prev.attachments || []), ...added],
        }));
      } else {
        setNewPhaseDetail((prev) => ({
          ...prev,
          attachments: [...(prev.attachments || []), ...added],
        }));
      }
    }
  };

  const handleAddMediaUrl = (targetMode = 'new') => {
    setMediaUploadError('');
    const item = buildMediaFromUrl(mediaUrlInput);
    if (!item) return;
    if (targetMode === 'edit') {
      setEditDetailDraft((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), item],
      }));
    } else {
      setNewPhaseDetail((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), item],
      }));
    }
    setMediaUrlInput('');
    setShowMediaUrlBox(false);
  };

  const handleAddPhaseDetail = (e) => {
    e.preventDefault();
    if (!editingPhaseStep || !newPhaseDetail.title.trim()) return;
    const todayStr = new Date().toLocaleDateString('th-TH', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const newItem = {
      id: `p${editingPhaseStep}-d-${Date.now()}`,
      actor: newPhaseDetail.actor || 'client',
      type: newPhaseDetail.type,
      title: newPhaseDetail.title.trim(),
      description:
        newPhaseDetail.description.trim() ||
        (newPhaseDetail.actor === 'team'
          ? `ตาม Requirement ที่แจ้งมาในวันนี้ ${todayStr} ทีมงานกำลังดำเนินการแก้ไข เมื่อเสร็จสิ้นจะแจ้งให้ทราบครับ`
          : 'บันทึกรายละเอียดเพิ่มเติมโดยทีมงาน'),
      date: todayStr,
      done: newPhaseDetail.type === 'deliverable',
      attachments: newPhaseDetail.attachments || [],
    };

    mutateProject(
      (proj) => ({
        ...proj,
        phases: proj.phases.map((p) =>
          p.step === editingPhaseStep
            ? { ...p, details: [...(p.details || []), newItem] }
            : p
        ),
      }),
      `เพิ่มรายละเอียดลงระยะที่ 0${editingPhaseStep} แล้ว ✓`
    );
    setNewPhaseDetail((prev) => ({
      ...prev,
      title: '',
      description: '',
      attachments: [],
    }));
    setMediaUploadError('');
    setShowMediaUrlBox(false);
    setMediaUrlInput('');
  };

  const handleTogglePhaseDetailDone = (step, detailId) => {
    mutateProject(
      (proj) => ({
        ...proj,
        phases: proj.phases.map((p) =>
          p.step === step
            ? {
                ...p,
                details: (p.details || []).map((d) =>
                  d.id === detailId ? { ...d, done: !d.done } : d
                ),
              }
            : p
        ),
      }),
      'อัปเดตสถานะรายการในเฟสแล้ว ✓'
    );
  };

  const handleDeletePhaseDetail = (step, detailId) => {
    if (editingDetailId === detailId) setEditingDetailId(null);
    mutateProject(
      (proj) => ({
        ...proj,
        phases: proj.phases.map((p) =>
          p.step === step
            ? {
                ...p,
                details: (p.details || []).filter((d) => d.id !== detailId),
              }
            : p
        ),
      }),
      'ลบรายการรายละเอียดออกจากเฟสแล้ว'
    );
  };

  const handleSavePhaseDetailEdit = (e, step, detailId) => {
    e.preventDefault();
    if (!editDetailDraft.title.trim()) return;
    mutateProject(
      (proj) => ({
        ...proj,
        phases: proj.phases.map((p) =>
          p.step === step
            ? {
                ...p,
                details: (p.details || []).map((d) =>
                  d.id === detailId
                    ? {
                        ...d,
                        actor: editDetailDraft.actor,
                        type: editDetailDraft.type,
                        title: editDetailDraft.title.trim(),
                        description: editDetailDraft.description.trim(),
                        attachments: editDetailDraft.attachments || [],
                      }
                    : d
                ),
              }
            : p
        ),
      }),
      'แก้ไขรายการในเฟสและซิงก์ไปหน้า /track เรียบร้อยแล้ว ✓'
    );
    setEditingDetailId(null);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    const dayObj = DAY_OPTIONS.find((d) => d.value === Number(newTask.dayIndex)) || DAY_OPTIONS[0];
    const timeObj = TIME_OPTIONS.find((t) => t.value === Number(newTask.timeSlot)) || TIME_OPTIONS[0];
    const defaultProg =
      newTask.status === 'completed'
        ? 100
        : newTask.status === 'review'
        ? 90
        : newTask.status === 'in_progress'
        ? 50
        : 0;

    const created = {
      id: `tsk-${Date.now()}`,
      title: newTask.title.trim(),
      description: newTask.description.trim() || 'รายการงานที่เพิ่มโดยทีมวิศวกร SahaiTech',
      phaseStep: Number(newTask.phaseStep),
      status: newTask.status,
      progress: defaultProg,
      dayIndex: Number(newTask.dayIndex),
      timeSlot: Number(newTask.timeSlot),
      timeLabel: timeObj.label,
      dateLabel: dayObj.label,
      assignees: ['กภ'],
      deliverable: newTask.deliverable.trim() || 'Deliverable',
    };

    mutateProject(
      (proj) => ({ ...proj, tasks: [...(proj.tasks || []), created] }),
      'เพิ่ม Task ใหม่ลงตาราง /track เรียบร้อยแล้ว ✓'
    );
    setNewTask({
      title: '',
      description: '',
      phaseStep: 3,
      dayIndex: 2,
      timeSlot: 0,
      status: 'in_progress',
      deliverable: '',
    });
  };

  const handleUpdateTaskStatus = (taskId, nextStatus) => {
    const progMap = { pending: 0, in_progress: 55, review: 90, completed: 100 };
    mutateProject(
      (proj) => ({
        ...proj,
        tasks: (proj.tasks || []).map((t) =>
          t.id === taskId ? { ...t, status: nextStatus, progress: progMap[nextStatus] } : t
        ),
      }),
      'อัปเดตสถานะ Task แล้ว ✓'
    );
  };

  const handleDeleteTask = (taskId) => {
    mutateProject(
      (proj) => ({
        ...proj,
        tasks: (proj.tasks || []).filter((t) => t.id !== taskId),
      }),
      'ลบ Task ออกจากตารางแล้ว'
    );
  };

  const handlePostTeamUpdate = (e) => {
    e.preventDefault();
    if (!newUpdate.title.trim()) return;
    const todayStr = new Date().toLocaleDateString('th-TH', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const entry = {
      id: `upd-${Date.now()}`,
      weekLabel: newUpdate.weekLabel.trim() || `อัปเดตล่าสุด • ${todayStr}`,
      author: activeProject?.leadEngineer || 'ทีมวิศวกร SahaiTech',
      authorRole: 'team',
      title: newUpdate.title.trim(),
      description: newUpdate.description.trim() || 'ทีมวิศวกรดำเนินการอัปเดตความคืบหน้าโครงการ',
      deliverables: newUpdate.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      attachment: null,
    };

    mutateProject(
      (proj) => ({ ...proj, initialTimeline: [entry, ...(proj.initialTimeline || [])] }),
      'โพสต์อัปเดตลงไทม์ไลน์ลูกค้าเรียบร้อยแล้ว ✓'
    );
    setNewUpdate({ weekLabel: '', title: '', description: '', deliverablesText: '' });
  };

  const handleTogglePayment = (stepName) => {
    mutateProject((proj) => {
      const brief = proj.projectBrief;
      if (!brief) return proj;
      return {
        ...proj,
        projectBrief: {
          ...brief,
          payments: brief.payments.map((p) =>
            p.step === stepName
              ? { ...p, status: p.status === 'paid' ? 'upcoming' : 'paid' }
              : p
          ),
        },
      };
    }, 'อัปเดตสถานะงวดชำระเงินแล้ว ✓');
  };

  const handleToggleChecklist = (itemLabel) => {
    mutateProject((proj) => {
      const brief = proj.projectBrief;
      if (!brief) return proj;
      return {
        ...proj,
        projectBrief: {
          ...brief,
          accessChecklist: brief.accessChecklist.map((c) =>
            c.item === itemLabel
              ? { ...c, status: c.status === 'done' ? 'waiting' : 'done' }
              : c
          ),
        },
      };
    }, 'อัปเดตเช็กลิสต์ข้อมูลแล้ว ✓');
  };

  const handleAddMeeting = (e) => {
    e.preventDefault();
    if (!newMeeting.title.trim() || !activeProject?.projectBrief) return;
    const prevMeetings = activeProject.projectBrief.meetingHistory || [];
    const nextRound = (prevMeetings[0]?.round || prevMeetings.length) + 1;
    const todayStr = new Date().toLocaleDateString('th-TH', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const entry = {
      id: `mtg-adm-${Date.now()}`,
      round: nextRound,
      date: `${todayStr}`,
      channel: newMeeting.channel.trim() || 'Google Meet',
      tag: newMeeting.tag.trim() || `รอบที่ ${nextRound}`,
      tagType: 'change',
      title: newMeeting.title.trim(),
      attendees: `${activeProject.contactPerson}, ${activeProject.leadEngineer}`,
      summary: newMeeting.summary.trim() || 'สรุปการพูดคุยรอบเพิ่มเติม',
      decisions: newMeeting.decisionsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    mutateProject(
      (proj) => ({
        ...proj,
        projectBrief: {
          ...proj.projectBrief,
          meetingHistory: [entry, ...(proj.projectBrief.meetingHistory || [])],
        },
      }),
      `บันทึกรอบประชุมที่ ${nextRound} เรียบร้อยแล้ว ✓`
    );
    setNewMeeting({ title: '', channel: 'Google Meet', tag: 'อัปเดตเพิ่มเติม', summary: '', decisionsText: '' });
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjForm.projectId.trim() || !newProjForm.projectName.trim()) return;
    const { next, created } = createNewPortalProject(newProjForm);
    setProjectsMap(next);
    setSelectedId(created.projectId);
    setCreateModalOpen(false);
    setNewProjForm({
      projectId: `SHT-${Math.floor(2029 + Math.random() * 70)}`,
      pin: String(Math.floor(1000 + Math.random() * 9000)),
      projectName: '',
      clientName: '',
      contactPerson: '',
      leadEngineer: 'คุณกิตติภพ (Lead Full-Stack)',
      targetLaunchDate: '30 ม.ค. 2027',
    });
    showToast(`สร้างโครงการ #${created.projectId} (PIN: ${created.pin}) เรียบร้อยแล้ว ✓`);
  };

  const handleResetAll = () => {
    const fresh = resetPortalProjects();
    setProjectsMap(fresh);
    setSelectedId(Object.keys(fresh)[0] || 'SHT-2026');
    showToast('คืนค่าข้อมูลตัวอย่างเริ่มต้นทั้งหมดแล้ว');
  };

  /* ===================== ADMIN LOGIN SCREEN ===================== */
  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
        <header className="bg-[#161616] text-white px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark size={26} />
            <div>
              <h1 className="text-sm font-bold text-white flex items-center gap-2">
                SahaiTech Admin Console
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#2563EB] text-white">
                  TEAM ONLY
                </span>
              </h1>
              <p className="text-[11px] text-slate-400">ระบบจัดการหลังบ้านสำหรับหน้า /track</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs text-slate-200 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>กลับหน้าหลัก</span>
          </button>
        </header>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EBEBEB] shadow-sm max-w-md w-full p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-[#161616] text-white flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="font-hero-thai text-xl font-bold text-[#161616]">
                เข้าสู่ระบบ Admin หลังบ้าน
              </h2>
              <p className="text-xs sm:text-sm text-[#666666]">
                จัดการโครงการ อัปเดตความคืบหน้า 4 ระยะ ตาราง Task และข้อมูลลูกค้าในหน้า /track แบบทันที
              </p>
            </div>

            <div className="rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-3.5 flex items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-[#161616]">ทดลองเข้าใช้งาน Admin</p>
                <p className="font-mono text-[11px] text-[#878787]">Passcode: {ADMIN_PASSCODE}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPassInput(ADMIN_PASSCODE);
                  setAuthError('');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs"
              >
                กรอกรหัสอัตโนมัติ
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#161616] mb-1.5">
                  รหัสผ่านทีมงาน (Admin Passcode)
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  required
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="กรอกรหัสผ่าน..."
                  className="w-full rounded-xl border border-[#D4D4D4] px-4 py-2.5 font-mono text-sm text-[#161616] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              {authError && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2 font-medium">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors"
              >
                เข้าสู่หน้าจัดการ Admin
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  /* ===================== ADMIN DASHBOARD ===================== */
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#161616] flex flex-col">
      {/* Top Bar */}
      <header className="bg-[#161616] text-white px-4 sm:px-6 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <BrandMark size={26} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-[15px] font-bold text-white">
                SahaiTech Admin Console
              </h1>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                SYNCED WITH /track
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              แก้ไขข้อมูลที่นี่แล้วหน้า Client Portal (/track) จะอัปเดตทันที
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeProject && (
            <button
              type="button"
              onClick={() => onOpenClientTrack(activeProject.projectId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>ดูหน้าลูกค้า (/track)</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/15 hover:border-white/30 text-slate-200 hover:text-white text-xs font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">หน้าหลัก</span>
          </button>
        </div>
      </header>

      {/* Live Sync Toast */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#161616] text-white border border-white/15 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 2-Pane Admin Layout */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1440px] w-full mx-auto">
        {/* LEFT SIDEBAR: PROJECT LIST */}
        <aside className="w-full lg:w-72 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#EBEBEB] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#878787] inline-flex items-center gap-1.5">
                <FolderKanban className="w-3.5 h-3.5" />
                โครงการทั้งหมด ({projectList.length})
              </span>
              <button
                type="button"
                onClick={() => setCreateModalOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-[11px] font-semibold transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>สร้างใหม่</span>
              </button>
            </div>

            <div className="space-y-2">
              {projectList.map((proj) => {
                const isSelected = activeProject?.projectId === proj.projectId;
                return (
                  <button
                    key={proj.projectId}
                    type="button"
                    onClick={() => setSelectedId(proj.projectId)}
                    className={`w-full text-left rounded-xl p-3.5 border transition-all space-y-2 ${
                      isSelected
                        ? 'bg-[#161616] text-white border-[#161616] shadow-sm'
                        : 'bg-[#FAFAFA] text-[#161616] border-[#EBEBEB] hover:border-[#2563EB]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                          isSelected ? 'bg-[#2563EB] text-white' : 'bg-[#161616] text-white'
                        }`}
                      >
                        #{proj.projectId}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isSelected ? 'text-slate-300' : 'text-[#878787]'
                        }`}
                      >
                        PIN: {proj.pin}
                      </span>
                    </div>
                    <p className="text-xs font-bold line-clamp-1">{proj.projectName}</p>
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex-1 h-1.5 rounded-full overflow-hidden ${
                          isSelected ? 'bg-white/15' : 'bg-[#E5E5E5]'
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            proj.overallProgress === 100 ? 'bg-emerald-500' : 'bg-[#2563EB]'
                          }`}
                          style={{ width: `${proj.overallProgress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] font-bold">{proj.overallProgress}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#EBEBEB]">
            <button
              type="button"
              onClick={handleResetAll}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F5F5F5] hover:bg-[#EBEBEB] text-[#505050] text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>รีเซ็ตข้อมูลตัวอย่าง</span>
            </button>
          </div>
        </aside>

        {/* RIGHT WORKSPACE */}
        {activeProject && (
          <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5">
            {/* Project Quick Banner */}
            <div className="bg-white rounded-2xl border border-[#EBEBEB] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#161616] text-white">
                    #{activeProject.projectId}
                  </span>
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-[#2563EB] inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    PIN: {activeProject.pin}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
                    ความคืบหน้ารวม {activeProject.overallProgress}%
                  </span>
                </div>
                <h2 className="font-hero-thai text-lg font-bold text-[#161616] mt-1.5">
                  {activeProject.projectName}
                </h2>
                <p className="text-xs text-[#666666]">
                  ลูกค้า: {activeProject.clientName} ({activeProject.contactPerson})
                </p>
              </div>

              {/* Admin Section Tabs */}
              <div className="inline-flex flex-wrap items-center gap-1 bg-[#F5F5F5] border border-[#EBEBEB] p-1 rounded-xl">
                {[
                  { id: 'overview', label: 'ภาพรวม & 4 ระยะ', icon: Sliders },
                  { id: 'tasks', label: `จัดการ Task (${activeProject.tasks?.length || 0})`, icon: Clock },
                  { id: 'timeline', label: `อัปเดต (${activeProject.initialTimeline?.length || 0})`, icon: Layers },
                  { id: 'brief', label: 'ข้อมูล & งวดเงิน', icon: BookOpen },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        activeTab === t.id
                          ? 'bg-[#161616] text-white shadow-xs'
                          : 'text-[#505050] hover:text-[#161616]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ==================== TAB 1: OVERVIEW & 4 PHASES ==================== */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                {/* Basic Info Editor */}
                <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-4">
                  <h3 className="text-sm font-bold text-[#161616]">ข้อมูลหลักโครงการ &amp; รหัส PIN ลูกค้า</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">ชื่อโครงการ</label>
                      <input
                        type="text"
                        value={activeProject.projectName}
                        onChange={(e) => mutateProject({ projectName: e.target.value })}
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">สถานะโครงการ</label>
                      <input
                        type="text"
                        value={activeProject.statusLabel}
                        onChange={(e) => mutateProject({ statusLabel: e.target.value })}
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">รหัส PIN 4 หลัก (ลูกค้าใช้ล็อกอิน)</label>
                      <input
                        type="text"
                        maxLength={4}
                        value={activeProject.pin}
                        onChange={(e) =>
                          mutateProject({ pin: e.target.value.replace(/\D/g, '').slice(0, 4) })
                        }
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 font-mono text-xs font-bold text-[#2563EB] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">ชื่อลูกค้า / บริษัท</label>
                      <input
                        type="text"
                        value={activeProject.clientName}
                        onChange={(e) => mutateProject({ clientName: e.target.value })}
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">หัวหน้าทีมพัฒนา</label>
                      <input
                        type="text"
                        value={activeProject.leadEngineer}
                        onChange={(e) => mutateProject({ leadEngineer: e.target.value })}
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">เวอร์ชัน Staging</label>
                      <input
                        type="text"
                        value={activeProject.stagingVersion}
                        onChange={(e) => mutateProject({ stagingVersion: e.target.value })}
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 font-mono text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 4 Phases Progress Controls */}
                <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#161616]">
                      ปรับความคืบหน้า 4 ระยะ (คำนวณ % รวมอัตโนมัติ)
                    </h3>
                    <span className="font-mono text-sm font-bold text-[#2563EB]">
                      รวม {activeProject.overallProgress}%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeProject.phases.map((phase) => {
                      const latestTeamItem = getLatestTeamPhaseDetail(phase);
                      const displayTitle = getPhaseDisplayTitle(phase);
                      return (
                      <div
                        key={phase.step}
                        className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#161616] text-white">
                            ระยะที่ 0{phase.step}
                          </span>
                          <select
                            value={phase.status}
                            onChange={(e) => handlePhaseChange(phase.step, 'status', e.target.value)}
                            className="rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-1 text-xs font-semibold text-[#161616]"
                          >
                            <option value="pending">รอดำเนินการ</option>
                            <option value="in_progress">กำลังพัฒนา</option>
                            <option value="completed">เสร็จสิ้น (100%)</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`text-xs font-bold truncate ${
                                displayTitle ? 'text-[#161616]' : 'text-[#878787]'
                              }`}
                            >
                              {displayTitle || 'ยังไม่มีงานในเฟสนี้'}
                            </p>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                                displayTitle
                                  ? 'bg-blue-50 text-[#2563EB] border border-blue-200'
                                  : 'bg-white text-[#878787] border border-[#E5E5E5]'
                              }`}
                            >
                              {displayTitle ? 'แสดงบน /track' : 'รอทีมงานเพิ่มงาน'}
                            </span>
                          </div>
                          {latestTeamItem?.description && (
                            <p className="text-[11px] text-[#666666] line-clamp-1">
                              {latestTeamItem.description}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={phase.progress}
                            onChange={(e) => handlePhaseChange(phase.step, 'progress', e.target.value)}
                            className="flex-1 accent-[#2563EB]"
                          />
                          <span className="font-mono text-xs font-bold w-10 text-right text-[#161616]">
                            {phase.progress}%
                          </span>
                        </div>

                        <input
                          type="text"
                          value={phase.note}
                          onChange={(e) => handlePhaseChange(phase.step, 'note', e.target.value)}
                          placeholder="หมายเหตุสำรอง (ถ้าทีมงานไม่ได้ใส่รายละเอียด)..."
                          className="w-full rounded-lg border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs text-[#505050] focus:border-[#2563EB] focus:outline-none"
                        />

                        {/* Button to open per-phase detail items manager */}
                        <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#EBEBEB]">
                          <span className="text-[11px] text-[#666666] inline-flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                            รายละเอียดย่อย ({phase.details?.length || 0} รายการ)
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingPhaseStep(phase.step)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-[11px] font-semibold transition-colors"
                          >
                            <span>จัดการ / เพิ่มรายละเอียด</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 2: TASK MANAGER ==================== */}
            {activeTab === 'tasks' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Add Task Form */}
                <form
                  onSubmit={handleAddTask}
                  className="lg:col-span-5 bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3.5"
                >
                  <h3 className="text-sm font-bold text-[#161616] flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-[#2563EB]" />
                    เพิ่ม Task ใหม่ลงตาราง /track
                  </h3>

                  <input
                    type="text"
                    required
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="ชื่องาน เช่น เชื่อมระบบพิมพ์ใบเสร็จความร้อน"
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <textarea
                    rows={2}
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    placeholder="รายละเอียดงานสั้นๆ..."
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">ระยะ (Phase)</label>
                      <select
                        value={newTask.phaseStep}
                        onChange={(e) => setNewTask({ ...newTask, phaseStep: Number(e.target.value) })}
                        className="w-full rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        <option value={1}>ระยะที่ 01</option>
                        <option value={2}>ระยะที่ 02</option>
                        <option value={3}>ระยะที่ 03</option>
                        <option value={4}>ระยะที่ 04</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">สถานะ</label>
                      <select
                        value={newTask.status}
                        onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                        className="w-full rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        {TASK_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">วันบนตาราง</label>
                      <select
                        value={newTask.dayIndex}
                        onChange={(e) => setNewTask({ ...newTask, dayIndex: Number(e.target.value) })}
                        className="w-full rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        {DAY_OPTIONS.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#666666] mb-1">ช่วงเวลา</label>
                      <select
                        value={newTask.timeSlot}
                        onChange={(e) => setNewTask({ ...newTask, timeSlot: Number(e.target.value) })}
                        className="w-full rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={newTask.deliverable}
                    onChange={(e) => setNewTask({ ...newTask, deliverable: e.target.value })}
                    placeholder="สิ่งส่งมอบ เช่น Receipt Print Module v1"
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full min-h-[42px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                  >
                    + เพิ่ม Task ลงตารางงาน
                  </button>
                </form>

                {/* Task List */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-[#161616]">
                    รายการ Task ทั้งหมด ({activeProject.tasks?.length || 0})
                  </h3>

                  <div className="space-y-2.5">
                    {(activeProject.tasks || []).map((task) => (
                      <div
                        key={task.id}
                        className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#161616] text-white">
                              P0{task.phaseStep}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#878787]">
                              {task.dateLabel} · {task.timeLabel}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] font-bold text-[#161616]">
                            {task.title}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={task.status}
                            onChange={(e) => handleUpdateTaskStatus(task.id, e.target.value)}
                            className="rounded-lg border border-[#D4D4D4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#161616]"
                          >
                            {TASK_STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            aria-label="ลบ Task"
                            className="p-2 rounded-lg text-[#878787] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 3: TIMELINE UPDATES ==================== */}
            {activeTab === 'timeline' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <form
                  onSubmit={handlePostTeamUpdate}
                  className="lg:col-span-5 bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3.5"
                >
                  <h3 className="text-sm font-bold text-[#161616] flex items-center gap-1.5">
                    <Send className="w-4 h-4 text-[#2563EB]" />
                    โพสต์อัปเดตงานรายสัปดาห์ให้ลูกค้า
                  </h3>

                  <input
                    type="text"
                    value={newUpdate.weekLabel}
                    onChange={(e) => setNewUpdate({ ...newUpdate, weekLabel: e.target.value })}
                    placeholder="รอบสัปดาห์ เช่น สัปดาห์ที่ 4 • 05 ธ.ค. 2026"
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <input
                    type="text"
                    required
                    value={newUpdate.title}
                    onChange={(e) => setNewUpdate({ ...newUpdate, title: e.target.value })}
                    placeholder="หัวข้ออัปเดต เช่น เชื่อมต่อแจ้งเตือน LINE OA สำเร็จ"
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    value={newUpdate.description}
                    onChange={(e) => setNewUpdate({ ...newUpdate, description: e.target.value })}
                    placeholder="รายละเอียดสิ่งที่พัฒนาเสร็จและพร้อมให้ลูกค้าตรวจสอบ..."
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <input
                    type="text"
                    value={newUpdate.deliverablesText}
                    onChange={(e) => setNewUpdate({ ...newUpdate, deliverablesText: e.target.value })}
                    placeholder="รายการส่งมอบ (คั่นด้วยจุลภาค เช่น LINE Alert, Export PDF)"
                    className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full min-h-[42px] rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                  >
                    โพสต์ลงไทม์ไลน์ลูกค้า
                  </button>
                </form>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-[#161616]">
                    ไทม์ไลน์ปัจจุบัน ({activeProject.initialTimeline?.length || 0})
                  </h3>
                  <div className="space-y-2.5">
                    {(activeProject.initialTimeline || []).map((entry) => (
                      <div
                        key={entry.id}
                        className={`rounded-xl border p-3.5 space-y-1 ${
                          entry.authorRole === 'client'
                            ? 'bg-blue-50/60 border-blue-200'
                            : 'bg-[#FAFAFA] border-[#EBEBEB]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#2563EB]">{entry.weekLabel}</span>
                          <span className="inline-flex items-center gap-1 text-[#878787]">
                            <User className="w-3 h-3" />
                            {entry.author}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-[#161616]">{entry.title}</p>
                        <p className="text-xs text-[#505050] leading-relaxed">{entry.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 4: BRIEF, MEETINGS & PAYMENTS ==================== */}
            {activeTab === 'brief' && activeProject.projectBrief && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left: Add Meeting Round */}
                <div className="lg:col-span-6 bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-4">
                  <h3 className="text-sm font-bold text-[#161616] flex items-center gap-1.5">
                    <History className="w-4 h-4 text-[#2563EB]" />
                    บันทึกรอบการคุยใหม่ ({activeProject.projectBrief.meetingHistory?.length || 0} รอบ)
                  </h3>

                  <form onSubmit={handleAddMeeting} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={newMeeting.title}
                      onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
                      placeholder="หัวข้อรอบประชุม เช่น คุยรอบที่ 4 — ยืนยันวันขึ้น Production"
                      className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={newMeeting.channel}
                        onChange={(e) => setNewMeeting({ ...newMeeting, channel: e.target.value })}
                        placeholder="ช่องทาง (Google Meet / LINE)"
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={newMeeting.tag}
                        onChange={(e) => setNewMeeting({ ...newMeeting, tag: e.target.value })}
                        placeholder="ป้ายกำกับ (เพิ่มเติม / อนุมัติ)"
                        className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={newMeeting.summary}
                      onChange={(e) => setNewMeeting({ ...newMeeting, summary: e.target.value })}
                      placeholder="สรุปประเด็นที่คุยกัน..."
                      className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={newMeeting.decisionsText}
                      onChange={(e) => setNewMeeting({ ...newMeeting, decisionsText: e.target.value })}
                      placeholder="มติที่ตกลงร่วมกัน (ขึ้นบรรทัดใหม่เพื่อแยกข้อ)"
                      className="w-full rounded-xl border border-[#D4D4D4] px-3.5 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full min-h-[40px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold"
                    >
                      + บันทึกรอบประชุมลงหน้าข้อมูลลูกค้า
                    </button>
                  </form>
                </div>

                {/* Right: 1-Click Payment & Checklist Toggles */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3">
                    <h3 className="text-sm font-bold text-[#161616] flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-[#2563EB]" />
                      สลับสถานะงวดชำระเงิน (คลิกเพื่อเปลี่ยน)
                    </h3>
                    <div className="space-y-2">
                      {activeProject.projectBrief.payments.map((pay) => (
                        <button
                          key={pay.step}
                          type="button"
                          onClick={() => handleTogglePayment(pay.step)}
                          className="w-full text-left rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] hover:border-[#2563EB] px-4 py-3 flex items-center justify-between gap-2 transition-colors"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#161616]">
                              {pay.step} · {pay.title}
                            </p>
                            <p className="text-[11px] text-[#878787]">{pay.date}</p>
                          </div>
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                              pay.status === 'paid'
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                : 'bg-white border-[#D4D4D4] text-[#666666]'
                            }`}
                          >
                            {pay.status === 'paid' ? 'ชำระแล้ว ✓' : 'รอส่งมอบ'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 space-y-3">
                    <h3 className="text-sm font-bold text-[#161616] flex items-center gap-1.5">
                      <Key className="w-4 h-4 text-[#2563EB]" />
                      เช็กลิสต์ข้อมูล &amp; บัญชีลูกค้า (คลิกเพื่อติ๊ก)
                    </h3>
                    <div className="space-y-2">
                      {activeProject.projectBrief.accessChecklist.map((chk) => (
                        <button
                          key={chk.item}
                          type="button"
                          onClick={() => handleToggleChecklist(chk.item)}
                          className="w-full text-left rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] hover:border-[#2563EB] px-4 py-2.5 flex items-center justify-between gap-2 text-xs transition-colors"
                        >
                          <span className="font-medium text-[#161616]">{chk.item}</span>
                          <span
                            className={`shrink-0 text-[10.5px] font-semibold px-2 py-0.5 rounded ${
                              chk.status === 'done'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-[#2563EB] text-white'
                            }`}
                          >
                            {chk.status === 'done' ? 'ได้รับแล้ว ✓' : 'รอส่งมอบ'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        )}
      </div>

      {/* ==================== PHASE DETAIL MANAGER MODAL ==================== */}
      {editingPhaseStep && activeProject && (() => {
        const targetPhase = activeProject.phases.find((p) => p.step === editingPhaseStep);
        if (!targetPhase) return null;
        const details = targetPhase.details || [];
        const modalDisplayTitle = getPhaseDisplayTitle(targetPhase);
        const closePhaseModal = () => {
          setEditingPhaseStep(null);
          setIsEditingHeaderTitle(false);
          setEditingDetailId(null);
        };
        const openHeaderEditor = () => {
          setHeaderTitleDraft(targetPhase.customTitle || modalDisplayTitle || '');
          setIsEditingHeaderTitle(true);
        };
        const saveHeaderTitle = (e) => {
          e.preventDefault();
          handlePhaseChange(targetPhase.step, 'customTitle', headerTitleDraft.trim());
          setIsEditingHeaderTitle(false);
        };
        return (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={closePhaseModal}
          >
            <div
              className="bg-white rounded-t-2xl sm:rounded-2xl max-w-2xl w-full max-h-[90dvh] border border-[#EBEBEB] shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header (Click title or button to add/edit phase headline right here!) */}
              <div className="bg-[#161616] text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#2563EB] text-white">
                      ระยะที่ 0{targetPhase.step}
                    </span>
                    <span className="font-mono text-xs text-emerald-400 font-bold">
                      {targetPhase.progress}%
                    </span>
                  </div>

                  {isEditingHeaderTitle ? (
                    <form
                      onSubmit={saveHeaderTitle}
                      className="mt-2 flex flex-wrap items-center gap-2"
                    >
                      <input
                        type="text"
                        autoFocus
                        value={headerTitleDraft}
                        onChange={(e) => setHeaderTitleDraft(e.target.value)}
                        placeholder="พิมพ์หัวข้อเฟส เช่น เก็บ Requirement & วางโครงสร้าง"
                        className="flex-1 min-w-[200px] rounded-lg bg-white/10 border border-white/25 px-3 py-1.5 text-sm font-bold text-white placeholder:text-slate-400 focus:border-[#60A5FA] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                      >
                        บันทึก
                      </button>
                      {targetPhase.customTitle && (
                        <button
                          type="button"
                          onClick={() => {
                            handlePhaseChange(targetPhase.step, 'customTitle', '');
                            setIsEditingHeaderTitle(false);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-medium transition-colors"
                          title="ล้างหัวข้อที่ตั้งเอง กลับไปใช้รายการทีมงานล่าสุด"
                        >
                          ล้าง
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsEditingHeaderTitle(false)}
                        className="px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-white text-xs font-medium"
                      >
                        ยกเลิก
                      </button>
                    </form>
                  ) : (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={openHeaderEditor}
                        className="group inline-flex items-center gap-2 text-left max-w-full rounded-lg hover:bg-white/10 px-1.5 py-0.5 -ml-1.5 transition-colors"
                        title="คลิกเพื่อเพิ่มหรือแก้ไขหัวข้อเฟสนี้"
                      >
                        <h3
                          className={`font-hero-thai text-sm sm:text-base font-bold truncate ${
                            modalDisplayTitle ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          {modalDisplayTitle || 'ยังไม่มีงานในเฟสนี้'}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 group-hover:bg-[#2563EB] text-[11px] font-semibold text-slate-200 group-hover:text-white transition-colors shrink-0">
                          {modalDisplayTitle ? (
                            <>
                              <Pencil className="w-3 h-3" />
                              <span>แก้ไขหัวข้อ</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" />
                              <span>เพิ่มหัวข้อเฟส</span>
                            </>
                          )}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={closePhaseModal}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto thin-scroll p-5 space-y-5">
                {/* Add New Detail Form */}
                <form
                  onSubmit={handleAddPhaseDetail}
                  className="rounded-xl bg-[#F5F5F5] border border-[#EBEBEB] p-4 space-y-3"
                >
                  {/* Step 1: Switch between Client Request vs Team Action */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setNewPhaseDetail({
                          ...newPhaseDetail,
                          actor: 'client',
                          type: 'requirement',
                        })
                      }
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        newPhaseDetail.actor === 'client'
                          ? 'bg-[#161616] text-white border-[#161616] shadow-xs'
                          : 'bg-white text-[#505050] border-[#D4D4D4] hover:border-[#161616]'
                      }`}
                    >
                      <span>👤 ฝั่งลูกค้า (ร้องขอ / ปรับแก้)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setNewPhaseDetail({
                          ...newPhaseDetail,
                          actor: 'team',
                          type: 'team_progress',
                        })
                      }
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        newPhaseDetail.actor === 'team'
                          ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-xs'
                          : 'bg-white text-[#505050] border-[#D4D4D4] hover:border-[#2563EB]'
                      }`}
                    >
                      <span>🛠️ ฝั่งทีมงาน (การดำเนินงาน)</span>
                    </button>
                  </div>

                  {newPhaseDetail.actor === 'team' && (
                    <div className="rounded-lg bg-blue-50 border border-blue-200 px-3 py-2 text-[11px] text-[#2563EB] font-medium">
                      หัวข้อและรายละเอียดล่าสุดของฝั่งทีมงาน จะถูกนำไปแสดงบนการ์ด <span className="font-bold">ระยะที่ 0{targetPhase.step}</span> ในหน้า <span className="font-mono font-bold">/track</span> อัตโนมัติ (ถ้ายังไม่มีรายการฝั่งทีมงาน จะขึ้นว่า &ldquo;ยังไม่มีงานในเฟสนี้&rdquo;)
                    </div>
                  )}

                  {/* Step 2: Sub-tag Pills for selected actor */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#161616]">
                      + เพิ่มรายการ{newPhaseDetail.actor === 'team' ? 'ทีมงาน' : 'ลูกค้า'} (ระยะที่ 0{targetPhase.step})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(PHASE_DETAIL_TYPES)
                        .filter(([, meta]) => meta.actor === newPhaseDetail.actor)
                        .map(([key, meta]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setNewPhaseDetail({ ...newPhaseDetail, type: key })}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                              newPhaseDetail.type === key
                                ? newPhaseDetail.actor === 'team'
                                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                  : 'bg-[#161616] text-white border-[#161616]'
                                : 'bg-white text-[#505050] border-[#D4D4D4] hover:border-[#161616]'
                            }`}
                          >
                            {meta.label}
                          </button>
                        ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    required
                    value={newPhaseDetail.title}
                    onChange={(e) => setNewPhaseDetail({ ...newPhaseDetail, title: e.target.value })}
                    placeholder={
                      newPhaseDetail.actor === 'team'
                        ? 'เช่น ปรับแก้ UI หน้าหลัก / แก้ไขระบบตามที่ลูกค้าแจ้ง'
                        : newPhaseDetail.type === 'requirement'
                        ? 'เช่น Requirement รอบแรก — ระบบสต็อกและสิทธิ์พนักงาน'
                        : 'เช่น ลูกค้าขอปรับแก้ — เพิ่มช่องค้นหาตามรหัสสินค้า'
                    }
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  <textarea
                    rows={2}
                    value={newPhaseDetail.description}
                    onChange={(e) =>
                      setNewPhaseDetail({ ...newPhaseDetail, description: e.target.value })
                    }
                    placeholder={
                      newPhaseDetail.actor === 'team'
                        ? 'เช่น ตาม Requirement ที่แจ้งมาในวันนี้ ทีมงานกำลังแก้ไข เมื่อเสร็จสิ้นจะแจ้งให้ทราบครับ'
                        : 'รายละเอียดเพิ่มเติมที่ลูกค้าแจ้งหรือขอปรับแก้...'
                    }
                    className="w-full rounded-xl border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                  />

                  {/* Media Attachments Bar (Image / Video Upload + Link) */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#D4D4D4] hover:border-[#2563EB] text-[#161616] hover:text-[#2563EB] text-[11px] font-semibold cursor-pointer transition-colors">
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>แทรกรูป / วิดีโอ</span>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            handlePhaseMediaFiles(e.target.files, 'new');
                            e.target.value = '';
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowMediaUrlBox((prev) => !prev)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-colors ${
                          showMediaUrlBox
                            ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]'
                            : 'bg-white border-[#D4D4D4] hover:border-[#2563EB] text-[#505050]'
                        }`}
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        <span>แทรกลิงก์วิดีโอ / รูป</span>
                      </button>
                      {(newPhaseDetail.attachments?.length || 0) > 0 && (
                        <span className="text-[11px] font-semibold text-[#2563EB]">
                          แนบแล้ว {newPhaseDetail.attachments.length} ไฟล์
                        </span>
                      )}
                    </div>

                    {showMediaUrlBox && (
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={mediaUrlInput}
                          onChange={(e) => setMediaUrlInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddMediaUrl('new');
                            }
                          }}
                          placeholder="วางลิงก์ YouTube, .mp4 หรือ URL รูปภาพ..."
                          className="flex-1 rounded-xl border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddMediaUrl('new')}
                          className="px-3 py-1.5 rounded-xl bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors shrink-0"
                        >
                          เพิ่มลิงก์
                        </button>
                      </div>
                    )}

                    {mediaUploadError && (
                      <p className="text-[11px] font-medium text-rose-600">{mediaUploadError}</p>
                    )}

                    {(newPhaseDetail.attachments?.length || 0) > 0 && (
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {newPhaseDetail.attachments.map((att) => (
                          <div
                            key={att.id}
                            className="relative group w-24 h-16 rounded-lg overflow-hidden border border-[#D4D4D4] bg-[#161616] shrink-0"
                          >
                            {att.type === 'image' ? (
                              <img
                                src={att.src}
                                alt={att.name}
                                className="w-full h-full object-cover"
                              />
                            ) : att.type === 'video' ? (
                              <div className="w-full h-full relative flex items-center justify-center bg-[#161616]">
                                <video
                                  src={att.src}
                                  className="w-full h-full object-cover opacity-75"
                                  muted
                                />
                                <Video className="w-4 h-4 text-white absolute" />
                              </div>
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center gap-0.5 bg-[#161616] text-white px-1 text-center">
                                <Video className="w-4 h-4 text-rose-400" />
                                <span className="text-[9px] font-semibold truncate w-full">
                                  YouTube
                                </span>
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setNewPhaseDetail((prev) => ({
                                  ...prev,
                                  attachments: prev.attachments.filter((a) => a.id !== att.id),
                                }))
                              }
                              aria-label="ลบไฟล์แนบ"
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/75 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {newPhaseDetail.actor === 'team' ? (
                      <button
                        type="button"
                        onClick={() => {
                          const todayStr = new Date().toLocaleDateString('th-TH', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          });
                          setNewPhaseDetail((prev) => ({
                            ...prev,
                            title: prev.title || 'ปรับแก้ UI ตาม Requirement',
                            description: `ตาม Requirement ที่แจ้งมาในวันนี้ ${todayStr} ทีมงานกำลังดำเนินการแก้ไข เมื่อเสร็จสิ้นจะแจ้งให้ทราบครับ`,
                          }));
                        }}
                        className="text-[11px] font-semibold text-[#2563EB] hover:underline"
                      >
                        ✨ ใส่ข้อความตัวอย่างทีมงานอัตโนมัติ
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      type="submit"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-colors ${
                        newPhaseDetail.actor === 'team'
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                          : 'bg-[#161616] hover:bg-[#2563EB]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {newPhaseDetail.actor === 'team' ? 'เพิ่มรายการทีมงาน' : 'เพิ่มรายการลูกค้า'}
                      </span>
                    </button>
                  </div>
                </form>

                {/* Existing Detail Items List */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#161616]">
                      รายการทั้งหมดในระยะที่ 0{targetPhase.step} ({details.length})
                    </h4>
                    <span className="text-[11px] text-[#878787]">
                      แยกสีชัดเจนระหว่าง 👤 ลูกค้า และ 🛠️ ทีมงาน บนหน้า /track
                    </span>
                  </div>

                  {details.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#D4D4D4] py-8 text-center text-xs text-[#878787]">
                      ยังไม่มีรายละเอียดในเฟสนี้ — เพิ่มรายการแรกด้านบนได้เลยครับ
                    </div>
                  ) : (
                    details.map((item, idx) => {
                      const typeMeta = PHASE_DETAIL_TYPES[item.type] || PHASE_DETAIL_TYPES.note;
                      const isTeam =
                        item.actor === 'team' ||
                        typeMeta.actor === 'team';
                      const isEditingThis = editingDetailId === item.id;

                      if (isEditingThis) {
                        return (
                          <form
                            key={item.id}
                            onSubmit={(e) => handleSavePhaseDetailEdit(e, targetPhase.step, item.id)}
                            className="rounded-xl border-2 border-[#2563EB] bg-white p-3.5 space-y-2.5 shadow-xs"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-bold text-[#2563EB]">
                                กำลังแก้ไขรายการ #{idx + 1}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditDetailDraft((prev) => ({
                                      ...prev,
                                      actor: 'client',
                                      type:
                                        PHASE_DETAIL_TYPES[prev.type]?.actor === 'client'
                                          ? prev.type
                                          : 'requirement',
                                    }))
                                  }
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                                    editDetailDraft.actor === 'client'
                                      ? 'bg-[#161616] text-white border-[#161616]'
                                      : 'bg-[#F5F5F5] text-[#505050] border-[#D4D4D4]'
                                  }`}
                                >
                                  👤 ลูกค้า
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditDetailDraft((prev) => ({
                                      ...prev,
                                      actor: 'team',
                                      type:
                                        PHASE_DETAIL_TYPES[prev.type]?.actor === 'team'
                                          ? prev.type
                                          : 'team_progress',
                                    }))
                                  }
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                                    editDetailDraft.actor === 'team'
                                      ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                      : 'bg-[#F5F5F5] text-[#505050] border-[#D4D4D4]'
                                  }`}
                                >
                                  🛠️ ทีมงาน
                                </button>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {Object.entries(PHASE_DETAIL_TYPES)
                                .filter(([, meta]) => meta.actor === editDetailDraft.actor)
                                .map(([key, meta]) => (
                                  <button
                                    key={key}
                                    type="button"
                                    onClick={() =>
                                      setEditDetailDraft((prev) => ({ ...prev, type: key }))
                                    }
                                    className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border transition-all ${
                                      editDetailDraft.type === key
                                        ? editDetailDraft.actor === 'team'
                                          ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                          : 'bg-[#161616] text-white border-[#161616]'
                                        : 'bg-white text-[#505050] border-[#D4D4D4] hover:border-[#161616]'
                                    }`}
                                  >
                                    {meta.label}
                                  </button>
                                ))}
                            </div>

                            <input
                              type="text"
                              required
                              autoFocus
                              value={editDetailDraft.title}
                              onChange={(e) =>
                                setEditDetailDraft((prev) => ({ ...prev, title: e.target.value }))
                              }
                              placeholder="หัวข้อรายการ..."
                              className="w-full rounded-lg border border-[#D4D4D4] px-3 py-1.5 text-xs font-semibold text-[#161616] focus:border-[#2563EB] focus:outline-none"
                            />
                            <textarea
                              rows={2}
                              value={editDetailDraft.description}
                              onChange={(e) =>
                                setEditDetailDraft((prev) => ({
                                  ...prev,
                                  description: e.target.value,
                                }))
                              }
                              placeholder="รายละเอียดเพิ่มเติม..."
                              className="w-full rounded-lg border border-[#D4D4D4] px-3 py-1.5 text-xs text-[#161616] focus:border-[#2563EB] focus:outline-none"
                            />

                            {/* Edit Mode Attachments */}
                            <div className="space-y-2">
                              <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F5F5] border border-[#D4D4D4] hover:border-[#2563EB] text-[#161616] text-[11px] font-semibold cursor-pointer">
                                <ImageIcon className="w-3.5 h-3.5 text-[#2563EB]" />
                                <span>เพิ่มรูป / วิดีโอ</span>
                                <input
                                  type="file"
                                  accept="image/*,video/*"
                                  multiple
                                  className="hidden"
                                  onChange={(e) => {
                                    handlePhaseMediaFiles(e.target.files, 'edit');
                                    e.target.value = '';
                                  }}
                                />
                              </label>
                              {(editDetailDraft.attachments?.length || 0) > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {editDetailDraft.attachments.map((att) => (
                                    <div
                                      key={att.id}
                                      className="relative w-20 h-14 rounded-lg overflow-hidden border border-[#D4D4D4] bg-[#161616]"
                                    >
                                      {att.type === 'image' ? (
                                        <img
                                          src={att.src}
                                          alt={att.name}
                                          className="w-full h-full object-cover"
                                        />
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center text-white">
                                          <Video className="w-4 h-4" />
                                        </div>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setEditDetailDraft((prev) => ({
                                            ...prev,
                                            attachments: prev.attachments.filter(
                                              (a) => a.id !== att.id
                                            ),
                                          }))
                                        }
                                        className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/75 hover:bg-rose-600 text-white flex items-center justify-center"
                                      >
                                        <X className="w-2.5 h-2.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => setEditingDetailId(null)}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#666666] hover:bg-[#F5F5F5]"
                              >
                                ยกเลิก
                              </button>
                              <button
                                type="submit"
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>บันทึกการแก้ไข</span>
                              </button>
                            </div>
                          </form>
                        );
                      }

                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 ${
                            isTeam
                              ? 'bg-blue-50/55 border-blue-200'
                              : 'bg-white border-[#EBEBEB]'
                          }`}
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-[#878787]">
                                #{idx + 1}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                  isTeam
                                    ? 'bg-[#2563EB]/15 text-[#2563EB]'
                                    : 'bg-[#F5F5F5] text-[#505050]'
                                }`}
                              >
                                {isTeam ? '🛠️ ทีมงาน' : '👤 ลูกค้า'}
                              </span>
                              <span
                                className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${typeMeta.badge}`}
                              >
                                {typeMeta.label}
                              </span>
                              <span className="font-mono text-[10.5px] text-[#878787]">
                                {item.date}
                              </span>
                            </div>
                            <p
                              className={`text-xs sm:text-[13px] font-bold ${
                                item.done ? 'text-[#161616]' : 'text-[#161616]'
                              }`}
                            >
                              {item.title}
                            </p>
                            <p className="text-xs text-[#666666] leading-relaxed">
                              {item.description}
                            </p>
                            {item.attachments && item.attachments.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1.5">
                                {item.attachments.map((att) => (
                                  <div
                                    key={att.id}
                                    className="w-24 h-16 rounded-lg overflow-hidden border border-[#D4D4D4] bg-[#161616] shrink-0 relative"
                                    title={att.name}
                                  >
                                    {att.type === 'image' ? (
                                      <img
                                        src={att.src}
                                        alt={att.name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : att.type === 'video' ? (
                                      <video
                                        src={att.src}
                                        controls
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <a
                                        href={att.src}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-full h-full flex flex-col items-center justify-center gap-0.5 text-white hover:bg-white/10"
                                      >
                                        <Video className="w-4 h-4 text-rose-400" />
                                        <span className="text-[9px] font-semibold">YouTube</span>
                                      </a>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleTogglePhaseDetailDone(targetPhase.step, item.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                                item.done
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                  : 'bg-[#F5F5F5] border-[#D4D4D4] text-[#505050] hover:border-[#2563EB]'
                              }`}
                            >
                              {item.done ? 'เสร็จแล้ว ✓' : 'กำลังทำ'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingDetailId(item.id);
                                setEditDetailDraft({
                                  actor: isTeam ? 'team' : 'client',
                                  type: item.type || (isTeam ? 'team_progress' : 'requirement'),
                                  title: item.title || '',
                                  description: item.description || '',
                                  attachments: item.attachments || [],
                                });
                              }}
                              aria-label="แก้ไขรายการ"
                              title="แก้ไขรายการนี้"
                              className="p-1.5 rounded-lg text-[#666666] hover:bg-blue-50 hover:text-[#2563EB] transition-colors"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePhaseDetail(targetPhase.step, item.id)}
                              aria-label="ลบรายการ"
                              title="ลบรายการนี้"
                              className="p-1.5 rounded-lg text-[#878787] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================== CREATE NEW PROJECT MODAL ==================== */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCreateModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full border border-[#EBEBEB] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#161616] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-sm font-bold">+ สร้างโครงการใหม่สำหรับลูกค้า</h3>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="p-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#666666] mb-1">รหัสโครงการ</label>
                  <input
                    type="text"
                    required
                    value={newProjForm.projectId}
                    onChange={(e) => setNewProjForm({ ...newProjForm, projectId: e.target.value.toUpperCase() })}
                    className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 font-mono text-xs font-bold uppercase"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#666666] mb-1">PIN 4 หลัก</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={newProjForm.pin}
                    onChange={(e) =>
                      setNewProjForm({ ...newProjForm, pin: e.target.value.replace(/\D/g, '').slice(0, 4) })
                    }
                    className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 font-mono text-xs font-bold text-[#2563EB]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#666666] mb-1">ชื่อโครงการ</label>
                <input
                  type="text"
                  required
                  value={newProjForm.projectName}
                  onChange={(e) => setNewProjForm({ ...newProjForm, projectName: e.target.value })}
                  placeholder="เช่น ระบบจองห้องประชุมและแจ้งเตือน LINE"
                  className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#666666] mb-1">ชื่อบริษัท / ลูกค้า</label>
                  <input
                    type="text"
                    value={newProjForm.clientName}
                    onChange={(e) => setNewProjForm({ ...newProjForm, clientName: e.target.value })}
                    placeholder="บจก. ..."
                    className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#666666] mb-1">ผู้ประสานงาน</label>
                  <input
                    type="text"
                    value={newProjForm.contactPerson}
                    onChange={(e) => setNewProjForm({ ...newProjForm, contactPerson: e.target.value })}
                    placeholder="คุณ..."
                    className="w-full rounded-xl border border-[#D4D4D4] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full min-h-[42px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>สร้างโครงการและเปิดใช้งานบน /track ทันที</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
