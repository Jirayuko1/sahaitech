import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const LEAD_STATUS_OPTIONS = [
  {
    value: 'new',
    label: 'ใหม่',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    dotClass: 'bg-[#2563EB]',
  },
  {
    value: 'contacted',
    label: 'กำลังคุย',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    dotClass: 'bg-amber-500',
  },
  {
    value: 'quoted',
    label: 'ส่งใบเสนอราคาแล้ว',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dotClass: 'bg-indigo-600',
  },
  {
    value: 'won',
    label: 'ปิดการขาย',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-600',
  },
  {
    value: 'lost',
    label: 'ยกเลิก',
    badgeClass: 'bg-[#F5F5F5] text-[#666666] border-[#E2E2E2]',
    dotClass: 'bg-[#878787]',
  },
];

export const LEAD_SOURCE_LABELS = {
  contact_form: 'ฟอร์มติดต่อหน้าหลัก',
  package_card: 'ปุ่มเลือกแพ็กเกจ',
  project_estimator: 'เครื่องคำนวณงบ 15 วิ',
  case_study: 'หน้าตัวอย่างผลงาน',
  quick_brief: 'ปุ่มโจทย์ด่วนในฟอร์ม',
};

export function getStatusMeta(status) {
  return (
    LEAD_STATUS_OPTIONS.find((item) => item.value === status) ||
    LEAD_STATUS_OPTIONS[0]
  );
}

export function dbRowToLead(row) {
  return {
    id: row.id,
    fullName: row.full_name || '',
    contactInfo: row.contact_info || '',
    systemType: row.system_type || '',
    budget: row.budget || '',
    details: row.details || '',
    source: row.source || 'contact_form',
    status: row.status || 'new',
    adminNotes: row.admin_notes || '',
    isRead: Boolean(row.is_read),
    createdAt: row.created_at || null,
    updatedAt: row.updated_at || null,
  };
}

/**
 * ส่งข้อมูลคำขอใบเสนอราคาจากหน้าเว็บ -> บันทึกลง Supabase + แจ้งเตือน Discord ผ่าน Vercel API
 * หมายเหตุ: ไม่ใช้ .select() หลัง .insert() เพราะสิทธิ์ RLS อนุญาตให้คนทั่วไป INSERT เท่านั้น (ห้าม SELECT)
 */
export async function submitQuoteLead({
  fullName,
  contactInfo,
  systemType,
  budget,
  details,
  source = 'contact_form',
  website = '',
}) {
  // Honeypot anti-bot check
  if (website && String(website).trim() !== '') {
    return { savedToDb: true, notifiedDiscord: false };
  }

  const cleanPayload = {
    full_name: String(fullName || '').trim(),
    contact_info: String(contactInfo || '').trim(),
    system_type: String(systemType || '').trim(),
    budget: String(budget || '').trim(),
    details:
      String(details || '').trim() ||
      'ต้องการปรึกษาและให้ทีมช่วยวางโครงสร้างเบื้องต้น',
    source: String(source || 'contact_form').trim(),
    status: 'new',
    is_read: false,
  };

  let savedToDb = false;
  let dbError = null;

  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from('quote_leads').insert(cleanPayload);
      if (error) {
        dbError = error.message;
      } else {
        savedToDb = true;
      }
    } catch (err) {
      dbError = err?.message || 'ไม่สามารถเชื่อมต่อฐานข้อมูลได้';
    }
  }

  let notifiedDiscord = false;
  try {
    const res = await fetch('/api/notify-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: cleanPayload.full_name,
        contactInfo: cleanPayload.contact_info,
        systemType: cleanPayload.system_type,
        budget: cleanPayload.budget,
        details: cleanPayload.details,
        source: cleanPayload.source,
        website,
      }),
    });
    if (res.ok) {
      const json = await res.json().catch(() => ({}));
      notifiedDiscord = Boolean(json?.notified);
    }
  } catch {
    // Do not fail customer submission if Discord webhook endpoint is unavailable in local Vite dev
    notifiedDiscord = false;
  }

  return { savedToDb, notifiedDiscord, dbError };
}

/**
 * ดึงรายการ Leads ทั้งหมดสำหรับหน้า Admin
 */
export async function fetchAdminLeads() {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { data, error } = await supabase
    .from('quote_leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data || []).map(dbRowToLead);
}

/**
 * อัปเดตสถานะ / อ่านแล้ว / โน้ตภายในของ Lead
 */
export async function updateAdminLead(id, patch) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const dbPatch = {};
  if (typeof patch.status === 'string') dbPatch.status = patch.status;
  if (typeof patch.adminNotes === 'string') dbPatch.admin_notes = patch.adminNotes;
  if (typeof patch.isRead === 'boolean') dbPatch.is_read = patch.isRead;

  const { data, error } = await supabase
    .from('quote_leads')
    .update(dbPatch)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return dbRowToLead(data);
}

/**
 * ลบ Lead ออกจากฐานข้อมูล
 */
export async function deleteAdminLead(id) {
  if (!supabase) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');

  const { error } = await supabase.from('quote_leads').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

/**
 * ส่งออกรายการ Leads เป็นไฟล์ CSV (ใส่ UTF-8 BOM เพื่อเปิดภาษาไทยใน Excel ได้สมบูรณ์)
 */
export function exportLeadsToCsv(leads) {
  const headers = [
    'วันที่ติดต่อ',
    'ชื่อ-นามสกุล / บริษัท',
    'เบอร์โทร / LINE ID',
    'ประเภทระบบ',
    'งบประมาณ',
    'รายละเอียดโปรเจกต์',
    'ที่มา',
    'สถานะ',
    'โน้ตทีมงาน',
  ];

  const escapeCsv = (val) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = leads.map((lead) => {
    const dateStr = lead.createdAt
      ? new Date(lead.createdAt).toLocaleString('th-TH', {
          dateStyle: 'short',
          timeStyle: 'short',
        })
      : '';
    return [
      dateStr,
      lead.fullName,
      lead.contactInfo,
      lead.systemType,
      lead.budget,
      lead.details,
      LEAD_SOURCE_LABELS[lead.source] || lead.source,
      getStatusMeta(lead.status).label,
      lead.adminNotes,
    ]
      .map(escapeCsv)
      .join(',');
  });

  const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `sahaitech-leads-${dateStamp}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
