import { CLIENT_PORTAL_PROJECTS } from './portfolioData';

export const PORTAL_STORE_KEY = 'sahaitech_portal_projects_store_v1';

export function isTeamPhaseDetail(item) {
  if (!item) return false;
  return (
    item.actor === 'team' ||
    ['team_progress', 'team_ui', 'deliverable'].includes(item.type)
  );
}

export function getLatestTeamPhaseDetail(phase) {
  const details = phase?.details || [];
  const teamItems = details.filter(isTeamPhaseDetail);
  if (teamItems.length === 0) return null;
  return teamItems[teamItems.length - 1];
}

export function getPhaseDisplayTitle(phase) {
  const custom = phase?.customTitle?.trim();
  if (custom) return custom;
  const latestTeam = getLatestTeamPhaseDetail(phase);
  if (latestTeam?.title?.trim()) return latestTeam.title.trim();
  return null;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function loadPortalProjects() {
  try {
    const raw = localStorage.getItem(PORTAL_STORE_KEY);
    if (!raw) return deepClone(CLIENT_PORTAL_PROJECTS);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Object.keys(parsed).length === 0) {
      return deepClone(CLIENT_PORTAL_PROJECTS);
    }
    return parsed;
  } catch {
    return deepClone(CLIENT_PORTAL_PROJECTS);
  }
}

export function savePortalProjects(projectsMap) {
  try {
    localStorage.setItem(PORTAL_STORE_KEY, JSON.stringify(projectsMap));
    window.dispatchEvent(new CustomEvent('sahaitech-portal-updated'));
  } catch {
    // ignore quota errors
  }
}

export function updateSingleProject(projectId, updater) {
  const all = loadPortalProjects();
  const current = all[projectId];
  if (!current) return all;
  const updated = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
  const next = { ...all, [projectId]: updated };
  savePortalProjects(next);
  return next;
}

