-- =============================================================================
-- SahaiTech Phase 2: Real Client Portal (/track) Schema, RPC Security & Storage
-- วิธีใช้งาน:
--   1. เปิด Supabase Dashboard -> SQL Editor -> New Query
--   2. วางโค้ดนี้ทั้งหมดแล้วกด Run
--   (ต้องรัน schema.sql มาก่อนเพื่อให้มีฟังก์ชัน public.is_admin() และ set_updated_at())
-- =============================================================================

-- 1. ตารางโครงการลูกค้า (Client Portal Projects)
CREATE TABLE IF NOT EXISTS public.client_projects (
  project_id TEXT PRIMARY KEY,
  pin TEXT NOT NULL,
  project_name TEXT NOT NULL,
  client_name TEXT NOT NULL DEFAULT '',
  contact_person TEXT NOT NULL DEFAULT '',
  lead_engineer TEXT NOT NULL DEFAULT 'ทีมวิศวกร SahaiTech',
  start_date TEXT NOT NULL DEFAULT '',
  target_launch_date TEXT NOT NULL DEFAULT '',
  overall_progress INTEGER NOT NULL DEFAULT 0 CHECK (overall_progress >= 0 AND overall_progress <= 100),
  status_label TEXT NOT NULL DEFAULT 'เริ่มดำเนินการ (Phase 1)',
  staging_version TEXT NOT NULL DEFAULT 'v0.1.0',
  staging_url TEXT NOT NULL DEFAULT '',
  staging_url_label TEXT NOT NULL DEFAULT '',
  staging_demo_type TEXT NOT NULL DEFAULT 'none',
  phases JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  has_unread_client_msg BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_client_projects_updated_at
  ON public.client_projects (updated_at DESC);

DROP TRIGGER IF EXISTS trg_client_projects_updated_at ON public.client_projects;
CREATE TRIGGER trg_client_projects_updated_at
  BEFORE UPDATE ON public.client_projects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;

-- ล็อกการเข้าถึงตารางโดยตรงไว้เฉพาะแอดมินเท่านั้น (ลูกค้าทั่วไปเข้าผ่าน RPC ที่ตรวจ PIN เท่านั้น)
DROP POLICY IF EXISTS "Admins can manage client projects" ON public.client_projects;
CREATE POLICY "Admins can manage client projects"
  ON public.client_projects
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 2. ตารางไทม์ไลน์อัปเดตงานและคอมเมนต์ลูกค้า (Client Portal Entries)
CREATE TABLE IF NOT EXISTS public.client_portal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES public.client_projects(project_id) ON DELETE CASCADE,
  week_label TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  author_role TEXT NOT NULL DEFAULT 'team' CHECK (author_role IN ('team', 'client')),
  title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  attachment JSONB DEFAULT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_client_portal_entries_project
  ON public.client_portal_entries (project_id, created_at DESC);

ALTER TABLE public.client_portal_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can manage client portal entries" ON public.client_portal_entries;
CREATE POLICY "Admins can manage client portal entries"
  ON public.client_portal_entries
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 3. ฟังก์ชัน RPC ฝั่ง Server สำหรับลูกค้าล็อกอินด้วย Project ID + PIN (คืนเฉพาะโครงการของตัวเอง)
CREATE OR REPLACE FUNCTION public.portal_login(p_project_id TEXT, p_pin TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_project public.client_projects%ROWTYPE;
  v_entries JSONB;
BEGIN
  SELECT *
  INTO v_project
  FROM public.client_projects
  WHERE UPPER(project_id) = UPPER(TRIM(COALESCE(p_project_id, '')))
    AND pin = TRIM(COALESCE(p_pin, ''))
    AND is_active = TRUE
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'id', e.id,
        'project_id', e.project_id,
        'week_label', e.week_label,
        'author', e.author,
        'author_role', e.author_role,
        'title', e.title,
        'description', e.description,
        'deliverables', e.deliverables,
        'attachment', e.attachment,
        'created_at', e.created_at
      )
      ORDER BY e.created_at DESC
    ),
    '[]'::jsonb
  )
  INTO v_entries
  FROM public.client_portal_entries e
  WHERE e.project_id = v_project.project_id;

  RETURN jsonb_build_object(
    'project', jsonb_build_object(
      'project_id', v_project.project_id,
      'project_name', v_project.project_name,
      'client_name', v_project.client_name,
      'contact_person', v_project.contact_person,
      'lead_engineer', v_project.lead_engineer,
      'start_date', v_project.start_date,
      'target_launch_date', v_project.target_launch_date,
      'overall_progress', v_project.overall_progress,
      'status_label', v_project.status_label,
      'staging_version', v_project.staging_version,
      'staging_url', v_project.staging_url,
      'staging_url_label', v_project.staging_url_label,
      'staging_demo_type', v_project.staging_demo_type,
      'phases', v_project.phases,
      'is_active', v_project.is_active,
      'updated_at', v_project.updated_at
    ),
    'entries', v_entries
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.portal_login(TEXT, TEXT) TO anon, authenticated;

-- 4. ฟังก์ชัน RPC สำหรับลูกค้าส่งข้อความ/แนบไฟล์ลงไทม์ไลน์ (ตรวจ PIN ซ้ำทุกครั้งก่อนบันทึก)
CREATE OR REPLACE FUNCTION public.portal_add_client_entry(
  p_project_id TEXT,
  p_pin TEXT,
  p_week_label TEXT,
  p_title TEXT,
  p_description TEXT,
  p_attachment JSONB DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_project public.client_projects%ROWTYPE;
  v_inserted public.client_portal_entries%ROWTYPE;
BEGIN
  SELECT *
  INTO v_project
  FROM public.client_projects
  WHERE UPPER(project_id) = UPPER(TRIM(COALESCE(p_project_id, '')))
    AND pin = TRIM(COALESCE(p_pin, ''))
    AND is_active = TRUE
  LIMIT 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invalid project credentials';
  END IF;

  INSERT INTO public.client_portal_entries (
    project_id,
    week_label,
    author,
    author_role,
    title,
    description,
    deliverables,
    attachment
  )
  VALUES (
    v_project.project_id,
    LEFT(TRIM(COALESCE(p_week_label, 'ข้อความจากผู้ว่าจ้าง')), 120),
    COALESCE(NULLIF(TRIM(v_project.contact_person), ''), NULLIF(TRIM(v_project.client_name), ''), 'ผู้ว่าจ้าง'),
    'client',
    LEFT(TRIM(COALESCE(p_title, 'บันทึกเพิ่มเติมจากผู้ว่าจ้าง')), 240),
    LEFT(TRIM(COALESCE(p_description, '')), 4000),
    '[]'::jsonb,
    p_attachment
  )
  RETURNING * INTO v_inserted;

  UPDATE public.client_projects
  SET has_unread_client_msg = TRUE, updated_at = NOW()
  WHERE project_id = v_project.project_id;

  RETURN jsonb_build_object(
    'id', v_inserted.id,
    'project_id', v_inserted.project_id,
    'week_label', v_inserted.week_label,
    'author', v_inserted.author,
    'author_role', v_inserted.author_role,
    'title', v_inserted.title,
    'description', v_inserted.description,
    'deliverables', v_inserted.deliverables,
    'attachment', v_inserted.attachment,
    'created_at', v_inserted.created_at
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.portal_add_client_entry(TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) TO anon, authenticated;

-- 5. สร้าง Storage Bucket สำหรับไฟล์แนบในห้องติดตามงาน (portal-files)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portal-files',
  'portal-files',
  TRUE,
  10485760, -- 10 MB
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/x-zip-compressed',
    'text/plain'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- อนุญาตให้ลูกค้าที่ผ่านหน้าล็อกอินและแอดมินอัปโหลดไฟล์แนบได้ (ไม่เปิดสิทธิ์ list ให้ anon เพื่อป้องกันการสุ่มดูไฟล์โครงการอื่น)
DROP POLICY IF EXISTS "Portal users and admins can upload portal files" ON storage.objects;
CREATE POLICY "Portal users and admins can upload portal files"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'portal-files');

DROP POLICY IF EXISTS "Admins can view and delete portal files" ON storage.objects;
CREATE POLICY "Admins can view and delete portal files"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (bucket_id = 'portal-files' AND public.is_admin())
  WITH CHECK (bucket_id = 'portal-files' AND public.is_admin());
