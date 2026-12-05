import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CASE_STUDIES } from '../data/portfolioData';

export const BUILT_IN_DEMO_TYPES = ['stock', 'kiosk', 'clinic', 'classroom'];

const STORAGE_BUCKET = 'portfolio-media';

export function slugifyProjectId(input) {
  const cleaned = String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  if (cleaned) return cleaned;
  return `project-${Date.now().toString(36)}`;
}

export function dbRowToCaseStudy(row) {
  return {
    id: row.id,
    code: row.code || 'CASE',
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
    isPublished: row.is_published !== false,
    clientLabel: row.client_label || '',
    shortBadge: row.short_badge || '',
    category: row.category || '',
    title: row.title || '',
    shortSummary: row.short_summary || '',
    deliveryTime: row.delivery_time || '',
    readTime: row.read_time || 'อ่าน 3 นาที',
    scopeLine: row.scope_line || '',
    techTags: Array.isArray(row.tech_tags) ? row.tech_tags : [],
    painPoint: row.pain_point || '',
    solution: row.solution || '',
    result: row.result || '',
    metrics: Array.isArray(row.metrics) ? row.metrics : [],
    clientOverview: Array.isArray(row.client_overview) ? row.client_overview : [],
    challengeHeadline: row.challenge_headline || '',
    challengeIntro: row.challenge_intro || '',
    challenges: Array.isArray(row.challenges) ? row.challenges : [],
    whatWeDidHeadline: row.what_we_did_headline || '',
    whatWeDidIntro: row.what_we_did_intro || '',
    workAreas: Array.isArray(row.work_areas) ? row.work_areas : [],
    impactQuote: row.impact_quote || '',
    impactSubtext: row.impact_subtext || '',
    image: row.image || '',
    imageAlt: row.image_alt || row.title || '',
    previewVideo: row.preview_video || '',
    liveUrl: row.live_url || '',
    recommendedPackage:
      row.recommended_package || 'ระบบจัดการหลังบ้าน / Web Application',
    recommendedBudget: row.recommended_budget || '35,000 – 50,000 บาท',
    demoType: row.demo_type || 'web',
    createdAt: row.created_at || null,
    updatedAt: row.updated_at || null,
  };
}

export function caseStudyToDbRow(study, overrides = {}) {
  return {
    id: slugifyProjectId(study.id || study.title),
    code: (study.code || 'CASE 01').trim(),
    sort_order:
      typeof overrides.sortOrder === 'number'
        ? overrides.sortOrder
        : typeof study.sortOrder === 'number'
        ? study.sortOrder
        : 0,
    is_published:
      typeof overrides.isPublished === 'boolean'
        ? overrides.isPublished
        : study.isPublished !== false,
    client_label: (study.clientLabel || '').trim(),
    short_badge: (study.shortBadge || '').trim(),
    category: (study.category || '').trim(),
    title: (study.title || '').trim(),
    short_summary: (study.shortSummary || '').trim(),
    delivery_time: (study.deliveryTime || '').trim(),
    read_time: (study.readTime || 'อ่าน 3 นาที').trim(),
    scope_line: (study.scopeLine || '').trim(),
    tech_tags: Array.isArray(study.techTags)
      ? study.techTags.map((t) => String(t).trim()).filter(Boolean)
      : [],
    pain_point: (study.painPoint || '').trim(),
    solution: (study.solution || '').trim(),
    result: (study.result || '').trim(),
    metrics: Array.isArray(study.metrics)
      ? study.metrics
          .map((m) => ({
            label: String(m?.label || '').trim(),
            value: String(m?.value || '').trim(),
          }))
          .filter((m) => m.label && m.value)
      : [],
    client_overview: Array.isArray(study.clientOverview)
      ? study.clientOverview.map((p) => String(p).trim()).filter(Boolean)
      : [],
    challenge_headline: (study.challengeHeadline || '').trim(),
    challenge_intro: (study.challengeIntro || '').trim(),
    challenges: Array.isArray(study.challenges)
      ? study.challenges
          .map((ch, i) => ({
            code: String(ch?.code || `CHALLENGE 0${i + 1}`).trim(),
            title: String(ch?.title || '').trim(),
            description: String(ch?.description || '').trim(),
          }))
          .filter((ch) => ch.title || ch.description)
      : [],
    what_we_did_headline: (study.whatWeDidHeadline || '').trim(),
    what_we_did_intro: (study.whatWeDidIntro || '').trim(),
    work_areas: Array.isArray(study.workAreas)
      ? study.workAreas
          .map((a, i) => ({
            areaCode: String(a?.areaCode || `AREA 0${i + 1}`).trim(),
            tag: String(a?.tag || 'DEVELOPMENT').trim(),
            title: String(a?.title || '').trim(),
            description: String(a?.description || '').trim(),
          }))
          .filter((a) => a.title || a.description)
      : [],
    impact_quote: (study.impactQuote || '').trim(),
    impact_subtext: (study.impactSubtext || '').trim(),
    image: (study.image || '').trim(),
    image_alt: (study.imageAlt || study.title || '').trim(),
    preview_video: (study.previewVideo || '').trim(),
    live_url: (study.liveUrl || '').trim(),
    recommended_package:
      (study.recommendedPackage || '').trim() ||
      'ระบบจัดการหลังบ้าน / Web Application',
    recommended_budget:
      (study.recommendedBudget || '').trim() || '35,000 – 50,000 บาท',
    demo_type: (study.demoType || 'web').trim(),
  };
}