export function createNewPortalProject({
  projectId,
  pin,
  projectName,
  clientName,
  contactPerson,
  leadEngineer,
  targetLaunchDate,
}) {
  const normalizedId = projectId.trim().toUpperCase();
  const todayStr = new Date().toLocaleDateString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const newProject = {
    projectId: normalizedId,
    pin: pin.trim() || '1234',
    projectName: projectName.trim(),
    clientName: clientName.trim() || 'ลูกค้าองค์กร',
    contactPerson: contactPerson.trim() || 'ผู้ประสานงานโครงการ',
    leadEngineer: leadEngineer.trim() || 'ทีมวิศวกร SahaiTech',
    startDate: todayStr,
    targetLaunchDate: targetLaunchDate.trim() || 'ภายใน 45 วัน',
    dateRangeFull: `${todayStr} – ${targetLaunchDate.trim() || 'กำหนดส่งมอบ'}`,
    activeWeekDays: [
      { short: 'จันทร์', date: 'สัปดาห์นี้' },
      { short: 'อังคาร', date: 'วันนี้', isToday: true },
      { short: 'พุธ', date: 'สัปดาห์นี้' },
      { short: 'พฤหัสบดี', date: 'สัปดาห์นี้' },
      { short: 'ศุกร์', date: 'สัปดาห์นี้' },
      { short: 'เสาร์', date: 'สัปดาห์นี้' },
      { short: 'อาทิตย์', date: 'สัปดาห์นี้' },
    ],
    overallProgress: 0,
    statusLabel: 'เริ่มต้นโครงการ (Phase 1)',
    stagingVersion: 'v0.1.0-alpha',
    stagingUrlLabel: `${normalizedId.toLowerCase()}.sahaitech-preview.app`,
    stagingDemoType: 'stock',
    tasks: [
      {
        id: `tsk-${Date.now()}`,
        title: 'ประชุม Kickoff & สรุปขอบเขตงาน (Scope of Work)',
        description: 'เก็บความต้องการหลักและวางโครงสร้างระบบร่วมกับผู้ว่าจ้าง',
        phaseStep: 1,
        status: 'in_progress',
        progress: 40,
        dayIndex: 1,
        timeSlot: 0,
        timeLabel: '09:00 – 10:30',
        dateLabel: 'อังคาร',
        assignees: ['กภ'],
        deliverable: 'Scope of Work v1.0',
      },
    ],
    projectBrief: {
      kickoffDate: `${todayStr} · Online Meeting`,
      meetingHistory: [
        {
          id: `mtg-${Date.now()}`,
          round: 1,
          date: todayStr,
          channel: 'Online Kickoff Meeting',
          tag: 'Kickoff รอบแรก',
          tagType: 'kickoff',
          title: `เปิดโครงการ ${projectName.trim()}`,
          attendees: `${contactPerson.trim() || 'ผู้ว่าจ้าง'}, ${leadEngineer.trim() || 'ทีม SahaiTech'}`,
          summary: 'เริ่มต้นเก็บความต้องการและกำหนดแผนพัฒนา 4 ระยะ',
          decisions: ['เปิดห้องติดตามงาน Client Portal และกำหนดรหัส PIN เรียบร้อย'],
        },
      ],
      goal: `พัฒนาและส่งมอบ ${projectName.trim()} ให้พร้อมใช้งานจริงอย่างมีประสิทธิภาพ`,
      painPoints: ['รอสรุปรายละเอียดปัญหาหน้างานจากการประชุม Kickoff'],
      inScope: ['ออกแบบ UI/UX Prototype', 'พัฒนาระบบและฐานข้อมูลตาม Scope', 'ทดสอบ UAT และส่งมอบ Source Code 100%'],
      outOfScope: ['ฟังก์ชันเพิ่มเติมภายหลังจากการยืนยัน Scope'],
      references: [
        {
          id: `ref-${Date.now()}`,
          type: 'image',
          title: 'ภาพตัวอย่างสไตล์ UI SahaiTech',
          note: 'โทนสีคลีน มินิมอล ขาว-ดำ-น้ำเงิน',
          src: '/images/hero-showcase.jpg',
          tag: 'UI Reference',
        },
      ],
      brandDirection: {
        mood: ['คลีน มินิมอล', 'ใช้งานง่าย'],
        font: 'IBM Plex Sans Thai',
        colors: [
          { name: 'Obsidian', hex: '#161616' },
          { name: 'Cobalt Blue', hex: '#2563EB' },
          { name: 'Emerald', hex: '#10B981' },
          { name: 'Surface', hex: '#F5F5F5' },
        ],
      },
      payments: [
        { step: 'งวดที่ 1 (40%)', title: 'มัดจำเริ่มโครงการ & สรุป Scope', date: todayStr, status: 'paid' },
        { step: 'งวดที่ 2 (30%)', title: 'อนุมัติ UI/UX Prototype & Core API', date: 'รอแจ้งกำหนด', status: 'upcoming' },
        { step: 'งวดที่ 3 (30%)', title: 'ตรวจรับ UAT & ส่งมอบ Source Code 100%', date: targetLaunchDate.trim() || 'รอแจ้งกำหนด', status: 'upcoming' },
      ],
      accessChecklist: [
        { item: 'โลโก้และโทนสีแบรนด์', status: 'waiting' },
        { item: 'ข้อมูลสินค้าหรือเนื้อหาตั้งต้น', status: 'waiting' },
        { item: 'โดเมนและบัญชีเชื่อมต่อที่เกี่ยวข้อง', status: 'waiting' },
      ],
    },
    phases: [
      {
        step: 1,
        name: 'ระยะที่ 01',
        progress: 0,
        status: 'pending',
        note: '',
        details: [],
      },
      { step: 2, name: 'ระยะที่ 02', progress: 0, status: 'pending', note: '', details: [] },
      { step: 3, name: 'ระยะที่ 03', progress: 0, status: 'pending', note: '', details: [] },
      { step: 4, name: 'ระยะที่ 04', progress: 0, status: 'pending', note: '', details: [] },
    ],
    initialTimeline: [
      {
        id: `upd-${Date.now()}`,
        weekLabel: `เริ่มต้นโครงการ • ${todayStr}`,
        author: 'ทีมวิศวกร SahaiTech',
        authorRole: 'team',
        title: `เปิดระบบติดตามโครงการ #${normalizedId} เรียบร้อยแล้ว`,
        description: 'ทีมงานได้สร้างห้องติดตามความคืบหน้าโครงการแล้ว สามารถตรวจสอบแผนงานและส่งเอกสารได้ตลอด 24 ชม.',
        deliverables: ['Client Portal Access'],
        attachment: null,
      },
    ],
  };

  const all = loadPortalProjects();
  const next = { [normalizedId]: newProject, ...all };
  savePortalProjects(next);
  return { next, created: newProject };
}

export function resetPortalProjects() {
  const fresh = deepClone(CLIENT_PORTAL_PROJECTS);
  savePortalProjects(fresh);
  return fresh;
}
