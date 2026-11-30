import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ClientPortalShowcase } from './components/ClientPortalShowcase';
import { ClientPortal } from './components/ClientPortal';
import { ProcessAndStackSection } from './components/ProcessAndStackSection';
import { FaqSection } from './components/FaqSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { Footer } from './components/Footer';
import { LiveDemoModal } from './components/LiveDemoModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { MobileActionBar } from './components/MobileActionBar';
import { PrivacyPolicyModal, LineContactModal } from './components/Modals';

function isTrackRoute() {
  return window.location.pathname.replace(/\/+$/, '') === '/track';
}

export default function App() {
  const [routeIsTrack, setRouteIsTrack] = useState(() => isTrackRoute());
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [lineModalOpen, setLineModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [preselectedPackage, setPreselectedPackage] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setRouteIsTrack(isTrackRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const anyModalOpen =
      (!routeIsTrack && portalModalOpen) ||
      Boolean(activeDemo) ||
      privacyOpen ||
      lineModalOpen;
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [routeIsTrack, portalModalOpen, activeDemo, privacyOpen, lineModalOpen]);

  const handleOpenPortal = useCallback(() => {
    setPortalModalOpen(true);
  }, []);

  const handleOpenTrackPage = useCallback(() => {
    setPortalModalOpen(false);
    window.history.pushState({}, '', '/track');
    setRouteIsTrack(true);
    window.scrollTo({ top: 0 });
  }, []);

  const handleExitTrackPage = useCallback(() => {
    window.history.pushState({}, '', '/');
    setRouteIsTrack(false);
  }, []);

  const handleSelectPackage = useCallback((pkg) => {
    setPreselectedPackage({
      formValue: pkg.formValue,
      recommendedBudget: pkg.recommendedBudget,
      bannerLabel: `${pkg.name} (เริ่มต้น ${pkg.startingPrice} บาท)`,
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

  // Dedicated standalone `/track` route support
  if (routeIsTrack) {
    return (
      <>
        <ClientPortal
          mode="page"
          isOpen
          onClose={handleExitTrackPage}
          onOpenStagingDemo={(demoStudy) => setActiveDemo(demoStudy)}
        />
        <LiveDemoModal
          demoItem={activeDemo}
          onClose={() => setActiveDemo(null)}
          onRequestQuote={(title) => {
            handleExitTrackPage();
            setTimeout(() => handleRequestQuoteFromDemo(title), 100);
          }}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onOpenPortal={handleOpenPortal} />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectPackage={handleSelectPackage} />
        <PortfolioSection onOpenDemo={(study) => setActiveDemo(study)} />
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
        suspendEscape={Boolean(activeDemo)}
      />

      <LiveDemoModal
        demoItem={activeDemo}
        onClose={() => setActiveDemo(null)}
        onRequestQuote={(title) => {
          setPortalModalOpen(false);
          handleRequestQuoteFromDemo(title);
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

      {/* Mobile Sticky Bottom Conversion Bar (appears after scrolling past Hero) */}
      <MobileActionBar
        chatOpen={chatOpen}
        onOpenChat={() => setChatOpen(true)}
      />

      {/* Floating On-site Live Chat Widget */}
      <LiveChatWidget
        isOpen={chatOpen}
        onOpenChange={setChatOpen}
      />
    </div>
  );
}
