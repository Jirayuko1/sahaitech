import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientPortalShowcase } from './components/ClientPortalShowcase';
import { ProcessAndStackSection } from './components/ProcessAndStackSection';
import { FaqSection } from './components/FaqSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { Footer } from './components/Footer';
import { ClientPortal } from './components/ClientPortal';
import { AdminPortal } from './components/AdminPortal';
import { LiveDemoModal } from './components/LiveDemoModal';
import { CaseStudyPage } from './components/CaseStudyPage';
import { PrivacyPolicyModal, LineContactModal } from './components/Modals';
import { LiveChatWidget } from './components/LiveChatWidget';
import { MobileActionBar } from './components/MobileActionBar';
import { CASE_STUDIES } from './data/portfolioData';

function isTrackPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '') === '/track';
}

function isAdminPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '') === '/admin';
}

function getWorkSlugFromPath() {
  if (typeof window === 'undefined') return null;
  const clean = window.location.pathname.replace(/\/+$/, '');
  if (!clean.startsWith('/work/')) return null;
  return clean.slice('/work/'.length) || null;
}

export default function App() {
  const [routeIsTrack, setRouteIsTrack] = useState(isTrackPath);
  const [routeIsAdmin, setRouteIsAdmin] = useState(isAdminPath);
  const [activeWorkSlug, setActiveWorkSlug] = useState(getWorkSlugFromPath);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [lineModalOpen, setLineModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [preselectedPackage, setPreselectedPackage] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setRouteIsTrack(isTrackPath());
      setRouteIsAdmin(isAdminPath());
      setActiveWorkSlug(getWorkSlugFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update browser tab title dynamically per route
  useEffect(() => {
    if (routeIsAdmin) {
      document.title = 'Admin Console — จัดการระบบติดตามโครงการ | SahaiTech';
      return;
    }
    if (routeIsTrack) {
      document.title = 'Client Portal — ระบบติดตามความคืบหน้าโครงการ | SahaiTech';
      return;
    }
    if (activeWorkSlug) {
      const matched = CASE_STUDIES.find((c) => c.id === activeWorkSlug);
      if (matched) {
        document.title = `${matched.title} — ผลงาน SahaiTech`;
        return;
      }
    }
    document.title =
      'SahaiTech — รับพัฒนาเว็บไซต์ แอปพลิเคชัน และระบบซอฟต์แวร์ตามสั่งสำหรับธุรกิจ';
  }, [routeIsAdmin, routeIsTrack, activeWorkSlug]);

  useEffect(() => {
    const hasModal =
      (!routeIsTrack && portalModalOpen) ||
      Boolean(activeDemo) ||
      privacyOpen ||
      lineModalOpen;
    document.body.style.overflow = hasModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [routeIsTrack, portalModalOpen, activeDemo, privacyOpen, lineModalOpen]);

  const handleOpenPortal = useCallback(() => {
    setPortalModalOpen(true);
  }, []);

  const handleOpenTrackPage = useCallback((projectId = null) => {
    setPortalModalOpen(false);
    setActiveWorkSlug(null);
    setRouteIsAdmin(false);
    const nextUrl =
      typeof projectId === 'string' && projectId
        ? `/track?project=${encodeURIComponent(projectId)}`
        : '/track';
    window.history.pushState({}, '', nextUrl);
    setRouteIsTrack(true);
  }, []);

  const handleOpenAdminPage = useCallback(() => {
    setPortalModalOpen(false);
    setActiveWorkSlug(null);
    setRouteIsTrack(false);
    window.history.pushState({}, '', '/admin');
    setRouteIsAdmin(true);
  }, []);

  const handleExitTrackPage = useCallback(() => {
    window.history.pushState({}, '', '/');
    setRouteIsTrack(false);
    setRouteIsAdmin(false);
  }, []);

  const handleOpenCaseStudy = useCallback((study) => {
    if (!study?.id) return;
    window.history.pushState({}, '', `/work/${study.id}`);
    setRouteIsTrack(false);
    setActiveWorkSlug(study.id);
  }, []);

  const handleExitCaseStudy = useCallback((targetSectionId = null) => {
    window.history.pushState({}, '', '/');
    setActiveWorkSlug(null);
    if (targetSectionId) {
      setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, []);

  const handleSelectPackage = useCallback((pkg) => {
    setPreselectedPackage({
      formValue: pkg.formValue,
      recommendedBudget: pkg.recommendedBudget,
      prefillNote: `สนใจแพ็กเกจ ${pkg.name} (เริ่มต้น ${pkg.startingPrice} บาท) ต้องการสอบถามรายละเอียดเพิ่มเติม`,
      bannerLabel: `${pkg.name} (เริ่มต้น ${pkg.startingPrice} บาท)`,
      ts: Date.now(),
    });
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleApplyEstimate = useCallback((estimatePayload) => {
    setPreselectedPackage({
      ...estimatePayload,
      ts: Date.now(),
    });
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRequestQuoteFromDemo = useCallback((demoItem) => {
    const title = typeof demoItem === 'string' ? demoItem : demoItem?.title || '';
    const formValue =
      (typeof demoItem === 'object' && demoItem?.recommendedPackage) ||
      'ระบบจัดการหลังบ้าน / Web Application';
    const recommendedBudget =
      (typeof demoItem === 'object' && demoItem?.recommendedBudget) ||
      '35,000 – 50,000 บาท';

    setPreselectedPackage({
      formValue,
      recommendedBudget,
      prefillNote: `สนใจพัฒนาระบบลักษณะเดียวกับตัวอย่าง: ${title}`,
      bannerLabel: `อ้างอิงจากตัวอย่างระบบ: ${title}`,
      ts: Date.now(),
    });
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Dedicated standalone `/admin` route support
  if (routeIsAdmin) {
    return (
      <AdminPortal
        onBackHome={handleExitTrackPage}
        onOpenClientTrack={(projId) => handleOpenTrackPage(projId)}
      />
    );
  }

  // Dedicated standalone `/track` route support
  if (routeIsTrack) {
    return (
      <>
        <ClientPortal
          mode="page"
          isOpen
          onClose={handleExitTrackPage}
          onOpenAdmin={handleOpenAdminPage}
          onOpenStagingDemo={(demoStudy) => setActiveDemo(demoStudy)}
        />
        <LiveDemoModal
          demoItem={activeDemo}
          onClose={() => setActiveDemo(null)}
          onRequestQuote={(selectedDemo) => {
            handleExitTrackPage();
            setTimeout(() => handleRequestQuoteFromDemo(selectedDemo), 100);
          }}
        />
      </>
    );
  }

  // Full-Page Case Study Detail View (`/work/<id>`)
  const activeCaseStudy = activeWorkSlug
    ? CASE_STUDIES.find((c) => c.id === activeWorkSlug) || null
    : null;

  if (activeCaseStudy) {
    return (
      <>
        <CaseStudyPage
          study={activeCaseStudy}
          onBack={() => handleExitCaseStudy('portfolio')}
          onSelectStudy={handleOpenCaseStudy}
          onRequestQuote={(selectedStudy) => {
            window.history.pushState({}, '', '/');
            setActiveWorkSlug(null);
            setTimeout(() => handleRequestQuoteFromDemo(selectedStudy), 80);
          }}
          onOpenPortal={handleOpenPortal}
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onNavigateHomeSection={(sectionId) => handleExitCaseStudy(sectionId)}
        />

        <ClientPortal
          mode="modal"
          isOpen={portalModalOpen}
          onClose={() => setPortalModalOpen(false)}
          onOpenStagingDemo={(demoStudy) => setActiveDemo(demoStudy)}
          onOpenFullPage={handleOpenTrackPage}
          onOpenAdmin={handleOpenAdminPage}
          suspendEscape={Boolean(activeDemo)}
        />

        <LiveDemoModal
          demoItem={activeDemo}
          onClose={() => setActiveDemo(null)}
          onRequestQuote={(selectedDemo) => {
            setPortalModalOpen(false);
            window.history.pushState({}, '', '/');
            setActiveWorkSlug(null);
            setTimeout(() => handleRequestQuoteFromDemo(selectedDemo), 80);
          }}
        />

        <PrivacyPolicyModal
          isOpen={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
        />

        <LiveChatWidget isOpen={chatOpen} onOpenChange={setChatOpen} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#161616]">
      <Navbar onOpenPortal={handleOpenPortal} />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          onSelectPackage={handleSelectPackage}
          onApplyEstimate={handleApplyEstimate}
        />
        <PortfolioSection onOpenCaseStudy={handleOpenCaseStudy} />
        <ClientPortalShowcase onOpenPortal={handleOpenPortal} />
        <ProcessAndStackSection />
        <FaqSection />
        <ContactQuoteSection
          preselectedPackage={preselectedPackage}
          onOpenLineModal={() => setLineModalOpen(true)}
        />
      </main>

      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenPortal={handleOpenPortal}
      />

      {/* Interactive Modals */}
      <ClientPortal
        mode="modal"
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
        onOpenStagingDemo={(demoStudy) => setActiveDemo(demoStudy)}
        onOpenFullPage={handleOpenTrackPage}
        onOpenAdmin={handleOpenAdminPage}
        suspendEscape={Boolean(activeDemo)}
      />

      <LiveDemoModal
        demoItem={activeDemo}
        onClose={() => setActiveDemo(null)}
        onRequestQuote={(selectedDemo) => {
          setPortalModalOpen(false);
          handleRequestQuoteFromDemo(selectedDemo);
        }}
      />

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <LineContactModal
        isOpen={lineModalOpen}
        onClose={() => setLineModalOpen(false)}
      />

      {/* Sticky Mobile Conversion Bar & Live Chat Consultation Widget */}
      <MobileActionBar
        chatOpen={chatOpen}
        onOpenChat={() => setChatOpen(true)}
      />
      <LiveChatWidget isOpen={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
