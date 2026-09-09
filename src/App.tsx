import React, { useState, useEffect } from 'react';
import { ScrollProgress } from './components/common/ScrollProgress';
import { SearchModal } from './components/common/SearchModal';
import { CyberCursor } from './components/common/CyberCursor';
import { Cyber3DViewerModal } from './components/3d/Cyber3DViewerModal';
import { CyberAssistModal } from './components/assistant/CyberAssistModal';
import { CyberAssistLauncher } from './components/assistant/CyberAssistLauncher';
import { CookieConsentModal } from './components/common/CookieConsentModal';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// ─── 6 VISUAL CHAPTERS ─────────────────────────────────────────────────────────

// 01. HERO — Cinematic full-viewport 3D + editorial typography
import { Hero } from './components/sections/Hero';

// 02. THREAT INTELLIGENCE — 3D threat landscape (replaces radar on homepage)
import { ThreatLandscape } from './components/sections/ThreatLandscape';

// 03. THE ATTACK — Spatial kill-chain progression
import { AttackChainScene } from './components/sections/AttackChainScene';

// 04. ANALYZE — Editorial URL scanner
import { AnalyzerScene } from './components/sections/AnalyzerScene';

// 05. ABOUT CYBERSHIELD — Typography + capabilities
import { AboutCyberShield } from './components/sections/AboutCyberShield';

// ─── DEDICATED FOUNDER PAGE ───────────────────────────────────────────────────
import { FounderPage } from './components/founder/FounderPage';
import { BehindTheShield } from './components/sections/BehindTheShield/BehindTheShield';

// ─── SECONDARY SECTIONS (Below fold, accessible via nav) ────────────────────────
import { ThreatRadarMap } from './components/sections/ThreatRadarMap/ThreatRadarMap';
import { AttackSimulator } from './components/sections/AttackSimulator/AttackSimulator';
import { ThreatAnalyzer } from './components/sections/ThreatAnalyzer/ThreatAnalyzer';
import { AttackLifecycle } from './components/sections/AttackLifecycle';
import { SecurityJourney } from './components/sections/SecurityJourney/SecurityJourney';
import { CyberReadiness } from './components/sections/CyberReadiness/CyberReadiness';
import { WhatIsAttack } from './components/sections/WhatIsAttack';
import { PreventionCenter } from './components/sections/PreventionCenter';
import { SpotTheAttack } from './components/sections/SpotTheAttack/SpotTheAttack';
import { ThreatDatabase } from './components/sections/ThreatDatabase/ThreatDatabase';
import { FaqSection } from './components/sections/FaqSection';

// Attack Detail Modal
import { AttackModal } from './components/sections/AttackModal';
import { attacksData, AttackDetail } from './data/attacksData';

export const App: React.FC = () => {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [is3DLabOpen, setIs3DLabOpen] = useState<boolean>(false);
  const [isAssistOpen, setIsAssistOpen] = useState<boolean>(false);
  const [selectedAttack, setSelectedAttack] = useState<AttackDetail | null>(null);

  // View state: 'home' | 'founder' with URL hash synchronization
  const [currentView, setCurrentView] = useState<'home' | 'founder'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#founder' || hash === '#/founder') {
        return 'founder';
      }
    }
    return 'home';
  });

  // Global shortcut to trigger search modal (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Event listener for external components triggering the Attack Modal
  useEffect(() => {
    const handleOpenModal = (e: CustomEvent<string>) => {
      const match = attacksData.find(a => a.id === e.detail);
      if (match) setSelectedAttack(match);
    };
    window.addEventListener('open-attack-modal' as any, handleOpenModal);
    return () => window.removeEventListener('open-attack-modal' as any, handleOpenModal);
  }, []);

  // Synchronize hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#founder' || hash === '#/founder') {
        setCurrentView('founder');
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToFounder = () => {
    window.location.hash = '#founder';
    setCurrentView('founder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    window.location.hash = '';
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If viewing the dedicated Founder Page
  if (currentView === 'founder') {
    return (
      <div className="relative min-h-screen bg-[var(--cs-bg)] text-[var(--cs-text-primary)] font-sans overflow-x-hidden transition-colors duration-300">
        <CookieConsentModal />
        <CyberCursor />
        <ScrollProgress />
        <FounderPage onBackToHome={navigateToHome} />

        {/* Floating Defense Assistant Launcher */}
        <CyberAssistLauncher
          isOpen={isAssistOpen}
          onToggle={() => setIsAssistOpen(!isAssistOpen)}
        />

        {/* Shield AI Defense Assistant Modal */}
        <CyberAssistModal
          isOpen={isAssistOpen}
          onClose={() => setIsAssistOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[var(--cs-bg)] text-[var(--cs-text-primary)] font-sans overflow-x-hidden transition-colors duration-300">
      {/* Cookie Consent */}
      <CookieConsentModal />

      {/* Crosshair Cursor on Desktop */}
      <CyberCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenLab={() => setIs3DLabOpen(true)}
        onOpenAssist={() => setIsAssistOpen(true)}
        onOpenFounder={navigateToFounder}
      />

      {/* ─── 6 VISUAL CHAPTERS ─── */}
      <main className="relative z-10">
        {/* 01. Hero — Cinematic full-viewport */}
        <Hero
          onOpenLab={() => setIs3DLabOpen(true)}
          onOpenFounder={navigateToFounder}
        />

        {/* 02. Threat Intelligence — 3D landscape */}
        <ThreatLandscape />

        {/* 03. The Attack — Kill chain progression */}
        <AttackChainScene />

        {/* 04. Analyze — URL Scanner */}
        <AnalyzerScene />

        {/* 05. About CyberShield */}
        <AboutCyberShield onOpenFounder={navigateToFounder} />

        {/* ─── SECONDARY SECTIONS (below fold, scrollable from nav) ─── */}
        <div className="border-t border-[var(--cs-border)]">
          <BehindTheShield onOpenFounderPage={navigateToFounder} />
          <ThreatRadarMap />
          <AttackSimulator />
          <AttackLifecycle />
          <SecurityJourney />
          <CyberReadiness />
          <WhatIsAttack />
          <PreventionCenter />
          <SpotTheAttack />
          <ThreatDatabase />
          <FaqSection />
        </div>
      </main>

      {/* Footer */}
      <Footer onOpenFounder={navigateToFounder} />

      {/* Floating Defense Assistant Launcher */}
      <CyberAssistLauncher
        isOpen={isAssistOpen}
        onToggle={() => setIsAssistOpen(!isAssistOpen)}
      />

      {/* Quick Search Modal (⌘K) */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectAttack={(attackId) => {
          const match = attacksData.find(a => a.id === attackId);
          if (match) setSelectedAttack(match);
        }}
        onOpenFounder={navigateToFounder}
      />

      {/* Cyber Attack Detail Modal */}
      <AttackModal
        attack={selectedAttack}
        onClose={() => setSelectedAttack(null)}
      />

      {/* Interactive 3D Cyber Defense Laboratory Modal */}
      <Cyber3DViewerModal
        isOpen={is3DLabOpen}
        onClose={() => setIs3DLabOpen(false)}
      />

      {/* Shield AI Defense Assistant Modal */}
      <CyberAssistModal
        isOpen={isAssistOpen}
        onClose={() => setIsAssistOpen(false)}
      />
    </div>
  );
};

export default App;

