-- =============================================================================
-- SahaiTech Phase 3: Site Settings CMS (Brand, Packages, FAQ) & Team Admin Access
-- วิธีใช้งาน:
--   1. เปิด Supabase Dashboard -> SQL Editor -> New Query
--   2. วางโค้ดนี้ทั้งหมดแล้วกด Run
--   (ต้องรัน schema.sql มาก่อนเพื่อให้มีฟังก์ชัน public.is_admin() และ set_updated_at())
-- =============================================================================

-- 1. ตารางเก็บการตั้งค่าเนื้อหาหน้าเว็บ (brand / packages / faqs)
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

-- หน้าเว็บหลักดึงอ่านได้ทันที ส่วนการแก้ไขล็อกเฉพาะแอดมินใน admin_users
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

-- 2. เปิดสิทธิ์ให้แอดมินจัดการรายชื่อทีมแอดมินในตาราง admin_users จากหน้า /admin ได้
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
