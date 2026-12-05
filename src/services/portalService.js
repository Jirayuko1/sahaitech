import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CLIENT_PORTAL_PROJECTS } from '../data/portfolioData';

const PORTAL_BUCKET = 'portal-files';

export const DEFAULT_PORTAL_PHASES = [
  {
    step: 1,
    name: 'สรุปความต้องการและแผนงาน',
    progress: 100,
    status: 'completed',
    note: 'สรุปรายละเอียดงานและวางแผนการทำงานเรียบร้อยแล้ว',
  },
  {
    step: 2,
    name: 'ออกแบบหน้าตาและขั้นตอนใช้งาน',
    progress: 50,
    status: 'in_progress',
    note: 'กำลังออกแบบหน้าจอเพื่อให้ใช้งานง่ายและส่งให้ตรวจแบบ',
  },
  {
    step: 3,
    name: 'พัฒนาระบบและฟังก์ชันหลัก',
    progress: 0,
    status: 'pending',
    note: 'จะเริ่มดำเนินการทันทีหลังยืนยันแบบหน้าจอเรียบร้อย',
  },
  {
    step: 4,
    name: 'ทดสอบก่อนเปิดใช้และส่งมอบงาน',
    progress: 0,
    status: 'pending',
    note: 'ตรวจรับระบบ อบรมการใช้งาน และส่งมอบงานครบ 100%',
  },
];

export const PORTAL_DEMO_OPTIONS = [
  { value: 'none', label: 'ไม่ใช้ Demo จำลอง (ใช้ลิงก์ Staging จริงด้านบน)' },
  { value: 'stock', label: 'Demo จำลอง: ระบบสต็อก & OMS' },
  { value: 'kiosk', label: 'Demo จำลอง: ตู้ Kiosk & บัตร NFC' },
  { value: 'clinic', label: 'Demo จำลอง: ระบบจองคิวคลินิก' },
  { value: 'classroom', label: 'Demo จำลอง: ห้องเรียน EdTech' },
];

export function computeOverallProgress(phases = []) {
  if (!Array.isArray(phases) || phases.length === 0) return 0;
  const total = phases.reduce((sum, ph) => sum + (Number(ph?.progress) || 0), 0);
  return Math.max(0, Math.min(100, Math.round(total / phases.length)));
}

export function deriveStatusLabel(phases = [], overallProgress = 0) {
  if (overallProgress >= 100) return 'ส่งมอบงานเรียบร้อยแล้ว (ดูแลหลังการขาย 90 วัน)';
  const active = phases.find((p) => p.status === 'in_progress');
  if (active) return `กำลังดำเนินการ (ขั้นตอนที่ ${active.step} จาก 4)`;
  const completedCount = phases.filter((p) => p.status === 'completed').length;
  if (completedCount === 0) return 'เริ่มดำเนินการ (ขั้นตอนที่ 1 จาก 4)';
  return `กำลังดำเนินการ (ขั้นตอนที่ ${Math.min(4, completedCount + 1)} จาก 4)`;
}

export function generateRandomPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function generateProjectCode(existingProjects = []) {
  const existingSet = new Set(
    existingProjects.map((p) => String(p.projectId || '').toUpperCase())
  );
  const year = new Date().getFullYear();
  for (let seq = 1; seq <= 999; seq += 1) {
    const candidate = `SHT-${year}-${String(seq).padStart(2, '0')}`;
    if (!existingSet.has(candidate)) return candidate;
  }
  return `SHT-${Date.now().toString().slice(-4)}`;
}

