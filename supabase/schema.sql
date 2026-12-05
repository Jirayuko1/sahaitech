-- =============================================================================
-- SahaiTech Admin CMS & Portfolio Schema (Supabase PostgreSQL + Storage + RLS)
-- วิธีใช้งาน:
--   1. เปิด Supabase Dashboard -> SQL Editor -> New Query
--   2. แก้ไขอีเมลแอดมินด้านล่างสุด (บรรทัด INSERT INTO public.admin_users)
--   3. กด Run ทีเดียวจบทั้งหมด
-- =============================================================================

-- 1. ตารางรายชื่ออีเมลแอดมินที่ได้รับอนุญาต (ป้องกันคนทั่วไปสมัครสมาชิกแล้วมาแก้ข้อมูล)
CREATE TABLE IF NOT EXISTS public.admin_users (
  email TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- อนุญาตให้ผู้ใช้ที่ล็อกอินแล้วเช็กเฉพาะแถวอีเมลของตัวเองได้เท่านั้น
DROP POLICY IF EXISTS "Users can check own admin status" ON public.admin_users;
CREATE POLICY "Users can check own admin status"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (LOWER(email) = LOWER(auth.jwt() ->> 'email'));

-- ฟังก์ชันตรวจสิทธิ์แอดมิน (ใช้ใน RLS Policy ของตารางและ Storage)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE LOWER(email) = LOWER(COALESCE(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. ตารางเก็บผลงานทั้งหมด (Portfolio / Case Studies)
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL DEFAULT 'CASE 01',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  client_label TEXT NOT NULL DEFAULT '',
  short_badge TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  short_summary TEXT NOT NULL DEFAULT '',
  delivery_time TEXT NOT NULL DEFAULT '',
  read_time TEXT NOT NULL DEFAULT 'อ่าน 3 นาที',
  scope_line TEXT NOT NULL DEFAULT '',
  tech_tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  pain_point TEXT NOT NULL DEFAULT '',
  solution TEXT NOT NULL DEFAULT '',
  result TEXT NOT NULL DEFAULT '',
  metrics JSONB NOT NULL DEFAULT '[]'::jsonb,
  client_overview JSONB NOT NULL DEFAULT '[]'::jsonb,
  challenge_headline TEXT NOT NULL DEFAULT '',
  challenge_intro TEXT NOT NULL DEFAULT '',
  challenges JSONB NOT NULL DEFAULT '[]'::jsonb,
  what_we_did_headline TEXT NOT NULL DEFAULT '',
  what_we_did_intro TEXT NOT NULL DEFAULT '',
  work_areas JSONB NOT NULL DEFAULT '[]'::jsonb,
  impact_quote TEXT NOT NULL DEFAULT '',
  impact_subtext TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  image_alt TEXT NOT NULL DEFAULT '',
  preview_video TEXT NOT NULL DEFAULT '',
  live_url TEXT NOT NULL DEFAULT '',
  recommended_package TEXT NOT NULL DEFAULT 'ระบบจัดการหลังบ้าน / Web Application',
  recommended_budget TEXT NOT NULL DEFAULT '35,000 – 50,000 บาท',
  demo_type TEXT NOT NULL DEFAULT 'web',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_portfolio_projects_sort
  ON public.portfolio_projects (sort_order ASC, created_at DESC);

-- อัปเดตคอลัมน์ updated_at อัตโนมัติทุกครั้งที่มีการแก้ไข
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_portfolio_projects_updated_at ON public.portfolio_projects;
CREATE TRIGGER trg_portfolio_projects_updated_at
  BEFORE UPDATE ON public.portfolio_projects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- เปิด Row Level Security (RLS)
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

-- ผู้เข้าชมทั่วไปดูได้เฉพาะผลงานที่เปิดเผยแพร่ (is_published = true) ส่วนแอดมินดูได้ทั้งหมด
DROP POLICY IF EXISTS "Public can read published portfolio projects" ON public.portfolio_projects;
CREATE POLICY "Public can read published portfolio projects"
  ON public.portfolio_projects
  FOR SELECT
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert portfolio projects" ON public.portfolio_projects;
CREATE POLICY "Admins can insert portfolio projects"
  ON public.portfolio_projects
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update portfolio projects" ON public.portfolio_projects;
CREATE POLICY "Admins can update portfolio projects"
  ON public.portfolio_projects
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete portfolio projects" ON public.portfolio_projects;
CREATE POLICY "Admins can delete portfolio projects"
  ON public.portfolio_projects
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 3. สร้าง Storage Bucket สำหรับอัปโหลดรูปภาพและวิดีโอผลงาน (portfolio-media)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  TRUE,
  26214400, -- 25 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Storage RLS Policies: ทุกคนดูไฟล์ได้ แต่เฉพาะแอดมินเท่านั้นที่อัปโหลด/แก้ไข/ลบได้
DROP POLICY IF EXISTS "Public can view portfolio media" ON storage.objects;
CREATE POLICY "Public can view portfolio media"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Admins can upload portfolio media" ON storage.objects;
CREATE POLICY "Admins can upload portfolio media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update portfolio media" ON storage.objects;
CREATE POLICY "Admins can update portfolio media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete portfolio media" ON storage.objects;
CREATE POLICY "Admins can delete portfolio media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

-- =============================================================================
-- 4. ตารางเก็บคำขอใบเสนอราคา (Quote Leads CRM)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.quote_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  contact_info TEXT NOT NULL,
  system_type TEXT NOT NULL DEFAULT '',
  budget TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'contact_form',
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost')),
  admin_notes TEXT NOT NULL DEFAULT '',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quote_leads_created_at
  ON public.quote_leads (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_quote_leads_status
  ON public.quote_leads (status);

DROP TRIGGER IF EXISTS trg_quote_leads_updated_at ON public.quote_leads;
CREATE TRIGGER trg_quote_leads_updated_at
  BEFORE UPDATE ON public.quote_leads
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.quote_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit quote leads" ON public.quote_leads;
CREATE POLICY "Public can submit quote leads"
  ON public.quote_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    LENGTH(TRIM(full_name)) > 0
    AND LENGTH(TRIM(contact_info)) > 0
    AND status = 'new'
    AND is_read = FALSE
  );

DROP POLICY IF EXISTS "Admins can read quote leads" ON public.quote_leads;
CREATE POLICY "Admins can read quote leads"
  ON public.quote_leads
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update quote leads" ON public.quote_leads;
CREATE POLICY "Admins can update quote leads"
  ON public.quote_leads
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete quote leads" ON public.quote_leads;
CREATE POLICY "Admins can delete quote leads"
  ON public.quote_leads
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- =============================================================================
-- 5. ระบบ Client Portal จริง (/track): โครงการลูกค้า + ไทม์ไลน์ + RPC ตรวจ PIN + Storage
-- =============================================================================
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

DROP POLICY IF EXISTS "Admins can manage client projects" ON public.client_projects;
CREATE POLICY "Admins can manage client projects"
  ON public.client_projects
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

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

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portal-files',
  'portal-files',
  TRUE,
  10485760,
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

-- =============================================================================
-- 6. ระบบตั้งค่าหน้าเว็บและจัดการทีมแอดมิน (Site Settings CMS & Team Access)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read site settings" ON public.site_settings;
CREATE POLICY "Public can read site settings"
  ON public.site_settings
  FOR SELECT
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can insert site settings" ON public.site_settings;
CREATE POLICY "Admins can insert site settings"
  ON public.site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update site settings" ON public.site_settings;
CREATE POLICY "Admins can update site settings"
  ON public.site_settings
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete site settings" ON public.site_settings;
CREATE POLICY "Admins can delete site settings"
  ON public.site_settings
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can list all admin users" ON public.admin_users;
CREATE POLICY "Admins can list all admin users"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can add admin users" ON public.admin_users;
CREATE POLICY "Admins can add admin users"
  ON public.admin_users
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can remove admin users" ON public.admin_users;
CREATE POLICY "Admins can remove admin users"
  ON public.admin_users
  FOR DELETE
  TO authenticated
  USING (public.is_admin() AND LOWER(email) <> LOWER(COALESCE(auth.jwt() ->> 'email', '')));

-- =============================================================================
-- 7. เพิ่มอีเมลแอดมินของคุณ (เปลี่ยนเป็นอีเมลเดียวกับที่คุณสร้างใน Authentication -> Users)
-- =============================================================================
INSERT INTO public.admin_users (email)
VALUES ('contact@sahaitech.com')
ON CONFLICT (email) DO NOTHING;
