import React, { useState, useEffect } from 'react';
import { CyberBackground } from './components/common/CyberBackground';
import { ScrollProgress } from './components/common/ScrollProgress';
import { BootSequence } from './components/common/BootSequence';
import { SearchModal } from './components/common/SearchModal';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Core and Extended Section components
import { Hero } from './components/sections/Hero';
import { DigitalDefenseCenter } from './components/sections/DigitalDefenseCenter/DigitalDefenseCenter';
import { Statistics } from './components/sections/Statistics';
import { WhatIsAttack } from './components/sections/WhatIsAttack';
import { AttackCards } from './components/sections/AttackCards';
import { AttackAnatomy } from './components/sections/AttackAnatomy/AttackAnatomy';
import { AttackLifecycle } from './components/sections/AttackLifecycle';
import { ThreatDatabase } from './components/sections/ThreatDatabase/ThreatDatabase';
import { AttackSimulator } from './components/sections/AttackSimulator/AttackSimulator';
import { SpotTheAttack } from './components/sections/SpotTheAttack/SpotTheAttack';
import { SecurityTest30s } from './components/sections/SecurityTest30s/SecurityTest30s';
import { CyberEscape } from './components/sections/CyberEscape/CyberEscape';
import { CyberArmor } from './components/sections/CyberArmor/CyberArmor';
import { CyberMirror } from './components/sections/CyberMirror/CyberMirror';
import { RedFlagWall } from './components/sections/RedFlagWall/RedFlagWall';
import { ThreatRadarMap } from './components/sections/ThreatRadarMap/ThreatRadarMap';
import { CyberMyths } from './components/sections/CyberMyths/CyberMyths';
import { RealWorldImpact } from './components/sections/RealWorldImpact';
import { PreventionCenter } from './components/sections/PreventionCenter';
import { TrustButVerify } from './components/sections/TrustButVerify/TrustButVerify';
import { EmergencyResponse } from './components/sections/EmergencyResponse/EmergencyResponse';
import { PhishingSimulator } from './components/sections/PhishingSimulator';
import { ThreatAnalyzer } from './components/sections/ThreatAnalyzer/ThreatAnalyzer';
import { CyberReadiness } from './components/sections/CyberReadiness/CyberReadiness';
import { DigitalDNA } from './components/sections/DigitalDNA/DigitalDNA';
import { SecurityJourney } from './components/sections/SecurityJourney/SecurityJourney';
import { DecisionScenarios } from './components/sections/DecisionScenarios/DecisionScenarios';
import { SecurityConstellation } from './components/sections/SecurityConstellation/SecurityConstellation';
import { AskCyberShield } from './components/sections/AskCyberShield/AskCyberShield';
import { ThreatDashboard } from './components/sections/ThreatDashboard';
import { ThreatWatch } from './components/sections/ThreatWatch/ThreatWatch';
import { CyberEvolutionTimeline } from './components/sections/CyberEvolutionTimeline/CyberEvolutionTimeline';
import { SecurityTips } from './components/sections/SecurityTips';
import { CyberWordOfTheDay } from './components/sections/CyberWordOfTheDay/CyberWordOfTheDay';
import { CyberAchievements } from './components/sections/Achievements/CyberAchievements';
import { StudentCyber } from './components/sections/StudentCyber';
import { IncidentResponse } from './components/sections/IncidentResponse';
import { AttackComparison } from './components/sections/AttackComparison';
import { BehindTheShield } from './components/sections/BehindTheShield/BehindTheShield';
import { CyberShieldPhilosophy } from './components/sections/CyberShieldPhilosophy/CyberShieldPhilosophy';
import { FaqSection } from './components/sections/FaqSection';
import { ResourcesSection } from './components/sections/ResourcesSection';
import { BeforeYouLeave } from './components/sections/BeforeYouLeave/BeforeYouLeave';
import { FinalCta } from './components/sections/FinalCta';