export function dbProjectToPortalModel(row) {
  const phases =
    Array.isArray(row.phases) && row.phases.length > 0
      ? row.phases
      : DEFAULT_PORTAL_PHASES;

  return {
    projectId: row.project_id,
    pin: row.pin || '',
    projectName: row.project_name || '',
    clientName: row.client_name || '',
    contactPerson: row.contact_person || '',
    leadEngineer: row.lead_engineer || 'ทีมวิศวกร SahaiTech',
    startDate: row.start_date || '',
    targetLaunchDate: row.target_launch_date || '',
    overallProgress:
      typeof row.overall_progress === 'number'
        ? row.overall_progress
        : computeOverallProgress(phases),
    statusLabel: row.status_label || '',
    stagingVersion: row.staging_version || 'v0.1.0',
    stagingUrl: row.staging_url || '',
    stagingUrlLabel:
      row.staging_url_label ||
      (row.staging_url ? row.staging_url.replace(/^https?:\/\//i, '') : ''),
    stagingDemoType: row.staging_demo_type || 'none',
    phases,
    isActive: row.is_active !== false,
    hasUnreadClientMsg: Boolean(row.has_unread_client_msg),
    createdAt: row.created_at || null,
    updatedAt: row.updated_at || null,
  };
}

export function dbEntryToTimelineItem(row) {
  return {
    id: row.id,
    projectId: row.project_id,
    weekLabel: row.week_label || '',
    author: row.author || '',
    authorRole: row.author_role === 'client' ? 'client' : 'team',
    title: row.title || '',
    description: row.description || '',
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    attachment: row.attachment || null,
    createdAt: row.created_at || null,
  };
}

/**
 * อัปโหลดไฟล์แนบ (รูปภาพ, PDF, DOCX, XLSX, ZIP สูงสุด 10 MB) ขึ้น Supabase Storage (portal-files)
 */
export async function uploadPortalFile(file, projectId) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  if (!file) return null;

  const maxBytes = 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('ขนาดไฟล์แนบต้องไม่เกิน 10 MB');
  }

  const safeProject = String(projectId || 'general')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '');
  const ext = (file.name.split('.').pop() || 'bin')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const filePath = `${safeProject}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(PORTAL_BUCKET)
    .upload(filePath, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type || 'application/octet-stream',
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from(PORTAL_BUCKET).getPublicUrl(filePath);
  const publicUrl = data?.publicUrl || '';
  const isImage = Boolean(file.type && file.type.startsWith('image/'));

  return {
    name: file.name,
    size: file.size,
    type: file.type || 'application/octet-stream',
    isImage,
    url: publicUrl,
    previewUrl: isImage ? publicUrl : null,
  };
}

/**
 * ล็อกอินฝั่งลูกค้าผ่าน RPC `portal_login` (ตรวจ Project ID + PIN ฝั่งเซิร์ฟเวอร์)
 * หากฐานข้อมูลยังไม่ถูกสร้างหรือยังไม่ได้ Seed โครงการตัวอย่าง จะ Fallback ไปใช้ข้อมูลตัวอย่าง SHT-2026 / SHT-2027 อัตโนมัติ
 */
export async function loginClientPortal(projectId, pin) {
  const normalizedId = String(projectId || '').trim().toUpperCase();
  const normalizedPin = String(pin || '').trim();

  if (!normalizedId || !normalizedPin) {
    throw new Error('กรุณากรอกรหัสโครงการและรหัส PIN 4 หลัก');
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.rpc('portal_login', {
        p_project_id: normalizedId,
        p_pin: normalizedPin,
      });

      if (!error && data?.project) {
        return {
          project: dbProjectToPortalModel(data.project),
          entries: Array.isArray(data.entries)
            ? data.entries.map(dbEntryToTimelineItem)
            : [],
          source: 'supabase',
        };
      }
    } catch {
      // Fall through to sample check below
    }
  }

  // Fallback for built-in sample demo projects (SHT-2026 / SHT-2027)
  const fallback = CLIENT_PORTAL_PROJECTS[normalizedId];
  if (fallback && fallback.pin === normalizedPin) {
    return {
      project: {
        ...fallback,
        stagingUrl: '',
        isActive: true,
      },
      entries: fallback.initialTimeline || [],
      source: 'demo-local',
    };
  }

  if (fallback && fallback.pin !== normalizedPin) {
    throw new Error(
      `รหัส PIN ไม่ถูกต้อง (รหัส PIN สำหรับโครงการตัวอย่าง ${normalizedId} คือ ${fallback.pin})`
    );
  }

  throw new Error(
    'ไม่พบรหัสโครงการหรือรหัส PIN ไม่ถูกต้อง กรุณาตรวจสอบข้อมูลอีกครั้ง'
  );
}

/**
 * ลูกค้าส่งข้อความ + แนบไฟล์ลงไทม์ไลน์ (บันทึกลง Supabase ผ่าน RPC + แจ้งเตือน Discord)
 */
export async function postClientPortalComment({
  project,
  pin,
  description,
  file = null,
  source = 'supabase',
}) {
  const cleanDesc = String(description || '').trim();
  const timeStr = new Date().toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateStr = new Date().toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const weekLabel = `${dateStr} เวลา ${timeStr} น.`;
  const title =
    file && !cleanDesc
      ? `แนบไฟล์เพิ่มเติม: ${file.name}`
      : 'ข้อความจากคุณถึงทีมงาน';
  const finalDesc =
    cleanDesc || 'แนบไฟล์เอกสารหรือรูปภาพเพิ่มเติมเพื่อให้ทีมงานตรวจสอบ';

  if (source === 'supabase' && isSupabaseConfigured && supabase) {
    let uploadedAttachment = null;
    if (file) {
      uploadedAttachment = await uploadPortalFile(file, project.projectId);
    }

    const { data, error } = await supabase.rpc('portal_add_client_entry', {
      p_project_id: project.projectId,
      p_pin: pin,
      p_week_label: weekLabel,
      p_title: title,
      p_description: finalDesc,
      p_attachment: uploadedAttachment,
    });

    if (error) {
      throw new Error(error.message || 'ไม่สามารถบันทึกข้อความได้ กรุณาลองใหม่อีกครั้ง');
    }

    // Fire Discord alert asynchronously without blocking client UX
    fetch('/api/notify-portal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: project.projectId,
        projectName: project.projectName,
        clientName: project.contactPerson || project.clientName || 'ผู้ว่าจ้าง',
        message: finalDesc,
        attachmentName: uploadedAttachment?.name || '',
      }),
    }).catch(() => {});

    return dbEntryToTimelineItem(data);
  }

  // Fallback local demo mode (no DB)
  let localAttachment = null;
  if (file) {
    const isImage = Boolean(file.type && file.type.startsWith('image/'));
    let previewUrl = null;
    if (isImage) {
      previewUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(typeof reader.result === 'string' ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
    }
    localAttachment = {
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      isImage,
      url: previewUrl || '',
      previewUrl,
    };
  }

  return {
    id: `client-${Date.now()}`,
    projectId: project.projectId,
    weekLabel,
    author: project.contactPerson || 'ผู้ว่าจ้าง',
    authorRole: 'client',
    title,
    description: finalDesc,
    deliverables: [],
    attachment: localAttachment,
    createdAt: new Date().toISOString(),
  };
}

/* ==================== ADMIN PORTAL FUNCTIONS ==================== */

export async function fetchAdminPortalProjects() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('client_projects')
    .select('*')
    .order('has_unread_client_msg', { ascending: false })
    .order('updated_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map(dbProjectToPortalModel);
}

export async function fetchAdminPortalEntries(projectId) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('client_portal_entries')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map(dbEntryToTimelineItem);
}

export async function saveAdminPortalProject(project, previousProjectId = null) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const cleanId = String(project.projectId || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '-');
  const cleanPin = String(project.pin || '').replace(/\D/g, '').slice(0, 6);

  if (!cleanId) throw new Error('กรุณาระบุรหัสโครงการ');
  if (cleanPin.length < 4) throw new Error('รหัส PIN ต้องเป็นตัวเลขอย่างน้อย 4 หลัก');

  const phases =
    Array.isArray(project.phases) && project.phases.length > 0
      ? project.phases.map((ph, idx) => ({
          step: idx + 1,
          name: String(ph.name || `ระยะที่ ${idx + 1}`).trim(),
          progress: Math.max(0, Math.min(100, Number(ph.progress) || 0)),
          status:
            ph.status === 'completed' || ph.status === 'in_progress'
              ? ph.status
              : 'pending',
          note: String(ph.note || '').trim(),
        }))
      : DEFAULT_PORTAL_PHASES;

  const overallProgress =
    typeof project.overallProgress === 'number'
      ? Math.max(0, Math.min(100, Math.round(project.overallProgress)))
      : computeOverallProgress(phases);

  const stagingUrl = String(project.stagingUrl || '').trim();

  const payload = {
    project_id: cleanId,
    pin: cleanPin,
    project_name: String(project.projectName || '').trim(),
    client_name: String(project.clientName || '').trim(),
    contact_person: String(project.contactPerson || '').trim(),
    lead_engineer:
      String(project.leadEngineer || '').trim() || 'ทีมวิศวกร SahaiTech',
    start_date: String(project.startDate || '').trim(),
    target_launch_date: String(project.targetLaunchDate || '').trim(),
    overall_progress: overallProgress,
    status_label:
      String(project.statusLabel || '').trim() ||
      deriveStatusLabel(phases, overallProgress),
    staging_version: String(project.stagingVersion || '').trim() || 'v0.1.0',
    staging_url: stagingUrl,
    staging_url_label:
      String(project.stagingUrlLabel || '').trim() ||
      stagingUrl.replace(/^https?:\/\//i, ''),
    staging_demo_type: String(project.stagingDemoType || 'none').trim(),
    phases,
    is_active: project.isActive !== false,
  };

  if (previousProjectId && previousProjectId !== cleanId) {
    const { data, error } = await supabase
      .from('client_projects')
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);

    // Move entries to new project_id before removing old row
    await supabase
      .from('client_portal_entries')
      .update({ project_id: cleanId })
      .eq('project_id', previousProjectId);
    await supabase
      .from('client_projects')
      .delete()
      .eq('project_id', previousProjectId);

    return dbProjectToPortalModel(data);
  }

  const { data, error } = await supabase
    .from('client_projects')
    .upsert(payload, { onConflict: 'project_id' })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return dbProjectToPortalModel(data);
}

export async function deleteAdminPortalProject(projectId) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  const { error } = await supabase
    .from('client_projects')
    .delete()
    .eq('project_id', projectId);
  if (error) throw new Error(error.message);
}

export async function markPortalProjectRead(projectId) {
  if (!supabase) return;
  await supabase
    .from('client_projects')
    .update({ has_unread_client_msg: false })
    .eq('project_id', projectId);
}

export async function addTeamPortalUpdate({
  projectId,
  weekLabel,
  author = 'ทีมวิศวกร SahaiTech',
  title,
  description,
  deliverables = [],
  file = null,
}) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  let attachment = null;
  if (file) {
    attachment = await uploadPortalFile(file, projectId);
  }

  const dateStr = new Date().toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const payload = {
    project_id: projectId,
    week_label: String(weekLabel || '').trim() || `อัปเดตงาน • ${dateStr}`,
    author: String(author || '').trim() || 'ทีมวิศวกร SahaiTech',
    author_role: 'team',
    title: String(title || '').trim(),
    description: String(description || '').trim(),
    deliverables: Array.isArray(deliverables)
      ? deliverables.map((d) => String(d).trim()).filter(Boolean)
      : [],
    attachment,
  };

  const { data, error } = await supabase
    .from('client_portal_entries')
    .insert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);

  // Touch project updated_at and clear unread flag since admin replied
  await supabase
    .from('client_projects')
    .update({ has_unread_client_msg: false, updated_at: new Date().toISOString() })
    .eq('project_id', projectId);

  return dbEntryToTimelineItem(data);
}

export async function deletePortalEntry(entryId) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  const { error } = await supabase
    .from('client_portal_entries')
    .delete()
    .eq('id', entryId);
  if (error) throw new Error(error.message);
}

/**
 * นำเข้า 2 โครงการตัวอย่าง (SHT-2026 และ SHT-2027) พร้อมไทม์ไลน์เริ่มต้นเข้าสู่ Supabase
 */
export async function seedDefaultPortalProjects() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const samples = Object.values(CLIENT_PORTAL_PROJECTS);

  for (const sample of samples) {
    const projectRow = {
      project_id: sample.projectId,
      pin: sample.pin,
      project_name: sample.projectName,
      client_name: sample.clientName,
      contact_person: sample.contactPerson,
      lead_engineer: sample.leadEngineer,
      start_date: sample.startDate,
      target_launch_date: sample.targetLaunchDate,
      overall_progress: sample.overallProgress,
      status_label: sample.statusLabel,
      staging_version: sample.stagingVersion,
      staging_url: '',
      staging_url_label: sample.stagingUrlLabel,
      staging_demo_type: sample.stagingDemoType || 'none',
      phases: sample.phases,
      is_active: true,
    };

    const { error: projErr } = await supabase
      .from('client_projects')
      .upsert(projectRow, { onConflict: 'project_id' });
    if (projErr) throw new Error(projErr.message);

    // Seed timeline entries only if this project currently has 0 entries (prevents duplicates on re-click)
    const { count } = await supabase
      .from('client_portal_entries')
      .select('id', { count: 'exact', head: true })
      .eq('project_id', sample.projectId);

    if (!count && Array.isArray(sample.initialTimeline) && sample.initialTimeline.length > 0) {
      const baseTime = Date.now() - sample.initialTimeline.length * 86400000;
      const orderedOldestFirst = [...sample.initialTimeline].reverse();
      const entryRows = orderedOldestFirst.map((entry, idx) => ({
        project_id: sample.projectId,
        week_label: entry.weekLabel,
        author: entry.author,
        author_role: entry.authorRole || 'team',
        title: entry.title,
        description: entry.description,
        deliverables: entry.deliverables || [],
        attachment: entry.attachment || null,
        created_at: new Date(baseTime + idx * 86400000).toISOString(),
      }));

      const { error: entryErr } = await supabase
        .from('client_portal_entries')
        .insert(entryRows);
      if (entryErr) throw new Error(entryErr.message);
    }
  }

  return fetchAdminPortalProjects();
}
