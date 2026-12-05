import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  BRAND_CONFIG,
  SERVICE_PACKAGES,
  FAQ_ITEMS,
} from '../data/portfolioData';
import {
  DEFAULT_PAGE_COPY,
  mergePageCopy,
} from '../data/defaultPageCopy';

const MEDIA_BUCKET = 'portfolio-media';

export const DEFAULT_SITE_SETTINGS = {
  brand: { ...BRAND_CONFIG },
  packages: SERVICE_PACKAGES.map((pkg) => ({
    ...pkg,
    features: [...pkg.features],
  })),
  faqs: FAQ_ITEMS.map((item) => ({ ...item })),
  pageCopy: DEFAULT_PAGE_COPY,
};

/**
 * โหลดค่าตั้งค่าเว็บทั้งหมดจาก Supabase (`site_settings`) พร้อม Fallback อัตโนมัติเป็นค่าเริ่มต้น
 */
export async function fetchSiteSettings() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      brand: DEFAULT_SITE_SETTINGS.brand,
      packages: DEFAULT_SITE_SETTINGS.packages,
      faqs: DEFAULT_SITE_SETTINGS.faqs,
      pageCopy: DEFAULT_SITE_SETTINGS.pageCopy,
      source: 'fallback',
    };
  }

  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('key, value');

    if (error || !Array.isArray(data) || data.length === 0) {
      return {
        brand: DEFAULT_SITE_SETTINGS.brand,
        packages: DEFAULT_SITE_SETTINGS.packages,
        faqs: DEFAULT_SITE_SETTINGS.faqs,
        pageCopy: DEFAULT_SITE_SETTINGS.pageCopy,
        source: error ? 'fallback-error' : 'fallback-empty',
        error: error?.message || '',
      };
    }

    const byKey = {};
    for (const row of data) {
      byKey[row.key] = row.value;
    }

    const brand =
      byKey.brand && typeof byKey.brand === 'object'
        ? { ...DEFAULT_SITE_SETTINGS.brand, ...byKey.brand }
        : DEFAULT_SITE_SETTINGS.brand;

    const packages =
      Array.isArray(byKey.packages) && byKey.packages.length > 0
        ? byKey.packages
        : DEFAULT_SITE_SETTINGS.packages;

    const faqs =
      Array.isArray(byKey.faqs) && byKey.faqs.length > 0
        ? byKey.faqs
        : DEFAULT_SITE_SETTINGS.faqs;

    const pageCopy = mergePageCopy(byKey.page_copy);

    return { brand, packages, faqs, pageCopy, source: 'supabase' };
  } catch (err) {
    return {
      brand: DEFAULT_SITE_SETTINGS.brand,
      packages: DEFAULT_SITE_SETTINGS.packages,
      faqs: DEFAULT_SITE_SETTINGS.faqs,
      pageCopy: DEFAULT_SITE_SETTINGS.pageCopy,
      source: 'fallback-error',
      error: err?.message || '',
    };
  }
}

/**
 * บันทึกการตั้งค่า 1 หมวด ('brand' | 'packages' | 'faqs') ลง Supabase
 */
export async function saveSiteSetting(key, value) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { error } = await supabase
    .from('site_settings')
    .upsert({ key, value }, { onConflict: 'key' });

  if (error) throw new Error(error.message);
}

/**
 * อัปโหลดรูป QR Code LINE OA ขึ้น Supabase Storage (portfolio-media/brand/...)
 */
export async function uploadBrandQrImage(file) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  if (!file) throw new Error('ไม่พบไฟล์ที่เลือก');

  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowed.includes(file.type)) {
    throw new Error('รองรับเฉพาะไฟล์รูปภาพ JPG, PNG, WebP หรือ GIF เท่านั้น');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('ขนาดรูป QR Code ต้องไม่เกิน 5 MB');
  }

  const ext = (file.name.split('.').pop() || 'png')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const filePath = `brand/line-qr-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) throw new Error('ไม่สามารถสร้าง URL ของรูปภาพได้');
  return data.publicUrl;
}

/* ==================== TEAM ADMIN USERS ==================== */

export async function fetchAdminUsers() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('admin_users')
    .select('email, created_at')
    .order('created_at', { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function addAdminUser(email) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    throw new Error('กรุณากรอกอีเมลให้ถูกต้อง');
  }

  const { data, error } = await supabase
    .from('admin_users')
    .upsert({ email: cleanEmail }, { onConflict: 'email' })
    .select('email, created_at')
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function removeAdminUser(email) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
  const { error } = await supabase
    .from('admin_users')
    .delete()
    .eq('email', email);

  if (error) throw new Error(error.message);
}
