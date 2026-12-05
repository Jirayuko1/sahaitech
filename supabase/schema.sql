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
-- 5. เพิ่มอีเมลแอดมินของคุณ (เปลี่ยนเป็นอีเมลเดียวกับที่คุณสร้างใน Authentication -> Users)
-- =============================================================================
INSERT INTO public.admin_users (email)
VALUES ('contact@sahaitech.com')
ON CONFLICT (email) DO NOTHING;
