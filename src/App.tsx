import React, { useState, useEffect } from 'react';
import { ScrollProgress } from './components/common/ScrollProgress';
import { SearchModal } from './components/common/SearchModal';
import { CyberCursor } from './components/common/CyberCursor';
import { Cyber3DViewerModal } from './components/3d/Cyber3DViewerModal';
import { CyberAssistModal } from './components/assistant/CyberAssistModal';
import { CyberAssistLauncher } from './components/assistant/CyberAssistLauncher';
import { CookieConsentModal } from './components/common/CookieConsentModal';
import { CyberMatrixBackground } from './components/3d/CyberMatrixBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Narrative Story Flow Section Components
// 01. HERO — Sculptural 3D Physical Cyber Defense Installation & Massive Editorial Pitch
import { Hero } from './components/sections/Hero';

// 02. THREAT MARQUEE — Horizontal Dual-Direction Scrolling Threat Strip
import { ThreatMarquee } from './components/sections/ThreatMarquee';

// 03. ABOUT CYBERSHIELD — Dramatic High-Contrast Off-White Section
import { AboutCyberShield } from './components/sections/AboutCyberShield';

// 04. THREAT LANDSCAPE — Live Intercontinental Threat Radar Map & Attack Transmission
import { WhatIsAttack } from './components/sections/WhatIsAttack';
import { ThreatRadarMap } from './components/sections/ThreatRadarMap/ThreatRadarMap';

// 05. HOW ATTACKS WORK — 6-Stage Kill Chain Lifecycle & Attack Anatomy
import { AttackLifecycle } from './components/sections/AttackLifecycle';
import { FeaturedThreatStory } from './components/sections/FeaturedThreatStory';

// 06. PROTECTION LAYERS & 3D CYBERSHIELD LAB
import { PreventionCenter } from './components/sections/PreventionCenter';
import { AttackComparison } from './components/sections/AttackComparison';
import { CyberShieldLab } from './components/sections/CyberShieldLab';

// 07. THREAT ANALYZER — Flagship In-Browser Link & Message Inspection Engine
import { ThreatAnalyzer } from './components/sections/ThreatAnalyzer/ThreatAnalyzer';

// 08. CYBER INTELLIGENCE & ATTACK VECTORS
import { CyberIntelligenceGrid } from './components/sections/CyberIntelligenceGrid';
import { ThreatsWeTrack } from './components/sections/ThreatsWeTrack';

// 09. CHALLENGES & DRILLS — Safe Kill Chain Drills & Deception Triage
import { AttackSimulator } from './components/sections/AttackSimulator/AttackSimulator';
import { SpotTheAttack } from './components/sections/SpotTheAttack/SpotTheAttack';
import { PhishingSimulator } from './components/sections/PhishingSimulator';

// 10. CYBER LEARNING JOURNEY — Interactive 5-Stage Progression Roadmap
import { SecurityJourney } from './components/sections/SecurityJourney/SecurityJourney';

// 11. SECURITY READINESS & DEFENSE SUITE
import { CyberReadiness } from './components/sections/CyberReadiness/CyberReadiness';
import { CyberArmor } from './components/sections/CyberArmor/CyberArmor';
import { CyberMirror } from './components/sections/CyberMirror/CyberMirror';
import { CyberMyths } from './components/sections/CyberMyths/CyberMyths';
import { ThreatDatabase } from './components/sections/ThreatDatabase/ThreatDatabase';
import { Statistics } from './components/sections/Statistics';
import { SecurityTips } from './components/sections/SecurityTips';
import { StudentCyber } from './components/sections/StudentCyber';

// 12. COMMUNITY, LEADERBOARD & ACHIEVEMENTS
import { Leaderboard } from './components/sections/Leaderboard/Leaderboard';

// 13. BEHIND THE SHIELD, FAQ & FINAL CTA
import { BehindTheShield } from './components/sections/BehindTheShield/BehindTheShield';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCta } from './components/sections/FinalCta';

// Attack Detail Inspection Modal
import { AttackModal } from './components/sections/AttackModal';
import { attacksData, AttackDetail } from './data/attacksData';

export const App: React.FC = () => {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [is3DLabOpen, setIs3DLabOpen] = useState<boolean>(false);
  const [isAssistOpen, setIsAssistOpen] = useState<boolean>(false);
  const [selectedAttack, setSelectedAttack] = useState<AttackDetail | null>(null);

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

  return (
    <div className="relative min-h-screen bg-[#0C0C0C] text-[#F2F0EA] font-sans selection:bg-[#FF5500]/25 selection:text-white overflow-x-hidden">
      {/* 3D Multi-Layer Architectural Depth Atmosphere */}
      <CyberMatrixBackground />

      {/* Cookie & Session Access Protocol Gate */}
      <CookieConsentModal />

      {/* Crosshair Cursor on Desktop */}
      <CyberCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Editorial Navigation Bar */}
      <Navbar
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenLab={() => setIs3DLabOpen(true)}
        onOpenAssist={() => setIsAssistOpen(true)}
      />

      {/* ─── MASTER CYBERSHIELD IMMERSIVE NARRATIVE FLOW ─── */}
      <main className="relative z-10 space-y-0">
        {/* 01. Hero: Sculptural 3D Installation & Massive Editorial Headline */}
        <Hero onOpenLab={() => setIs3DLabOpen(true)} />

        {/* 02. Threat Marquee: Dual-Direction Kinetic Threat Strip */}
        <ThreatMarquee />

        {/* 03. About CyberShield: Dramatic High-Contrast Off-White Section */}
        <AboutCyberShield />

        {/* 04. Threat Landscape: Attack Pipeline & Live Threat Radar Map */}
        <WhatIsAttack />
        <ThreatRadarMap />

        {/* 05. How Attacks Work: 6-Stage Kill Chain Lifecycle & Attack Story */}
        <AttackLifecycle />
        <FeaturedThreatStory />

        {/* 06. Protection Layers, Attack vs Prevention Matrix & 3D Defense Laboratory */}
        <PreventionCenter />
        <AttackComparison />
        <CyberShieldLab onOpenLab={() => setIs3DLabOpen(true)} />

        {/* 07. Threat Analyzer: Flagship In-Browser Link & Message Inspection Engine */}
        <ThreatAnalyzer />

        {/* 08. Cyber Intelligence & Core Vectors */}
        <CyberIntelligenceGrid />
        <ThreatsWeTrack />

        {/* 09. Challenges & Drills: Safe Kill Chain Drills & Deception Triage */}
        <AttackSimulator />
        <SpotTheAttack />
        <PhishingSimulator />

        {/* 10. Cyber Learning Journey: 5-Stage Progression Roadmap */}
        <SecurityJourney />

        {/* 11. Security Readiness & Personal Defense Suite */}
        <CyberReadiness />
        <CyberArmor />
        <CyberMirror />
        <CyberMyths />

        {/* Threat Encyclopedia, Global Statistics & Campus Defense */}
        <ThreatDatabase />
        <Statistics />
        <SecurityTips />
        <StudentCyber />

        {/* 12. Community Leaderboard & Achievements */}
        <Leaderboard />

        {/* 13. Behind The Shield, FAQ & Final Launch CTA */}
        <BehindTheShield />
        <FaqSection />
        <FinalCta onOpenLab={() => setIs3DLabOpen(true)} />
      </main>

      {/* Minimal Editorial Footer */}
      <Footer />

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
