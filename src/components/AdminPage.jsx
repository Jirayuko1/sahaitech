import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  RefreshCw,
  Database,
  FolderKanban,
  Users,
  Inbox,
  Search,
  Film,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldAlert,
  KeyRound,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { AdminProjectForm } from './AdminProjectForm';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  checkIsCurrentUserAdmin,
  fetchAdminProjects,
  savePortfolioProject,
  deletePortfolioProject,
  togglePublishProject,
  swapProjectOrder,
  seedDefaultProjects,
} from '../services/portfolioService';

export function AdminPage({ onExitAdmin, onOpenCaseStudy, onPortfolioUpdated }) {
  const [authLoading, setAuthLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Login form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Portfolio dashboard state
  const [activeTab, setActiveTab] = useState('portfolio');
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingProject, setEditingProject] = useState(null); // null = list, 'new' = create, object = edit
  const [pendingDelete, setPendingDelete] = useState(null);
  const [seeding, setSeeding] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  }, []);

  const loadProjects = useCallback(async () => {
    setLoadingProjects(true);
    try {
      const list = await fetchAdminProjects();
      setProjects(list);
    } catch (err) {
      showToast('error', `โหลดรายการผลงานไม่สำเร็จ: ${err.message}`);
    } finally {
      setLoadingProjects(false);
    }
  }, [showToast]);

  // Subscribe to Supabase Auth session
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    const verifySession = async (nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      if (nextSession?.user?.email) {
        const allowed = await checkIsCurrentUserAdmin(nextSession.user.email);
        if (!mounted) return;
        setIsAdmin(allowed);
      } else {
        setIsAdmin(false);
      }
      setAuthLoading(false);
    };

    supabase.auth.getSession().then(({ data }) => {
      verifySession(data.session || null);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      verifySession(nextSession || null);
    });

    return () => {
      mounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session && isAdmin) {
      loadProjects();
    }
  }, [session, isAdmin, loadProjects]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginError('');
    setLoginLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setLoginError(
          error.message === 'Invalid login credentials'
            ? 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง'
            : error.message
        );
      }
    } catch (err) {
      setLoginError(err.message || 'ไม่สามารถเข้าสู่ระบบได้ในขณะนี้');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProjects([]);
    setEditingProject(null);
    setEmail('');
    setPassword('');
  };

  const handleSaveProject = async (projectData, previousId) => {
    await savePortfolioProject(projectData, previousId);
    await loadProjects();
    onPortfolioUpdated?.();
    setEditingProject(null);
    showToast(
      'success',
      previousId
        ? `อัปเดตผลงาน "${projectData.title}" เรียบร้อยแล้ว`
        : `เพิ่มผลงาน "${projectData.title}" ขึ้นหน้าเว็บเรียบร้อยแล้ว`
    );
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setBusyId(target.id);
    try {
      await deletePortfolioProject(target.id);
      await loadProjects();
      onPortfolioUpdated?.();
      setPendingDelete(null);
      showToast('success', `ลบผลงาน "${target.title}" เรียบร้อยแล้ว`);
    } catch (err) {
      showToast('error', `ลบผลงานไม่สำเร็จ: ${err.message}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleTogglePublish = async (project) => {
    setBusyId(project.id);
    try {
      await togglePublishProject(project.id, !project.isPublished);
      await loadProjects();
      onPortfolioUpdated?.();
      showToast(
        'success',
        !project.isPublished
          ? `เผยแพร่ "${project.title}" ขึ้นหน้าเว็บแล้ว`
          : `ซ่อน "${project.title}" เป็นแบบร่างแล้ว`
      );
    } catch (err) {
      showToast('error', `เปลี่ยนสถานะไม่สำเร็จ: ${err.message}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleMoveOrder = async (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const a = projects[index];
    const b = projects[targetIdx];
    setBusyId(a.id);
    try {
      await swapProjectOrder(a, b);
      await loadProjects();
      onPortfolioUpdated?.();
    } catch (err) {
      showToast('error', `สลับลำดับไม่สำเร็จ: ${err.message}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      await seedDefaultProjects();
      await loadProjects();
      onPortfolioUpdated?.();
      showToast('success', 'นำเข้า 4 ผลงานเดิมเข้าสู่ฐานข้อมูล Supabase เรียบร้อยแล้ว');
    } catch (err) {
      showToast('error', `นำเข้าผลงานไม่สำเร็จ: ${err.message}`);
    } finally {
      setSeeding(false);
    }
  };

  // ===================== VIEW 1: SUPABASE NOT CONFIGURED =====================
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#161616] text-white flex items-center justify-center p-4">
        <div className="max-w-lg w-full rounded-2xl bg-[#1D1D1D] border border-white/[0.12] p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BrandMark size={28} />
              <span className="font-bold text-base tracking-[-0.02em]">
                Sahai<span className="text-blue-400">Tech</span> Admin
              </span>
            </div>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-xs text-[#B9B9B9] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>กลับหน้าเว็บ</span>
            </button>
          </div>

          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-4 flex items-start gap-3">
            <Database className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-semibold text-amber-200">
                ยังไม่ได้ตั้งค่า Environment Variables ของ Supabase
              </p>
              <p className="text-[#D4D4D4] leading-relaxed">
                กรุณาเพิ่มค่าเชื่อมต่อ Supabase ในไฟล์ <code className="font-mono text-white">.env.local</code> (สำหรับรันในเครื่อง) และใน{' '}
                <strong className="text-white">Vercel → Settings → Environment Variables</strong>:
              </p>
            </div>
          </div>

          <pre className="rounded-xl bg-[#121212] border border-white/[0.1] p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
{`VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...`}
          </pre>

          <ol className="space-y-2 text-xs text-[#B9B9B9] list-decimal list-inside leading-relaxed">
            <li>รันไฟล์ <code className="font-mono text-white">supabase/schema.sql</code> ใน Supabase SQL Editor</li>
            <li>สร้างบัญชีแอดมินใน Supabase → Authentication → Users (Email + Password)</li>
            <li>เพิ่มอีเมลแอดมินลงตาราง <code className="font-mono text-white">public.admin_users</code></li>
            <li>ใส่ 2 ตัวแปรด้านบนใน Vercel แล้ว Redeploy</li>
          </ol>

          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full h-11 rounded-lg bg-white hover:bg-[#E5E5E5] text-[#161616] text-sm font-semibold transition-colors"
          >
            กลับสู่หน้าหลัก SahaiTech
          </button>
        </div>
      </div>
    );
  }

  // ===================== VIEW 2: LOADING AUTH =====================
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#161616] text-white flex items-center justify-center p-4">
        <div className="flex items-center gap-3 text-sm text-[#B9B9B9]">
          <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          <span>กำลังตรวจสอบสิทธิ์ผู้ดูแลระบบ...</span>
        </div>
      </div>
    );
  }

  // ===================== VIEW 3: ADMIN LOGIN SCREEN =====================
  if (!session) {
    return (
      <div className="min-h-screen bg-[#161616] text-white flex flex-col justify-between p-4 sm:p-6">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 text-sm font-bold text-white"
          >
            <BrandMark size={26} />
            <span>
              Sahai<span className="text-blue-400">Tech</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/[0.16] hover:border-white text-xs font-medium text-[#D4D4D4] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>กลับหน้าหลัก</span>
          </button>
        </div>

        <div className="my-auto py-10 flex justify-center">
          <div className="max-w-md w-full rounded-2xl bg-[#1D1D1D] border border-white/[0.12] p-6 sm:p-8 shadow-[0_28px_64px_rgba(0,0,0,0.45)] space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/35 text-blue-400 flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-hero-thai text-xl sm:text-2xl font-bold text-white">
                เข้าสู่ระบบหลังบ้าน Admin
              </h1>
              <p className="text-xs sm:text-sm text-[#A3A3A3]">
                สำหรับทีมงาน SahaiTech จัดการผลงานและเนื้อหาหน้าเว็บ
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-xs font-semibold text-white/90 mb-1.5"
                >
                  อีเมลผู้ดูแลระบบ
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@sahaitech.com"
                  className="w-full rounded-lg border border-white/[0.16] bg-[#252525] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#878787] focus:border-white/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-semibold text-white/90 mb-1.5"
                >
                  รหัสผ่าน
                </label>
                <div className="relative">
                  <input
                    id="admin-login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-white/[0.16] bg-[#252525] px-4 py-3 pr-11 text-base sm:text-sm text-white placeholder:text-[#878787] focus:border-white/50 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-[#A3A3A3] hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="rounded-lg bg-rose-500/15 border border-rose-400/30 px-3.5 py-2.5 text-xs text-rose-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full min-h-[48px] px-5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#3B3B3B] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                {loginLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังเข้าสู่ระบบ...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>เข้าสู่ระบบหลังบ้าน</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-[11px] font-mono text-[#666666]">
          Protected by Supabase Auth & PostgreSQL Row Level Security
        </p>
      </div>
    );
  }

  // ===================== VIEW 4: LOGGED IN BUT NOT IN ADMIN_USERS =====================
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#161616] text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl bg-[#1D1D1D] border border-white/[0.12] p-6 sm:p-8 space-y-5 text-center">
          <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-white">บัญชีนี้ยังไม่ได้รับสิทธิ์ Admin</h2>
            <p className="text-xs sm:text-sm text-[#B9B9B9] leading-relaxed">
              บัญชี <strong className="font-mono text-white">{session.user?.email}</strong>{' '}
              ยังไม่ได้ถูกเพิ่มในตาราง <code className="font-mono text-white">public.admin_users</code> บน Supabase
            </p>
          </div>

          <pre className="text-left rounded-xl bg-[#121212] border border-white/[0.1] p-3.5 font-mono text-[11px] text-emerald-300 overflow-x-auto">
{`INSERT INTO public.admin_users (email)
VALUES ('${session.user?.email}');`}
          </pre>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={handleSignOut}
              className="flex-1 h-10 rounded-lg border border-white/20 hover:bg-white/[0.08] text-xs font-semibold text-white transition-colors"
            >
              ออกจากระบบ
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex-1 h-10 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white transition-colors"
            >
              ตรวจสอบสิทธิ์อีกครั้ง
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===================== VIEW 5: AUTHENTICATED ADMIN DASHBOARD =====================
  const filteredProjects = projects.filter((p) => {
    if (statusFilter === 'published' && !p.isPublished) return false;
    if (statusFilter === 'draft' && p.isPublished) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.clientLabel.toLowerCase().includes(q)
    );
  });

  const publishedCount = projects.filter((p) => p.isPublished).length;
  const draftCount = projects.length - publishedCount;

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#161616] flex flex-col">
      {/* Top Admin Navbar */}
      <header className="sticky top-0 z-30 h-16 bg-[#161616] text-white border-b border-white/[0.1]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="flex items-center gap-2 shrink-0"
            >
              <BrandMark size={26} />
              <span className="font-bold text-sm sm:text-base tracking-[-0.02em]">
                Sahai<span className="text-blue-400">Tech</span>
              </span>
            </button>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-white/[0.08] border border-white/[0.14] font-mono text-[10px] text-[#D4D4D4]">
              ADMIN CMS
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline text-xs font-mono text-[#A3A3A3]">
              {session.user?.email}
            </span>
            <button
              type="button"
              onClick={onExitAdmin}
              className="h-9 px-3 rounded-lg border border-white/[0.16] hover:border-white text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ดูหน้าเว็บจริง</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="h-9 px-3 rounded-lg bg-white/[0.08] hover:bg-rose-600 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Global Toast */}
        {toast && (
          <div
            className={`mb-5 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center gap-2.5 border ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        {/* Module Navigation Tabs (Ready to Scale for Client Portal & Leads) */}
        {!editingProject && (
          <div className="flex items-center gap-2 overflow-x-auto thin-scroll pb-2 mb-6 border-b border-[#E5E5E5]">
            <button
              type="button"
              onClick={() => setActiveTab('portfolio')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                activeTab === 'portfolio'
                  ? 'bg-[#161616] text-white'
                  : 'text-[#505050] hover:bg-white hover:text-[#161616]'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>จัดการผลงาน ({projects.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('portal')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                activeTab === 'portal'
                  ? 'bg-[#161616] text-white'
                  : 'text-[#878787] hover:bg-white hover:text-[#161616]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>ห้องติดตามงานลูกค้า</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#EBEBEB] text-[#505050]">
                เฟสถัดไป
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                activeTab === 'leads'
                  ? 'bg-[#161616] text-white'
                  : 'text-[#878787] hover:bg-white hover:text-[#161616]'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>ใบเสนอราคา (Leads)</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#EBEBEB] text-[#505050]">
                เฟสถัดไป
              </span>
            </button>
          </div>
        )}

        {/* Editor Mode */}
        {editingProject ? (
          <AdminProjectForm
            initialProject={editingProject === 'new' ? null : editingProject}
            nextIndex={projects.length + 1}
            onSave={handleSaveProject}
            onCancel={() => setEditingProject(null)}
          />
        ) : activeTab !== 'portfolio' ? (
          /* Future Module Placeholder */
          <div className="rounded-2xl bg-white border border-[#E5E5E5] p-10 text-center space-y-3">
            <p className="font-mono text-xs uppercase text-[#2563EB] font-semibold">
              READY TO EXTEND
            </p>
            <h2 className="text-lg font-bold text-[#161616]">
              {activeTab === 'portal'
                ? 'ระบบจัดการ Client Portal ลูกค้าจริง'
                : 'ระบบจัดการรายการใบเสนอราคา (Leads)'}
            </h2>
            <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
              โครงสร้างฐานข้อมูล Supabase และระบบล็อกอิน Admin พร้อมแล้ว สามารถต่อยอดโมดูลนี้เพิ่มได้ทันทีเมื่อต้องการค่ะ
            </p>
          </div>
        ) : (
          /* Portfolio Manager Dashboard */
          <div className="space-y-6">
            {/* Summary Metrics + Primary Action Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
                  <p className="text-[11px] font-medium text-[#666666]">ผลงานในระบบ</p>
                  <p className="font-mono text-2xl font-bold text-[#161616] mt-1">
                    {projects.length}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
                  <p className="text-[11px] font-medium text-emerald-700">เผยแพร่แล้ว</p>
                  <p className="font-mono text-2xl font-bold text-emerald-600 mt-1">
                    {publishedCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#E5E5E5] p-4">
                  <p className="text-[11px] font-medium text-[#666666]">แบบร่าง / ซ่อน</p>
                  <p className="font-mono text-2xl font-bold text-[#878787] mt-1">
                    {draftCount}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-xl bg-white border border-[#E5E5E5] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingProject('new')}
                    className="h-10 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>เพิ่มผลงานใหม่</span>
                  </button>

                  <button
                    type="button"
                    disabled={seeding}
                    onClick={handleSeedDefaults}
                    className="h-10 px-3.5 rounded-lg bg-[#161616] hover:bg-[#2A2A2A] disabled:bg-[#878787] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    {seeding ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>กำลังนำเข้า...</span>
                      </>
                    ) : (
                      <>
                        <Database className="w-3.5 h-3.5 text-blue-400" />
                        <span>นำเข้า 4 ผลงานเดิมเข้าฐานข้อมูล</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={loadProjects}
                  disabled={loadingProjects}
                  aria-label="รีเฟรชรายการ"
                  className="h-10 px-3 rounded-lg border border-[#D4D4D4] hover:border-[#161616] text-[#505050] hover:text-[#161616] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingProjects ? 'animate-spin' : ''}`} />
                  <span>รีเฟรช</span>
                </button>
              </div>
            </div>

            {/* Search & Status Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#878787] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาชื่อผลงาน, รหัส CASE หรือ slug..."
                  className="w-full rounded-lg border border-[#D4D4D4] bg-white pl-10 pr-4 py-2.5 text-sm text-[#161616] placeholder:text-[#878787] focus:border-[#161616] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {[
                  { key: 'all', label: 'ทั้งหมด' },
                  { key: 'published', label: 'เผยแพร่แล้ว' },
                  { key: 'draft', label: 'แบบร่าง' },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setStatusFilter(f.key)}
                    className={`h-9 px-3.5 rounded-lg text-xs font-semibold border transition-colors ${
                      statusFilter === f.key
                        ? 'bg-[#161616] border-[#161616] text-white'
                        : 'bg-white border-[#D4D4D4] text-[#505050] hover:border-[#161616]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Project List */}
            {loadingProjects ? (
              <div className="rounded-2xl bg-white border border-[#E5E5E5] p-12 flex items-center justify-center gap-2.5 text-sm text-[#666666]">
                <Loader2 className="w-5 h-5 animate-spin text-[#2563EB]" />
                <span>กำลังโหลดรายการผลงานจาก Supabase...</span>
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#E5E5E5] p-8 sm:p-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] border border-[#E5E5E5] text-[#161616] flex items-center justify-center mx-auto">
                  <FolderKanban className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#161616]">
                    ยังไม่มีผลงานในฐานข้อมูล Supabase
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
                    คุณสามารถกดปุ่มด้านล่างเพื่อ <strong>นำเข้า 4 ผลงานเดิม</strong> เข้ามาจัดการในหลังบ้านได้ทันที หรือเริ่มเพิ่มผลงานใหม่ได้เลย
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={handleSeedDefaults}
                    className="h-10 px-4 rounded-lg bg-[#161616] hover:bg-[#2A2A2A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <Database className="w-4 h-4 text-blue-400" />
                    <span>นำเข้า 4 ผลงานเดิมเข้าฐานข้อมูล</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject('new')}
                    className="h-10 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>เพิ่มผลงานใหม่</span>
                  </button>
                </div>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#E5E5E5] p-10 text-center text-sm text-[#666666]">
                ไม่พบผลงานที่ตรงกับคำค้นหา
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProjects.map((project) => {
                  const fullIndex = projects.findIndex((p) => p.id === project.id);
                  const isBusy = busyId === project.id;

                  return (
                    <div
                      key={project.id}
                      className="rounded-2xl bg-white border border-[#E5E5E5] p-4 sm:p-5 flex flex-col md:flex-row gap-4 sm:gap-5 items-stretch md:items-center justify-between hover:border-[#CCCCCC] transition-colors"
                    >
                      {/* Thumbnail + Info */}
                      <div className="flex flex-col sm:flex-row gap-4 min-w-0 flex-1">
                        <div className="relative w-full sm:w-44 aspect-[16/10] rounded-xl bg-[#161616] overflow-hidden border border-[#E5E5E5] shrink-0">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#878787] text-xs">
                              ไม่มีรูป
                            </div>
                          )}
                          {project.previewVideo && (
                            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono inline-flex items-center gap-1">
                              <Film className="w-2.5 h-2.5" />
                              MP4
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[#161616] px-2 py-0.5 rounded bg-[#F5F5F5] border border-[#E5E5E5]">
                              {project.code}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                                project.isPublished
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-[#F5F5F5] text-[#666666] border border-[#E2E2E2]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  project.isPublished ? 'bg-emerald-500' : 'bg-[#878787]'
                                }`}
                              />
                              {project.isPublished ? 'เผยแพร่แล้ว' : 'แบบร่าง (ซ่อน)'}
                            </span>
                            {project.shortBadge && (
                              <span className="font-mono text-[10px] text-[#878787] uppercase">
                                {project.shortBadge}
                              </span>
                            )}
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-[#161616] leading-snug">
                            {project.title}
                          </h3>

                          <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed">
                            {project.shortSummary}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] font-mono text-[#878787]">
                            <span>/work/{project.id}</span>
                            {project.metrics?.slice(0, 2).map((m) => (
                              <span key={m.label} className="text-[#505050]">
                                <strong className="text-[#161616]">{m.value}</strong> {m.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-wrap md:flex-nowrap items-center gap-1.5 pt-3 md:pt-0 border-t md:border-t-0 border-[#EBEBEB] shrink-0">
                        {statusFilter === 'all' && !searchQuery.trim() && (
                          <div className="flex items-center gap-1 mr-1">
                            <button
                              type="button"
                              disabled={isBusy || fullIndex === 0}
                              onClick={() => handleMoveOrder(fullIndex, -1)}
                              aria-label="เลื่อนขึ้น"
                              className="w-8 h-8 rounded-lg border border-[#E2E2E2] hover:border-[#161616] disabled:opacity-30 inline-flex items-center justify-center text-[#505050] hover:text-[#161616]"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || fullIndex === projects.length - 1}
                              onClick={() => handleMoveOrder(fullIndex, 1)}
                              aria-label="เลื่อนลง"
                              className="w-8 h-8 rounded-lg border border-[#E2E2E2] hover:border-[#161616] disabled:opacity-30 inline-flex items-center justify-center text-[#505050] hover:text-[#161616]"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project)}
                          aria-label="ดูหน้าผลงาน"
                          className="h-9 px-2.5 rounded-lg border border-[#E2E2E2] hover:border-[#161616] text-xs font-medium text-[#505050] hover:text-[#161616] inline-flex items-center gap-1 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span className="hidden xl:inline">ดูหน้าจริง</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleTogglePublish(project)}
                          className="h-9 px-2.5 rounded-lg border border-[#E2E2E2] hover:border-[#161616] text-xs font-medium text-[#505050] hover:text-[#161616] inline-flex items-center gap-1 transition-colors"
                        >
                          {project.isPublished ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>ซ่อน</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5 text-emerald-600" />
                              <span>เผยแพร่</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingProject(project)}
                          className="h-9 px-3 rounded-lg bg-[#161616] hover:bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>แก้ไข</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setPendingDelete(project)}
                          aria-label={`ลบ ${project.title}`}
                          className="w-9 h-9 rounded-lg border border-rose-200 hover:bg-rose-600 text-rose-600 hover:text-white inline-flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPendingDelete(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl border border-[#E5E5E5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[#161616]">ยืนยันการลบผลงาน</h3>
              <p className="text-xs sm:text-sm text-[#505050] leading-relaxed">
                ต้องการลบผลงาน <strong className="text-[#161616]">{pendingDelete.title}</strong> ออกจากฐานข้อมูลใช่หรือไม่? การลบนี้ไม่สามารถกู้คืนได้
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="h-10 px-4 rounded-lg border border-[#D4D4D4] text-xs font-semibold text-[#161616]"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={busyId === pendingDelete.id}
                onClick={handleConfirmDelete}
                className="h-10 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {busyId === pendingDelete.id ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>กำลังลบ...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ลบผลงานถาวร</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