/**
 * โหลดผลงานที่เปิดเผยแพร่สำหรับหน้าเว็บหลัก (มี Fallback เป็น 4 ผลงานเดิมหากยังไม่ได้เชื่อมหรือยังไม่มีข้อมูลในฐานข้อมูล)
 */
export async function fetchPublishedProjects() {
  if (!isSupabaseConfigured || !supabase) {
    return { projects: CASE_STUDIES, source: 'fallback' };
  }

  try {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      return { projects: CASE_STUDIES, source: 'fallback-error', error: error.message };
    }

    if (!data || data.length === 0) {
      return { projects: CASE_STUDIES, source: 'fallback-empty' };
    }

    return { projects: data.map(dbRowToCaseStudy), source: 'supabase' };
  } catch (err) {
    return { projects: CASE_STUDIES, source: 'fallback-error', error: err.message };
  }
}

/**
 * ตรวจสอบว่าบัญชีที่ล็อกอินอยู่ได้รับสิทธิ์แอดมินในตาราง admin_users หรือไม่
 */
export async function checkIsCurrentUserAdmin(email) {
  if (!supabase || !email) return false;
  const { data, error } = await supabase
    .from('admin_users')
    .select('email')
    .ilike('email', email.trim())
    .maybeSingle();

  if (error) return false;
  return Boolean(data?.email);
}

/**
 * โหลดผลงานทั้งหมดสำหรับหน้า Admin (รวมทั้ง Draft และ Published)
 */
export async function fetchAdminProjects() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map(dbRowToCaseStudy);
}

/**
 * บันทึกผลงาน (สร้างใหม่หรือแก้ไข)
 */
export async function savePortfolioProject(study, previousId = null) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const payload = caseStudyToDbRow(study);

  if (previousId && previousId !== payload.id) {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .insert(payload)
      .select()
      .single();

    if (error) throw new Error(error.message);

    await supabase.from('portfolio_projects').delete().eq('id', previousId);
    return dbRowToCaseStudy(data);
  }

  const { data, error } = await supabase
    .from('portfolio_projects')
    .upsert(payload, { onConflict: 'id' })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return dbRowToCaseStudy(data);
}

/**
 * ลบผลงาน
 */
export async function deletePortfolioProject(id) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

/**
 * สลับสถานะเผยแพร่ / ซ่อน (Draft)
 */
export async function togglePublishProject(id, nextPublished) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('portfolio_projects')
    .update({ is_published: nextPublished })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return dbRowToCaseStudy(data);
}

/**
 * สลับลำดับผลงาน 2 รายการ
 */
export async function swapProjectOrder(firstProject, secondProject) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const firstOrder = firstProject.sortOrder;
  const secondOrder = secondProject.sortOrder;
  const resolvedFirst = firstOrder === secondOrder ? firstOrder + 1 : secondOrder;
  const resolvedSecond = firstOrder === secondOrder ? firstOrder : firstOrder;

  const [r1, r2] = await Promise.all([
    supabase
      .from('portfolio_projects')
      .update({ sort_order: resolvedFirst })
      .eq('id', firstProject.id),
    supabase
      .from('portfolio_projects')
      .update({ sort_order: resolvedSecond })
      .eq('id', secondProject.id),
  ]);

  if (r1.error) throw new Error(r1.error.message);
  if (r2.error) throw new Error(r2.error.message);
}

/**
 * นำเข้า 4 ผลงานเดิมจากโค้ดเข้าสู่ฐานข้อมูล Supabase
 */
export async function seedDefaultProjects() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const rows = CASE_STUDIES.map((study, index) =>
    caseStudyToDbRow(study, {
      sortOrder: index + 1,
      isPublished: true,
    })
  );

  const { data, error } = await supabase
    .from('portfolio_projects')
    .upsert(rows, { onConflict: 'id' })
    .select();

  if (error) throw new Error(error.message);
  return (data || []).map(dbRowToCaseStudy);
}

/**
 * อัปโหลดรูปปกหรือวิดีโอพรีวิวขึ้น Supabase Storage (bucket: portfolio-media)
 */
export async function uploadPortfolioMedia(file, kind = 'image') {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  if (!file) throw new Error('ไม่พบไฟล์ที่เลือก');

  const isVideo = kind === 'video';
  const maxBytes = isVideo ? 25 * 1024 * 1024 : 8 * 1024 * 1024;
  const allowedTypes = isVideo
    ? ['video/mp4', 'video/webm']
    : ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!allowedTypes.includes(file.type)) {
    throw new Error(
      isVideo
        ? 'รองรับเฉพาะไฟล์วิดีโอ MP4 หรือ WebM เท่านั้น'
        : 'รองรับเฉพาะไฟล์รูปภาพ JPG, PNG, WebP หรือ GIF เท่านั้น'
    );
  }

  if (file.size > maxBytes) {
    throw new Error(
      isVideo
        ? 'ไฟล์วิดีโอต้องมีขนาดไม่เกิน 25 MB'
        : 'ไฟล์รูปภาพต้องมีขนาดไม่เกิน 8 MB'
    );
  }

  const ext = (file.name.split('.').pop() || (isVideo ? 'mp4' : 'jpg'))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const folder = isVideo ? 'videos' : 'images';
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) throw new Error('ไม่สามารถสร้าง URL ของไฟล์ได้');

  return data.publicUrl;
}