export const App: React.FC = () => {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [selectedAttackId, setSelectedAttackId] = useState<string | null>(null);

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

  return (
    <div className="relative min-h-screen bg-cyber-void text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* First-Session Cinematic Quick Boot Sequence */}
      <BootSequence />

      {/* Subtle Physical Digital Grain Noise Overlay */}
      <div className="cyber-noise-overlay" aria-hidden="true" />

      {/* Top Hairline Scroll Progress Bar */}
      <ScrollProgress />

      {/* Interactive Background Particle & Network Mesh */}
      <CyberBackground />

      {/* Main Sticky Navbar */}
      <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

      {/* Main Content Assembly */}
      <main className="relative z-10 space-y-0">
        {/* 1. Hero Section (Finalized, Approved Visual Identity) */}
        <Hero />

        {/* 2. Digital Defense Command Center */}
        <DigitalDefenseCenter />

        {/* 3. Cyber Threat Statistics */}
        <Statistics />

        {/* 4. What is a Cyber Attack? (4-Step Pipeline) */}
        <WhatIsAttack />

        {/* 5. Types of Cyber Attacks (12 Attack Cards + Modals) */}
        <AttackCards
          selectedAttackId={selectedAttackId}
          onClearSelectedAttack={() => setSelectedAttackId(null)}
        />

        {/* 6. Anatomy of an Attack (Interactive Kill-Chain Breakdown) */}
        <AttackAnatomy />

        {/* 7. How Cyber Attacks Work (Lifecycle) */}
        <AttackLifecycle />

        {/* 8. Cyber Threat Database (Searchable & Filterable Encyclopedia) */}
        <ThreatDatabase />

        {/* 9. Enter the Attack Simulator (Safe 5-Stage Progression) */}
        <AttackSimulator />

        {/* 10. Can You Spot the Attack? (Interactive Phishing Game) */}
        <SpotTheAttack />

        {/* 11. The 30-Second Security Test (Countdown Time-Attack Hotspots) */}
        <SecurityTest30s />

        {/* 12. Cyber Escape Room (3-Level Defensive Mini-Game) */}
        <CyberEscape />

        {/* 13. Build Your Cyber Armor (Layered Suit of Armor) */}
        <CyberArmor />

        {/* 14. Cyber Mirror (Attacker Perspective Exposure Diagnostic) */}
        <CyberMirror />

        {/* 15. Red Flag Wall (Floating Warning Cards & Social Engineering Reveals) */}
        <RedFlagWall />

        {/* 16. The Threat Radar (Central Sweeping Radar & Orbiting Nodes) */}
        <ThreatRadarMap />

        {/* 17. Cyber Myths vs Facts (Interactive Flip Cards) */}
        <CyberMyths />

        {/* 18. Real-World Impact */}
        <RealWorldImpact />

        {/* 19. Prevention Center (9 Defense Pillars) */}
        <PreventionCenter />

        {/* 20. Trust But Verify (Verification Protocols Runbook) */}
        <TrustButVerify />

        {/* 21. If This Happens, Do This (Emergency Action Quick Response Cards) */}
        <EmergencyResponse />

        {/* 22. Interactive Phishing Simulator Quiz */}
        <PhishingSimulator />

        {/* 23. CyberShield Threat Analyzer (URL & Message Heuristic Scanner) */}
        <ThreatAnalyzer />

        {/* 24. How Cyber-Ready Are You? (Personalized Readiness Profile) */}
        <CyberReadiness />

        {/* 25. Your Digital DNA (Security Fingerprint & Archetype) */}
        <DigitalDNA />

        {/* 26. Build Your Security Level (Security Journey Challenges) */}
        <SecurityJourney />

        {/* 27. You're Under Attack. What Do You Do? (Crisis Decision Drills) */}
        <DecisionScenarios />

        {/* 28. Security Constellation (Connected Layered Defense Galaxy) */}
        <SecurityConstellation />

        {/* 29. Ask CyberShield (Conversational Defense Assistant) */}
        <AskCyberShield />

        {/* 30. Threat Level Dashboard (SOC Simulation) */}
        <ThreatDashboard />

        {/* 31. Threat Watch (Cyber News Without The Noise) */}
        <ThreatWatch />

        {/* 32. How Cybersecurity Evolved (Horizontal Timeline) */}
        <CyberEvolutionTimeline />

        {/* 33. Security Tips (10 Rules of Digital Safety) */}
        <SecurityTips />

        {/* 34. Cyber Word of the Day & CyberDefender Achievements */}
        <section className="relative py-16 bg-cyber-void cyber-grid-bg border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
            <CyberWordOfTheDay />
            <CyberAchievements />
          </div>
        </section>

        {/* 35. Cybersecurity For Students */}
        <StudentCyber />

        {/* 36. Incident Response Protocol */}
        <IncidentResponse />

        {/* 37. Cyber Attack vs Prevention Matrix */}
        <AttackComparison />

        {/* 38. Behind the Shield (Creator Profile, Story Timeline & Mission) */}
        <BehindTheShield />

        {/* 39. CyberShield Philosophy & Final Shield Moment */}
        <CyberShieldPhilosophy />

        {/* 40. FAQ Section */}
        <FaqSection />

        {/* 41. Resources & Career Hub */}
        <ResourcesSection />

        {/* 42. Before You Leave (One Last Question CTA) */}
        <BeforeYouLeave />

        {/* 43. Final Call to Action */}
        <FinalCta />
      </main>

      {/* 44. Footer & Compliance */}
      <Footer />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectAttack={(id) => setSelectedAttackId(id)}
      />
    </div>
  );
};

export default App;
