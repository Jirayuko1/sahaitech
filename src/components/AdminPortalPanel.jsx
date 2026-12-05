import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Search,
  RefreshCw,
  Database,
  Copy,
  Check,
  ExternalLink,
  Send,
  Paperclip,
  Trash2,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
  FolderKanban,
  MessageSquare,
  SlidersHorizontal,
  User,
  FileText,
  Image as ImageIcon,
  Download,
  X,
  Shuffle,
  KeyRound,
} from 'lucide-react';
import {
  DEFAULT_PORTAL_PHASES,
  PORTAL_DEMO_OPTIONS,
  computeOverallProgress,
  deriveStatusLabel,
  generateProjectCode,
  generateRandomPin,
  fetchAdminPortalEntries,
  saveAdminPortalProject,
  deleteAdminPortalProject,
  markPortalProjectRead,
  addTeamPortalUpdate,
  deletePortalEntry,
  seedDefaultPortalProjects,
} from '../services/portalService';

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getTodayThaiDate() {
  return new Date().toLocaleDateString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function createEmptyProjectDraft(existingProjects, prefillLead = null) {
  const startDate = getTodayThaiDate();
  const projectName = prefillLead
    ? `${prefillLead.systemType || 'ระบบซอฟต์แวร์ตามสั่ง'} — ${prefillLead.fullName}`
    : '';
  return {
    projectId: generateProjectCode(existingProjects),
    pin: generateRandomPin(),
    projectName,
    clientName: prefillLead?.fullName || '',
    contactPerson: prefillLead?.fullName || '',
    leadEngineer: 'ทีมวิศวกร SahaiTech',
    startDate,
    targetLaunchDate: '',
    overallProgress: 25,
    statusLabel: 'กำลังดำเนินการ (ขั้นตอนที่ 2 จาก 4)',
    stagingVersion: 'v0.1.0',
    stagingUrl: '',
    stagingUrlLabel: '',
    stagingDemoType: 'none',
    phases: DEFAULT_PORTAL_PHASES.map((p) => ({ ...p })),
    isActive: true,
    welcomeNote: prefillLead
      ? `เปิดพื้นที่ติดตามงานสำหรับโครงการของคุณเรียบร้อยแล้ว ทีมงานกำลังสรุปรายละเอียดตามข้อมูลที่คุณแจ้งไว้: ${prefillLead.details?.slice(0, 180) || ''}`
      : 'ยินดีต้อนรับสู่ศูนย์ติดตามงานโครงการครับ ทีมงาน SahaiTech จะอัปเดตความคืบหน้าให้คุณตรวจสอบได้ตลอด 24 ชม. หากมีคำถามหรือต้องการแนบเอกสารเพิ่มเติม สามารถส่งข้อความมาในหน้านี้ได้ทันทีครับ',
  };
}

export function AdminPortalPanel({
  projects = [],
  loading = false,
  error = '',
  prefillLead = null,
  onClearPrefillLead,
  onReload,
  onProjectsChange,
  onNotify,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [detailTab, setDetailTab] = useState('timeline'); // 'timeline' | 'settings'
  const [seeding, setSeeding] = useState(false);

  // Timeline entries for selected project
  const [entries, setEntries] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(false);

  // Team update composer
  const [updateWeekLabel, setUpdateWeekLabel] = useState('');
  const [updateAuthor, setUpdateAuthor] = useState('ทีมวิศวกร SahaiTech');
  const [updateTitle, setUpdateTitle] = useState('');
  const [updateDesc, setUpdateDesc] = useState('');
  const [updateDeliverables, setUpdateDeliverables] = useState('');
  const [updateFile, setUpdateFile] = useState(null);
  const [postingUpdate, setPostingUpdate] = useState(false);
  const updateFileRef = useRef(null);

  // Settings / Phases editor state for selected project
  const [editDraft, setEditDraft] = useState(null);
  const [savingSettings, setSavingSettings] = useState(false);

  // Create new project modal
  const [createDraft, setCreateDraft] = useState(null);
  const [creating, setCreating] = useState(false);

  // Copy handoff message & delete modal
  const [copiedProjectId, setCopiedProjectId] = useState(null);
  const [pendingDeleteProject, setPendingDeleteProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(false);

  // Auto-open Create Modal when coming from Leads CRM ("สร้างห้องจาก Lead นี้")
  useEffect(() => {
    if (prefillLead) {
      setCreateDraft(createEmptyProjectDraft(projects, prefillLead));
      onClearPrefillLead?.();
    }
  }, [prefillLead, projects, onClearPrefillLead]);

  const filteredProjects = projects.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.projectId.toLowerCase().includes(q) ||
      p.projectName.toLowerCase().includes(q) ||
      p.clientName.toLowerCase().includes(q) ||
      p.contactPerson.toLowerCase().includes(q)
    );
  });

  const selectedProject =
    filteredProjects.find((p) => p.projectId === selectedProjectId) ||
    projects.find((p) => p.projectId === selectedProjectId) ||
    filteredProjects[0] ||
    null;

  // Load entries & sync settings draft when selected project changes
  useEffect(() => {
    if (!selectedProject) {
      setEntries([]);
      setEditDraft(null);
      return;
    }

    setEditDraft({
      ...selectedProject,
      phases: (selectedProject.phases || DEFAULT_PORTAL_PHASES).map((ph) => ({ ...ph })),
    });

    let active = true;
    setLoadingEntries(true);
    fetchAdminPortalEntries(selectedProject.projectId)
      .then((list) => {
        if (active) setEntries(list);
      })
      .catch((err) => {
        if (active) onNotify?.('error', `โหลดไทม์ไลน์ไม่สำเร็จ: ${err.message}`);
      })
      .finally(() => {
        if (active) setLoadingEntries(false);
      });

    if (selectedProject.hasUnreadClientMsg) {
      markPortalProjectRead(selectedProject.projectId).then(() => {
        onProjectsChange?.((prev) =>
          prev.map((p) =>
            p.projectId === selectedProject.projectId
              ? { ...p, hasUnreadClientMsg: false }
              : p
          )
        );
      });
    }

    return () => {
      active = false;
    };
  }, [selectedProject?.projectId]);

  const handleSeedSamples = async () => {
    setSeeding(true);
    try {
      const updated = await seedDefaultPortalProjects();
      onProjectsChange?.(updated);
      onNotify?.('success', 'นำเข้า 2 โครงการตัวอย่าง (SHT-2026, SHT-2027) เรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `นำเข้าไม่สำเร็จ: ${err.message}`);
    } finally {
      setSeeding(false);
    }
  };

  const handleCopyClientInvite = async (project) => {
    const portalUrl = `${window.location.origin}/track?project=${encodeURIComponent(
      project.projectId
    )}`;
    const inviteText = [
      `ลิงก์ห้องติดตามความคืบหน้าโครงการ — SahaiTech`,
      `โครงการ: ${project.projectName}`,
      `ลิงก์เข้าใช้งาน: ${portalUrl}`,
      `รหัสโครงการ (Project ID): ${project.projectId}`,
      `รหัส PIN: ${project.pin}`,
      `สามารถเข้ามาเช็กความคืบหน้า 4 ระยะ เปิดดูลิงก์ทดสอบ และฝากคอมเมนต์ถึงทีมงานได้ตลอด 24 ชม. ครับ`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(inviteText);
      setCopiedProjectId(project.projectId);
      onNotify?.('success', `คัดลอกลิงก์และ PIN ของ #${project.projectId} พร้อมส่งให้ลูกค้าแล้ว`);
      setTimeout(() => setCopiedProjectId(null), 2500);
    } catch {
      onNotify?.('error', 'ไม่สามารถคัดลอกข้อความได้');
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!createDraft || creating) return;
    setCreating(true);
    try {
      const saved = await saveAdminPortalProject(createDraft);
      if (createDraft.welcomeNote?.trim()) {
        await addTeamPortalUpdate({
          projectId: saved.projectId,
          weekLabel: `เปิดโครงการ • ${getTodayThaiDate()}`,
          author: createDraft.leadEngineer || 'ทีมวิศวกร SahaiTech',
          title: 'เปิดห้องติดตามความคืบหน้าโครงการ',
          description: createDraft.welcomeNote.trim(),
          deliverables: ['สร้างห้องติดตามงานส่วนตัว 24 ชม.'],
        });
      }
      await onReload?.();
      setSelectedProjectId(saved.projectId);
      setDetailTab('timeline');
      setCreateDraft(null);
      onNotify?.('success', `สร้างห้องติดตามงาน #${saved.projectId} เรียบร้อยแล้ว`);
    } catch (err) {
      onNotify?.('error', `สร้างโครงการไม่สำเร็จ: ${err.message}`);
    } finally {
      setCreating(false);
    }
  };

  const handlePostTeamUpdate = async (e) => {
    e.preventDefault();
    if (!selectedProject || postingUpdate) return;
    if (!updateTitle.trim() && !updateDesc.trim() && !updateFile) return;

    setPostingUpdate(true);
    try {
      const deliverables = updateDeliverables
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const created = await addTeamPortalUpdate({
        projectId: selectedProject.projectId,
        weekLabel: updateWeekLabel,
        author: updateAuthor,
        title: updateTitle.trim() || 'อัปเดตความคืบหน้าจากทีมวิศวกร',
        description: updateDesc.trim() || 'แนบไฟล์อัปเดตเพิ่มเติมให้ตรวจสอบครับ',
        deliverables,
        file: updateFile,
      });

      setEntries((prev) => [created, ...prev]);
      setUpdateWeekLabel('');
      setUpdateTitle('');
      setUpdateDesc('');
      setUpdateDeliverables('');
      setUpdateFile(null);
      if (updateFileRef.current) updateFileRef.current.value = '';
      onNotify?.('success', 'โพสต์รายงานอัปเดตขึ้นไทม์ไลน์ลูกค้าเรียบร้อยแล้ว');
    } catch (err) {
      onNotify?.('error', `โพสต์อัปเดตไม่สำเร็จ: ${err.message}`);
    } finally {
      setPostingUpdate(false);
    }
  };

  const handleDeleteEntry = async (entryId) => {
    try {
      await deletePortalEntry(entryId);
      setEntries((prev) => prev.filter((item) => item.id !== entryId));
      onNotify?.('success', 'ลบรายการออกจากไทม์ไลน์แล้ว');
    } catch (err) {
      onNotify?.('error', `ลบไม่สำเร็จ: ${err.message}`);
    }
  };

  const handlePhaseChange = (idx, field, value) => {
    setEditDraft((prev) => {
      if (!prev) return prev;
      const nextPhases = prev.phases.map((ph, i) => {
        if (i !== idx) return ph;
        const updated = { ...ph, [field]: value };
        if (field === 'status') {
          if (value === 'completed') updated.progress = 100;
          else if (value === 'pending') updated.progress = 0;
          else if (value === 'in_progress' && (updated.progress === 0 || updated.progress === 100)) {
            updated.progress = 50;
          }
        }
        if (field === 'progress') {
          const num = Math.max(0, Math.min(100, Number(value) || 0));
          updated.progress = num;
          updated.status = num >= 100 ? 'completed' : num > 0 ? 'in_progress' : 'pending';
        }
        return updated;
      });

      const nextOverall = computeOverallProgress(nextPhases);
      return {
        ...prev,
        phases: nextPhases,
        overallProgress: nextOverall,
        statusLabel: deriveStatusLabel(nextPhases, nextOverall),
      };
    });
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (!editDraft || !selectedProject || savingSettings) return;
    setSavingSettings(true);
    try {
      const saved = await saveAdminPortalProject(editDraft, selectedProject.projectId);
      await onReload?.();
      setSelectedProjectId(saved.projectId);
      onNotify?.('success', `บันทึกความคืบหน้าโครงการ #${saved.projectId} เรียบร้อยแล้ว`);
    } catch (err) {
      onNotify?.('error', `บันทึกไม่สำเร็จ: ${err.message}`);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleConfirmDeleteProject = async () => {
    if (!pendingDeleteProject) return;
    setDeletingProject(true);
    try {
      await deleteAdminPortalProject(pendingDeleteProject.projectId);
      await onReload?.();
      if (selectedProjectId === pendingDeleteProject.projectId) {
        setSelectedProjectId(null);
      }
      onNotify?.('success', `ลบโครงการ #${pendingDeleteProject.projectId} เรียบร้อยแล้ว`);
      setPendingDeleteProject(null);
    } catch (err) {
      onNotify?.('error', `ลบโครงการไม่สำเร็จ: ${err.message}`);
    } finally {
      setDeletingProject(false);
    }
  };

  const unreadCount = projects.filter((p) => p.hasUnreadClientMsg).length;
  const completedCount = projects.filter((p) => p.overallProgress >= 100).length;
  const inProgressCount = projects.length - completedCount;

  const inputClass =
    'w-full rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#2563EB] focus:outline-none transition-colors';

  return (
    <div className="space-y-5">
      {/* Missing Table Notice */}
      {error && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">ยังไม่ได้รันไฟล์ SQL ของระบบ Client Portal</p>
            <p className="text-amber-800 leading-relaxed">
              นำไฟล์ <code className="font-mono font-semibold">supabase/phase2_portal.sql</code> ไปวางและกด Run ใน Supabase SQL Editor ก่อนใช้งานค่ะ ({error})
            </p>
          </div>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-[#666666]">โครงการลูกค้าทั้งหมด</p>
          <p className="font-mono text-2xl font-bold text-[#161616] mt-1">{projects.length}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-[#2563EB]">กำลังพัฒนา</p>
          <p className="font-mono text-2xl font-bold text-[#2563EB] mt-1">{inProgressCount}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-emerald-700">ส่งมอบแล้ว (100%)</p>
          <p className="font-mono text-2xl font-bold text-emerald-600 mt-1">{completedCount}</p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
          <p className="text-[11px] font-medium text-amber-700">ข้อความลูกค้าใหม่</p>
          <p className="font-mono text-2xl font-bold text-amber-600 mt-1">{unreadCount}</p>
        </div>
      </div>

      {/* Action Controls Bar */}
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#878787] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหารหัส SHT-..., ชื่อโครงการ หรือชื่อลูกค้า..."
            className="w-full rounded-lg border border-[#D4D4D4] bg-white pl-10 pr-4 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#161616] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCreateDraft(createEmptyProjectDraft(projects))}
            className="h-10 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>สร้างห้องโครงการใหม่</span>
          </button>

          <button
            type="button"
            disabled={seeding}
            onClick={handleSeedSamples}
            className="h-10 px-3.5 rounded-lg bg-[#161616] hover:bg-[#2A2A2A] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            {seeding ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>กำลังนำเข้า...</span>
              </>
            ) : (
              <>
                <Database className="w-3.5 h-3.5 text-blue-400" />
                <span>นำเข้า 2 โครงการตัวอย่าง</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReload}
            disabled={loading}
            className="h-10 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] bg-white text-[#505050] hover:text-[#161616] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>รีเฟรช</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      {loading && projects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E5E5E5] p-12 flex items-center justify-center gap-2.5 text-sm text-[#666666]">
          <Loader2 className="w-5 h-5 animate-spin text-[#2563EB]" />
          <span>กำลังโหลดโครงการลูกค้าจาก Supabase...</span>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E5E5E5] p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] text-[#161616] flex items-center justify-center mx-auto">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#161616]">
              {projects.length === 0
                ? 'ยังไม่มีห้องติดตามงานลูกค้าในฐานข้อมูล'
                : 'ไม่พบโครงการที่ตรงกับคำค้นหา'}
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
              กด <strong>สร้างห้องโครงการใหม่</strong> เพื่อออกรหัส + PIN ให้ลูกค้าจริง หรือกด <strong>นำเข้า 2 โครงการตัวอย่าง</strong> เพื่อเริ่มต้นทดลองใช้งานได้เลยค่ะ
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedSamples}
              className="h-10 px-4 rounded-lg bg-[#161616] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Database className="w-4 h-4 text-blue-400" />
              <span>นำเข้า 2 โครงการตัวอย่าง</span>
            </button>
            <button
              type="button"
              onClick={() => setCreateDraft(createEmptyProjectDraft(projects))}
              className="h-10 px-4 rounded-lg bg-[#2563EB] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>สร้างห้องโครงการใหม่</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 4 Cols: Client Project List */}
          <div className="lg:col-span-4 space-y-2.5">
            {filteredProjects.map((project) => {
              const isSelected = selectedProject?.projectId === project.projectId;
              return (
                <button
                  key={project.projectId}
                  type="button"
                  onClick={() => setSelectedProjectId(project.projectId)}
                  className={`w-full text-left rounded-xl p-4 border transition-all space-y-2.5 ${
                    isSelected
                      ? 'bg-white border-[#161616] ring-1 ring-[#161616] shadow-sm'
                      : 'bg-white border-[#E5E5E5] hover:border-[#B9B9B9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#161616] text-white">
                        #{project.projectId}
                      </span>
                      <span className="font-mono text-[10px] text-[#878787]">
                        PIN: {project.pin}
                      </span>
                    </div>
                    {project.hasUnreadClientMsg && (
                      <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-semibold">
                        ข้อความใหม่
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#161616] leading-snug line-clamp-2">
                      {project.projectName}
                    </p>
                    <p className="text-xs text-[#666666] truncate mt-0.5">
                      {project.clientName || project.contactPerson || '-'}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#505050] truncate">{project.statusLabel}</span>
                      <span className="font-mono font-bold text-[#161616]">
                        {project.overallProgress}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#EBEBEB] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          project.overallProgress >= 100 ? 'bg-emerald-500' : 'bg-[#2563EB]'
                        }`}
                        style={{ width: `${project.overallProgress}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 8 Cols: Active Project Detail Workspace */}
          {selectedProject && (
            <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E5E5E5] overflow-hidden shadow-xs">
              {/* Project Banner Header */}
              <div className="bg-[#161616] text-white px-5 sm:px-6 py-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-white text-[#161616]">
                        #{selectedProject.projectId}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-white/[0.1] border border-white/[0.14] text-blue-300 inline-flex items-center gap-1">
                        <KeyRound className="w-3 h-3" />
                        PIN: {selectedProject.pin}
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-400">
                        {selectedProject.overallProgress}%
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {selectedProject.projectName}
                    </h3>
                    <p className="text-xs text-[#B9B9B9]">
                      {selectedProject.clientName}
                      {selectedProject.contactPerson ? ` (${selectedProject.contactPerson})` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyClientInvite(selectedProject)}
                      className="h-9 px-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      {copiedProjectId === selectedProject.projectId ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>คัดลอกชุดข้อความแล้ว</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>ก๊อปลิงก์ + PIN ส่งลูกค้า</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`/track?project=${encodeURIComponent(selectedProject.projectId)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3 rounded-lg border border-white/20 hover:border-white text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>เปิด /track</span>
                    </a>
                  </div>
                </div>

                {/* Inner Sub-Tabs */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/[0.1]">
                  <button
                    type="button"
                    onClick={() => setDetailTab('timeline')}
                    className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      detailTab === 'timeline'
                        ? 'bg-white text-[#161616]'
                        : 'text-[#B9B9B9] hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>ไทม์ไลน์ & อัปเดตรายสัปดาห์ ({entries.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailTab('settings')}
                    className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      detailTab === 'settings'
                        ? 'bg-white text-[#161616]'
                        : 'text-[#B9B9B9] hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>อัปเดต 4 เฟส & ตั้งค่าโครงการ</span>
                  </button>
                </div>
              </div>

              {/* SUB-TAB 1: TIMELINE & COMPOSER */}
              {detailTab === 'timeline' ? (
                <div className="p-5 sm:p-6 space-y-6">
                  {/* Post Official Team Update Form */}
                  <form
                    onSubmit={handlePostTeamUpdate}
                    className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#161616]">
                        โพสต์อัปเดตงานรายสัปดาห์ / ตอบกลับลูกค้า
                      </h4>
                      <span className="text-[11px] font-mono text-[#666666]">
                        แสดงผลฝั่งลูกค้าทันที
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={updateWeekLabel}
                        onChange={(e) => setUpdateWeekLabel(e.target.value)}
                        placeholder={`รอบเวลา เช่น สัปดาห์ที่ 3 • ${getTodayThaiDate()}`}
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={updateAuthor}
                        onChange={(e) => setUpdateAuthor(e.target.value)}
                        placeholder="ชื่อผู้โพสต์ เช่น ทีมวิศวกร SahaiTech"
                        className={inputClass}
                      />
                    </div>

                    <input
                      type="text"
                      value={updateTitle}
                      onChange={(e) => setUpdateTitle(e.target.value)}
                      placeholder="หัวข้ออัปเดต เช่น อัปเดตเวอร์ชัน v0.8 — ระบบตัดสต็อกและแจ้งเตือน LINE"
                      className={inputClass}
                    />

                    <textarea
                      rows={3}
                      value={updateDesc}
                      onChange={(e) => setUpdateDesc(e.target.value)}
                      placeholder="รายละเอียดสิ่งที่พัฒนาแล้ว หรือข้อความตอบกลับคอมเมนต์ลูกค้า..."
                      className={inputClass}
                    />

                    <input
                      type="text"
                      value={updateDeliverables}
                      onChange={(e) => setUpdateDeliverables(e.target.value)}
                      placeholder="รายการ Deliverables (ไม่บังคับ · คั่นด้วยจุลภาค เช่น หน้า Dashboard, เชื่อม LINE API)"
                      className={inputClass}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <input
                          ref={updateFileRef}
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xlsx,.zip,.txt"
                          className="hidden"
                          onChange={(e) => setUpdateFile(e.target.files?.[0] || null)}
                        />
                        <button
                          type="button"
                          onClick={() => updateFileRef.current?.click()}
                          className="h-9 px-3 rounded-lg bg-white border border-[#D4D4D4] hover:border-[#161616] text-xs font-medium text-[#161616] inline-flex items-center gap-1.5"
                        >
                          <Paperclip className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{updateFile ? updateFile.name : 'แนบไฟล์/รูปภาพ'}</span>
                        </button>
                        {updateFile && (
                          <button
                            type="button"
                            onClick={() => {
                              setUpdateFile(null);
                              if (updateFileRef.current) updateFileRef.current.value = '';
                            }}
                            className="text-xs text-rose-600 hover:underline"
                          >
                            ลบไฟล์
                          </button>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={
                          postingUpdate ||
                          (!updateTitle.trim() && !updateDesc.trim() && !updateFile)
                        }
                        className="h-9 px-4 rounded-lg bg-[#161616] hover:bg-[#2563EB] disabled:bg-[#CCCCCC] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        {postingUpdate ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>กำลังโพสต์...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>โพสต์ขึ้นไทม์ไลน์ลูกค้า</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {/* Timeline Feed */}
                  {loadingEntries ? (
                    <div className="py-8 flex items-center justify-center gap-2 text-xs text-[#666666]">
                      <Loader2 className="w-4 h-4 animate-spin text-[#2563EB]" />
                      <span>กำลังโหลดไทม์ไลน์...</span>
                    </div>
                  ) : entries.length === 0 ? (
                    <p className="text-xs sm:text-sm text-[#666666] text-center py-6">
                      ยังไม่มีรายการในไทม์ไลน์โครงการนี้
                    </p>
                  ) : (
                    <div className="space-y-3.5">
                      {entries.map((entry) => {
                        const isClient = entry.authorRole === 'client';
                        const fileHref =
                          entry.attachment?.url || entry.attachment?.previewUrl || '';
                        return (
                          <div
                            key={entry.id}
                            className={`rounded-xl p-4 border ${
                              isClient
                                ? 'bg-blue-50/70 border-blue-200'
                                : 'bg-[#FAFAFA] border-[#E5E5E5]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                <span
                                  className={`px-2 py-0.5 rounded font-semibold ${
                                    isClient
                                      ? 'bg-[#2563EB] text-white'
                                      : 'bg-emerald-100 text-emerald-800'
                                  }`}
                                >
                                  {isClient ? 'ข้อความจากลูกค้า' : 'ทีม SahaiTech'}
                                </span>
                                <span className="font-semibold text-[#505050]">
                                  {entry.weekLabel}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[#666666]">
                                  <User className="w-3 h-3" />
                                  {entry.author}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleDeleteEntry(entry.id)}
                                aria-label="ลบรายการนี้"
                                className="p-1 rounded text-[#878787] hover:text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <h5 className="text-sm font-bold text-[#161616] mt-2">
                              {entry.title}
                            </h5>
                            <p className="text-xs sm:text-[13px] text-[#505050] leading-relaxed mt-1 whitespace-pre-wrap">
                              {entry.description}
                            </p>

                            {entry.deliverables?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2.5">
                                {entry.deliverables.map((d) => (
                                  <span
                                    key={d}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#E5E5E5] text-[11px] text-[#161616]"
                                  >
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                    {d}
                                  </span>
                                ))}
                              </div>
                            )}

                            {entry.attachment && (
                              <div className="mt-3 rounded-lg bg-white border border-[#E5E5E5] p-3 space-y-2">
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
                                    <span className="font-mono text-[10px] text-[#878787]">
                                      {formatBytes(entry.attachment.size)}
                                    </span>
                                    {fileHref && (
                                      <a
                                        href={fileHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#161616] text-white text-[10px] font-semibold"
                                      >
                                        <Download className="w-3 h-3" />
                                        <span>เปิดไฟล์</span>
                                      </a>
                                    )}
                                  </div>
                                </div>
                                {entry.attachment.isImage && fileHref && (
                                  <img
                                    src={fileHref}
                                    alt={entry.attachment.name}
                                    className="max-h-44 rounded border border-[#E5E5E5] object-contain"
                                  />
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                /* SUB-TAB 2: EDIT 4 PHASES & PROJECT SETTINGS */
                editDraft && (
                  <form onSubmit={handleSaveSettings} className="p-5 sm:p-6 space-y-6">
                    {/* 4 Phases Interactive Editor */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#161616]">
                          ความคืบหน้าโครงการ 4 ระยะ (คำนวณรวม {editDraft.overallProgress}%)
                        </h4>
                        <span className="text-xs font-semibold text-[#2563EB]">
                          {editDraft.statusLabel}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {editDraft.phases.map((phase, idx) => (
                          <div
                            key={phase.step || idx}
                            className="rounded-xl bg-[#F8F8F8] border border-[#E5E5E5] p-4 space-y-3"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                              <div className="sm:col-span-5">
                                <label className="block text-[10px] font-mono text-[#666666] mb-1">
                                  ระยะที่ 0{idx + 1} · ชื่อเฟส
                                </label>
                                <input
                                  type="text"
                                  value={phase.name}
                                  onChange={(e) => handlePhaseChange(idx, 'name', e.target.value)}
                                  className={inputClass}
                                />
                              </div>

                              <div className="sm:col-span-4">
                                <label className="block text-[10px] font-mono text-[#666666] mb-1">
                                  สถานะเฟส
                                </label>
                                <select
                                  value={phase.status}
                                  onChange={(e) =>
                                    handlePhaseChange(idx, 'status', e.target.value)
                                  }
                                  className={inputClass}
                                >
                                  <option value="pending">รอดำเนินการ</option>
                                  <option value="in_progress">กำลังพัฒนา</option>
                                  <option value="completed">เสร็จสิ้นแล้ว</option>
                                </select>
                              </div>

                              <div className="sm:col-span-3">
                                <label className="block text-[10px] font-mono text-[#666666] mb-1">
                                  เปอร์เซ็นต์ ({phase.progress}%)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  max={100}
                                  value={phase.progress}
                                  onChange={(e) =>
                                    handlePhaseChange(idx, 'progress', e.target.value)
                                  }
                                  className={`${inputClass} font-mono`}
                                />
                              </div>
                            </div>

                            <input
                              type="text"
                              value={phase.note}
                              onChange={(e) => handlePhaseChange(idx, 'note', e.target.value)}
                              placeholder="โน้ตสั้นๆ เช่น อนุมัติหน้าจอครบ 18 หน้าจอแล้ว"
                              className={inputClass}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metadata & Staging Link */}
                    <div className="pt-4 border-t border-[#EBEBEB] space-y-4">
                      <h4 className="text-sm font-bold text-[#161616]">
                        ข้อมูลโครงการ รหัส PIN และลิงก์ Staging
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            รหัสโครงการ
                          </label>
                          <input
                            type="text"
                            required
                            value={editDraft.projectId}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, projectId: e.target.value.toUpperCase() })
                            }
                            className={`${inputClass} font-mono uppercase`}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            รหัส PIN (4–6 หลัก)
                          </label>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              required
                              maxLength={6}
                              value={editDraft.pin}
                              onChange={(e) =>
                                setEditDraft({
                                  ...editDraft,
                                  pin: e.target.value.replace(/\D/g, '').slice(0, 6),
                                })
                              }
                              className={`${inputClass} font-mono`}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setEditDraft({ ...editDraft, pin: generateRandomPin() })
                              }
                              title="สุ่ม PIN ใหม่"
                              className="px-2.5 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-[#505050]"
                            >
                              <Shuffle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            ป้ายสถานะหลัก
                          </label>
                          <input
                            type="text"
                            value={editDraft.statusLabel}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, statusLabel: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#161616] mb-1">
                          ชื่อโครงการ
                        </label>
                        <input
                          type="text"
                          required
                          value={editDraft.projectName}
                          onChange={(e) =>
                            setEditDraft({ ...editDraft, projectName: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            ชื่อบริษัท / ลูกค้า
                          </label>
                          <input
                            type="text"
                            value={editDraft.clientName}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, clientName: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            ผู้ติดต่อหลัก
                          </label>
                          <input
                            type="text"
                            value={editDraft.contactPerson}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, contactPerson: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            หัวหน้าทีมพัฒนา
                          </label>
                          <input
                            type="text"
                            value={editDraft.leadEngineer}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, leadEngineer: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            วันเริ่มโครงการ
                          </label>
                          <input
                            type="text"
                            value={editDraft.startDate}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, startDate: e.target.value })
                            }
                            placeholder="เช่น 06 ธ.ค. 2026"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            กำหนดส่งมอบ
                          </label>
                          <input
                            type="text"
                            value={editDraft.targetLaunchDate}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, targetLaunchDate: e.target.value })
                            }
                            placeholder="เช่น 20 ม.ค. 2027"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            เวอร์ชันทดสอบ (Staging)
                          </label>
                          <input
                            type="text"
                            value={editDraft.stagingVersion}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, stagingVersion: e.target.value })
                            }
                            placeholder="v0.8.4-rc"
                            className={`${inputClass} font-mono`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            ลิงก์เว็บทดสอบจริง (Staging URL)
                          </label>
                          <input
                            type="url"
                            value={editDraft.stagingUrl}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, stagingUrl: e.target.value })
                            }
                            placeholder="https://staging-client.vercel.app"
                            className={`${inputClass} font-mono`}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#161616] mb-1">
                            หรือใช้ระบบ Demo จำลองในเว็บ
                          </label>
                          <select
                            value={editDraft.stagingDemoType}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, stagingDemoType: e.target.value })
                            }
                            className={inputClass}
                          >
                            {PORTAL_DEMO_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Save & Delete Footer */}
                    <div className="pt-4 border-t border-[#EBEBEB] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setPendingDeleteProject(selectedProject)}
                        className="h-10 px-3.5 rounded-lg border border-rose-200 hover:bg-rose-600 text-rose-600 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>ลบโครงการนี้</span>
                      </button>

                      <button
                        type="submit"
                        disabled={savingSettings}
                        className="h-10 px-5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#878787] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        {savingSettings ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>กำลังบันทึก...</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            <span>บันทึกความคืบหน้าและข้อมูล</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* CREATE NEW CLIENT PROJECT MODAL */}
      {createDraft && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setCreateDraft(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90dvh] overflow-hidden shadow-2xl border border-[#E5E5E5] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#161616] text-white flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold">
                สร้างห้องติดตามงานลูกค้าใหม่ (/track)
              </h3>
              <button
                type="button"
                onClick={() => setCreateDraft(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 inline-flex items-center justify-center text-[#B9B9B9] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleCreateProject}
              className="p-5 sm:p-6 overflow-y-auto thin-scroll space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    รหัสโครงการ (Project ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={createDraft.projectId}
                    onChange={(e) =>
                      setCreateDraft({
                        ...createDraft,
                        projectId: e.target.value.toUpperCase(),
                      })
                    }
                    className={`${inputClass} font-mono uppercase`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    รหัส PIN 4 หลัก *
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={createDraft.pin}
                      onChange={(e) =>
                        setCreateDraft({
                          ...createDraft,
                          pin: e.target.value.replace(/\D/g, '').slice(0, 6),
                        })
                      }
                      className={`${inputClass} font-mono`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCreateDraft({ ...createDraft, pin: generateRandomPin() })
                      }
                      className="px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-[#505050]"
                    >
                      <Shuffle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161616] mb-1">
                  ชื่อโครงการ *
                </label>
                <input
                  type="text"
                  required
                  value={createDraft.projectName}
                  onChange={(e) =>
                    setCreateDraft({ ...createDraft, projectName: e.target.value })
                  }
                  placeholder="เช่น ระบบจัดการสต็อกและออกใบกำกับภาษี"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    ชื่อบริษัท / ชื่อลูกค้า
                  </label>
                  <input
                    type="text"
                    value={createDraft.clientName}
                    onChange={(e) =>
                      setCreateDraft({ ...createDraft, clientName: e.target.value })
                    }
                    placeholder="เช่น บจก. เอ บี ซี"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    ชื่อผู้ติดต่อหลัก
                  </label>
                  <input
                    type="text"
                    value={createDraft.contactPerson}
                    onChange={(e) =>
                      setCreateDraft({ ...createDraft, contactPerson: e.target.value })
                    }
                    placeholder="เช่น คุณสมชาย"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    วันเริ่มโครงการ
                  </label>
                  <input
                    type="text"
                    value={createDraft.startDate}
                    onChange={(e) =>
                      setCreateDraft({ ...createDraft, startDate: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#161616] mb-1">
                    กำหนดส่งมอบโดยประมาณ
                  </label>
                  <input
                    type="text"
                    value={createDraft.targetLaunchDate}
                    onChange={(e) =>
                      setCreateDraft({ ...createDraft, targetLaunchDate: e.target.value })
                    }
                    placeholder="เช่น 15 ม.ค. 2027"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161616] mb-1">
                  ลิงก์ทดสอบ Staging URL (ไม่บังคับ · ใส่เพิ่มทีหลังได้)
                </label>
                <input
                  type="url"
                  value={createDraft.stagingUrl}
                  onChange={(e) =>
                    setCreateDraft({ ...createDraft, stagingUrl: e.target.value })
                  }
                  placeholder="https://staging-project.vercel.app"
                  className={`${inputClass} font-mono`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#161616] mb-1">
                  ข้อความต้อนรับแรกในไทม์ไลน์ (แสดงให้ลูกค้าเห็นทันทีเมื่อเข้าห้อง)
                </label>
                <textarea
                  rows={2}
                  value={createDraft.welcomeNote}
                  onChange={(e) =>
                    setCreateDraft({ ...createDraft, welcomeNote: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setCreateDraft(null)}
                  className="h-10 px-4 rounded-lg border border-[#D4D4D4] text-xs font-semibold text-[#161616]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="h-10 px-5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  {creating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>กำลังสร้างห้อง...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>สร้างห้องติดตามงาน</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE PROJECT CONFIRMATION MODAL */}
      {pendingDeleteProject && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPendingDeleteProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-[#E5E5E5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[#161616]">ยืนยันการลบโครงการ</h3>
              <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                ต้องการลบห้องติดตามงาน{' '}
                <strong className="text-[#161616]">#{pendingDeleteProject.projectId}</strong>{' '}
                พร้อมประวัติไทม์ไลน์ทั้งหมดใช่หรือไม่? การลบนี้ไม่สามารถกู้คืนได้
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDeleteProject(null)}
                className="h-10 px-4 rounded-lg border border-[#D4D4D4] text-xs font-semibold text-[#161616]"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={deletingProject}
                onClick={handleConfirmDeleteProject}
                className="h-10 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {deletingProject ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังลบ...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบโครงการถาวร</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
