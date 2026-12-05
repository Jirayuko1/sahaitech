-- =============================================================================
-- SahaiTech Phase 1: Quote Leads CRM Table & RLS Policies
-- วิธีใช้งาน:
--   1. เปิด Supabase Dashboard -> SQL Editor -> New Query
--   2. วางโค้ดนี้ทั้งหมดแล้วกด Run
--   (ต้องรัน schema.sql มาก่อนเพื่อให้มีฟังก์ชัน public.is_admin() และ set_updated_at())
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

-- ผู้เยี่ยมชมหน้าเว็บสามารถส่งฟอร์มเข้ามาได้ (INSERT เท่านั้น ไม่สามารถอ่านข้อมูลลูกค้าคนอื่นได้)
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

-- เฉพาะแอดมินใน admin_users เท่านั้นที่เปิดดู แก้ไขสถานะ จดโน้ต และลบข้อมูลลูกค้าได้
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
