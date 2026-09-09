import React, { useState, useEffect, useRef } from 'react';
import {
  Globe,
  DollarSign,
  Crosshair,
  ShieldAlert,
  ShieldCheck,
  Activity,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Database,
  Users,
  CheckCircle2,
  X,
  Zap,
  Calculator,
  Info,
  Lock,
  Server,
  BarChart3,
  ChevronRight,
  Radio,
  FileText
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { playSound } from '../../utils/audio';
import {
  statisticsCategories,
  globalStatMetrics,
  industryCostsData,
  attackVectorsData,
  ransomwareStatsData,
  defenseRoiData,
  simulatedTelemetryEvents,
  entityProfiles,
  riskFactors,
  StatMetric
} from '../../data/statisticsData';

export const Statistics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'industry' | 'vectors' | 'ransomware' | 'defense'>('global');
  const [selectedMetric, setSelectedMetric] = useState<StatMetric | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Live session attack timer telemetry
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [activeTelemetryIndex, setActiveTelemetryIndex] = useState(0);

  // Calculator State
  const [selectedProfileId, setSelectedProfileId] = useState<string>('individual');
  const [selectedRiskFactorIds, setSelectedRiskFactorIds] = useState<string[]>(['no-mfa', 'reused-passwords']);

  // Track session timer for live attack counter
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Telemetry event cycle
  useEffect(() => {
    const ticker = setInterval(() => {
      setActiveTelemetryIndex((prev) => (prev + 1) % simulatedTelemetryEvents.length);
    }, 4500);
    return () => clearInterval(ticker);
  }, []);

  // Intersection observer for section entrance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Keyboard shortcut (Escape) to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedMetric) {
        setSelectedMetric(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMetric]);

  // Live Calculations based on session time
  // Global velocity: 1 attack every 39 seconds, ~11 new malware strains/second
  const liveAttacksLaunched = Math.max(1, Math.floor(sessionSeconds / 39) + 1);
  const liveMalwareDetected = Math.floor(sessionSeconds * 11.2) + 14;

  // Calculator computations
  const currentProfile = entityProfiles.find((p) => p.id === selectedProfileId) || entityProfiles[0];
  const activeFactors = riskFactors.filter((f) => selectedRiskFactorIds.includes(f.id));

  const totalMultiplier = activeFactors.reduce((acc, f) => acc * f.costMultiplier, 1.0);
  const estimatedCost = Math.round(currentProfile.baseCost * totalMultiplier);
  const totalDowntime = currentProfile.baseDowntimeDays + activeFactors.reduce((acc, f) => acc + f.downtimeDays, 0);

  const rawRiskScore = activeFactors.reduce((acc, f) => acc + f.weight, 0);
  const riskIndexScore = Math.min(100, Math.max(15, rawRiskScore));

  const toggleRiskFactor = (factorId: string) => {
    playSound('pop');
    setSelectedRiskFactorIds((prev) =>
      prev.includes(factorId) ? prev.filter((id) => id !== factorId) : [...prev, factorId]
    );
  };

  const getMetricIcon = (id: string) => {
    switch (id) {
      case 'human-error':
        return Users;
      case 'records-exposed':
        return Database;
      case 'attack-frequency':
        return Clock;
      case 'avg-breach-cost':
      case 'avg-ransom':
      case 'ai-savings':
        return DollarSign;
      case 'dwell-time':
      case 'downtime-days':
      case 'ir-dwell-reduction':
        return Activity;
      case 'new-malware':
      case 'orgs-hit':
        return ShieldAlert;
      case 'dual-extortion':
      case 'vectors':
        return Crosshair;
      case 'mfa-block-rate':
      case 'patch-efficiency':
        return ShieldCheck;
      default:
        return BarChart3;
    }
  };

  return (
    <section
      id="statistics"
      ref={sectionRef}
      className="relative py-20 bg-cyber-void border-b border-cyber-border cyber-grid-dots"
    >
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10"
        style={{
          opacity: hasAnimated ? 1 : 0,
          transform: hasAnimated ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <SectionHeader
          badge="REAL-WORLD THREAT INTELLIGENCE"
          title="CYBER THREAT TELEMETRY & METRICS"
          subtitle="Real-world statistics aggregated from authoritative cybersecurity studies (IBM Cost of Breach, Verizon DBIR, CISA, and SonicWall). Explore verified metrics, industry financial benchmarks, and calculate your exposure."
          badgeVariant="blue"
        />

        {/* 1. LIVE SESSION THREAT CLOCK & TELEMETRY STREAM */}
        <div className="rounded-xl bg-cyber-card border border-cyber-border p-4 sm:p-5 shadow-depth-2 transition-all duration-300 hover:border-sec-blue/30 hover:shadow-neon-blue">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Live Session Counter */}
            <div className="md:col-span-6 flex flex-wrap items-center gap-4 sm:gap-6 border-b md:border-b-0 md:border-r border-cyber-border pb-4 md:pb-0 md:pr-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sec-red opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sec-red" />
                </span>
                <span className="text-xs font-mono font-bold text-cyber-light tracking-wider">
                  SESSION CLOCK
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-display font-extrabold text-sec-blue">
                  {liveAttacksLaunched}
                </span>
                <span className="text-[11px] font-mono text-cyber-muted leading-tight">
                  Attacks launched globally<br />since page load
                </span>
              </div>

              <div className="flex items-baseline gap-2 pl-2 sm:pl-4 border-l border-cyber-border">
                <span className="text-xl sm:text-2xl font-display font-extrabold text-purple-400">
                  +{liveMalwareDetected}
                </span>
                <span className="text-[11px] font-mono text-cyber-muted leading-tight">
                  New malware payloads<br />compiled worldwide
                </span>
              </div>
            </div>

            {/* Simulated Live Global Telemetry Marquee */}
            <div className="md:col-span-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-sec-blue shrink-0">
                <Radio className="w-3.5 h-3.5 text-sec-blue animate-pulse" />
                <span className="hidden sm:inline">TELEMETRY:</span>
              </div>

              <div className="flex-1 overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-mono text-cyber-light animate-fadeIn truncate">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                      simulatedTelemetryEvents[activeTelemetryIndex].severity === 'CRIT'
                        ? 'bg-sec-red/15 text-sec-red border border-sec-red/30'
                        : simulatedTelemetryEvents[activeTelemetryIndex].severity === 'HIGH'
                        ? 'bg-sec-amber/15 text-sec-amber border border-sec-amber/30'
                        : 'bg-sec-blue/15 text-sec-blue border border-sec-blue/30'
                    }`}
                  >
                    {simulatedTelemetryEvents[activeTelemetryIndex].severity}
                  </span>
                  <span className="font-semibold text-cyber-light truncate">
                    {simulatedTelemetryEvents[activeTelemetryIndex].eventType}
                  </span>
                  <span className="text-cyber-muted text-[11px] hidden sm:inline truncate">
                    &bull; Target: {simulatedTelemetryEvents[activeTelemetryIndex].targetSector}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-mono text-cyber-dim shrink-0">
                {simulatedTelemetryEvents[activeTelemetryIndex].timestamp}
              </span>
            </div>
          </div>
        </div>

        {/* 2. CATEGORY SELECTOR TABS */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {statisticsCategories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  playSound('click');
                  setActiveTab(cat.id as typeof activeTab);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-4 py-2 rounded-lg font-mono text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                  isActive
                    ? 'bg-sec-blue text-white border-sec-blue shadow-xs'
                    : 'bg-cyber-surface text-cyber-muted border-cyber-border hover:border-sec-blue/40 hover:text-cyber-light'
                }`}
              >
                {cat.id === 'global' && <Globe className="w-3.5 h-3.5" />}
                {cat.id === 'industry' && <DollarSign className="w-3.5 h-3.5" />}
                {cat.id === 'vectors' && <Crosshair className="w-3.5 h-3.5" />}
                {cat.id === 'ransomware' && <ShieldAlert className="w-3.5 h-3.5" />}
                {cat.id === 'defense' && <ShieldCheck className="w-3.5 h-3.5" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>


        {/* 3. TAB CONTENT VIEWS */}

        {/* 3. TAB CONTENT VIEWS */}

        {/* TAB 1: GLOBAL THREAT VELOCITY */}
        {activeTab === 'global' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {globalStatMetrics.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-xl bg-cyber-card border border-cyber-border p-6 shadow-sec-card flex flex-col justify-between group transition-all duration-200 hover:border-sec-blue/40"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            item.color === 'rose'
                              ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                              : item.color === 'purple'
                              ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                              : item.color === 'amber'
                              ? 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                              : item.color === 'blue'
                              ? 'bg-sec-blue/10 text-sec-blue border border-sec-blue/20'
                              : item.color === 'emerald'
                              ? 'bg-sec-green/10 text-sec-green border border-sec-green/20'
                              : 'bg-sec-blue/10 text-sec-blue border border-sec-blue/20'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyber-surface border border-cyber-border text-[10px] font-mono text-cyber-muted">
                          {item.trendDirection === 'up' && <TrendingUp className="w-3 h-3 text-sec-red" />}
                          {item.trendDirection === 'down' && <TrendingDown className="w-3 h-3 text-sec-green" />}
                          {item.trendDirection === 'neutral' && <Activity className="w-3 h-3 text-sec-blue" />}
                          <span>{item.trend}</span>
                        </div>
                      </div>

                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyber-light tracking-tight">
                        {item.value}
                      </div>

                      <div className="text-sm font-semibold text-cyber-light mt-1 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-cyber-muted mt-2 leading-relaxed font-sans">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-cyber-border flex items-center justify-between">
                      <span className="text-[11px] font-mono text-cyber-dim">
                        {item.deepDive.source}
                      </span>

                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-sec-blue hover:text-blue-400 transition-colors cursor-pointer"
                      >
                        <span>Deep Dive</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: INDUSTRY BREACH COSTS */}
        {activeTab === 'industry' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 shadow-sec-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border pb-4 mb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-cyber-light flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-sec-amber" />
                    Global Average Breach Cost by Industry Sector
                  </h3>
                  <p className="text-xs text-cyber-muted mt-0.5 font-sans">
                    Benchmark financials including forensic discovery, regulatory fines, and downtime losses (IBM 2024).
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded bg-sec-amber/10 border border-sec-amber/20 text-sec-amber font-mono text-xs font-bold shrink-0 self-start sm:self-auto">
                  GLOBAL AVG: $4.88M
                </div>
              </div>

              {/* Comparative Horizontal Bar Charts */}
              <div className="space-y-4">
                {industryCostsData.map((item, idx) => {
                  const percentageWidth = Math.min(100, (item.avgCostMillion / 11.5) * 100);
                  return (
                    <div key={idx} className="space-y-1.5 group">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              item.riskRating === 'CRITICAL'
                                ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                                : item.riskRating === 'HIGH'
                                ? 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                                : 'bg-sec-blue/10 text-sec-blue border border-sec-blue/20'
                            }`}
                          >
                            {item.riskRating}
                          </span>
                          <span className="font-bold text-cyber-light">
                            {item.sector}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-cyber-dim text-[11px] hidden md:inline truncate max-w-sm">
                            {item.primaryThreat}
                          </span>
                          <span className="text-xs font-bold text-cyber-light font-display">
                            {item.costDisplay}
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar Container */}
                      <div className="h-2 w-full bg-cyber-surface rounded-full overflow-hidden border border-cyber-border">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: `${percentageWidth}%`,
                            backgroundColor: item.color
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Callout insight */}
              <div className="mt-6 p-3.5 rounded-lg bg-cyber-surface border border-cyber-border flex items-start gap-2.5 text-xs text-cyber-muted font-sans">
                <Zap className="w-4 h-4 text-sec-blue shrink-0 mt-0.5" />
                <p>
                  <strong className="text-cyber-light">Why Healthcare tops the chart ($10.93M):</strong> Protected Health Information (PHI) is non-perishable. Attackers extort hospitals with operational downtime that threatens patient lives, leading to higher compliance fines and ransom pressure.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ATTACK VECTORS & INFILTRATION */}
        {activeTab === 'vectors' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Vector Distribution Breakdown */}
              <div className="lg:col-span-7 rounded-xl bg-cyber-card border border-cyber-border p-6 shadow-sec-card space-y-5">
                <div className="border-b border-cyber-border pb-3">
                  <h3 className="text-base sm:text-lg font-display font-bold text-cyber-light flex items-center gap-2">
                    <Crosshair className="w-5 h-5 text-purple-400" />
                    Primary Initial Attack Vectors & Infiltration Methods
                  </h3>
                  <p className="text-xs text-cyber-muted mt-0.5 font-sans">
                    How threat actors successfully breached enterprise and personal perimeters.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {attackVectorsData.map((vec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-xs sm:text-sm text-cyber-light">
                          {vec.name}
                        </span>
                        <span className="font-mono font-extrabold text-sm text-purple-400">
                          {vec.percentage}%
                        </span>
                      </div>

                      {/* Percentage gauge */}
                      <div className="h-1.5 w-full bg-cyber-card rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${vec.percentage * 2.5}%`,
                            backgroundColor: vec.color
                          }}
                        />
                      </div>

                      <p className="text-xs text-cyber-muted leading-relaxed font-sans">
                        {vec.description}
                      </p>

                      <div className="flex items-center justify-between text-[11px] font-mono text-cyber-dim pt-1 border-t border-cyber-border">
                        <span>Avg Cost: <strong className="text-cyber-light">{vec.avgBreachCost}</strong></span>
                        <span>Dwell Time: <strong className="text-cyber-light">{vec.meanTimeToIdentifyDays} days</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Key Takeaway Cards */}
              <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
                <div className="rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card space-y-3">
                  <div className="flex items-center gap-2 text-sec-blue font-mono text-xs font-bold">
                    <ShieldAlert className="w-4 h-4" />
                    CRITICAL VECTOR INSIGHT
                  </div>
                  <h4 className="text-sm sm:text-base font-display font-bold text-cyber-light">
                    Compromised Credentials Cause Longest Dwell Time (328 Days)
                  </h4>
                  <p className="text-xs text-cyber-muted leading-relaxed font-sans">
                    When attackers log in using legitimate stolen passwords, security software sees normal user activity. Without behavioral anomaly detection and phishing-resistant MFA, attackers roam undetected for nearly an entire calendar year.
                  </p>
                </div>

                <div className="rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card space-y-3">
                  <div className="flex items-center gap-2 text-sec-green font-mono text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    THE FIRST LINE OF DEFENSE
                  </div>
                  <h4 className="text-sm sm:text-base font-display font-bold text-cyber-light">
                    Top 2 Vectors Account for 65% of All Intrusions
                  </h4>
                  <p className="text-xs text-cyber-muted leading-relaxed font-sans">
                    Enforcing FIDO2 Multi-Factor Authentication and deploying automated anti-phishing filters instantly neutralizes the two biggest initial access methods used by ransomware groups worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RANSOMWARE & EXTORTION */}
        {activeTab === 'ransomware' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ransomwareStatsData.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card flex flex-col justify-between group transition-all duration-200 hover:border-sec-red/40"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-sec-red/10 text-sec-red border border-sec-red/20 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-red/10 text-sec-red border border-sec-red/20">
                          EXTORTION
                        </span>
                      </div>

                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyber-light tracking-tight">
                        {item.value}
                      </div>

                      <div className="text-xs sm:text-sm font-semibold text-cyber-light mt-1 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-cyber-muted mt-1.5 leading-relaxed font-sans">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between">
                      <span className="text-[11px] font-mono text-cyber-dim">
                        {item.deepDive.source}
                      </span>
                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-sec-red hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <span>Deep Dive</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: DEFENSIVE ROI & CONTAINMENT */}
        {activeTab === 'defense' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {defenseRoiData.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-xl bg-cyber-card border border-cyber-border p-5 shadow-sec-card flex flex-col justify-between group transition-all duration-200 hover:border-sec-green/40"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-sec-green/10 text-sec-green border border-sec-green/20 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-green/10 text-sec-green border border-sec-green/20">
                          PROVEN ROI
                        </span>
                      </div>

                      <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyber-light tracking-tight">
                        {item.value}
                      </div>

                      <div className="text-xs sm:text-sm font-semibold text-cyber-light mt-1 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-cyber-muted mt-1.5 leading-relaxed font-sans">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-cyber-border flex items-center justify-between">
                      <span className="text-[11px] font-mono text-cyber-dim">
                        {item.deepDive.source}
                      </span>
                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-sec-green hover:text-emerald-400 transition-colors cursor-pointer"
                      >
                        <span>Deep Dive</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. INTERACTIVE BREACH IMPACT & COST CALCULATOR */}
        <div className="mt-12 rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-8 shadow-sec-card">
          <div className="border-b border-cyber-border pb-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-sec-blue/10 border border-sec-blue/20 text-sec-blue text-xs font-mono font-bold mb-2">
                <Calculator className="w-3.5 h-3.5" />
                INTERACTIVE ESTIMATOR
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-cyber-light">
                Personal & Organizational Breach Risk Calculator
              </h3>
              <p className="text-xs text-cyber-muted mt-0.5 max-w-2xl font-sans">
                Select your entity profile and current security vulnerabilities to calculate estimated incident financial exposure and containment downtime based on industry averages.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Configuration Inputs */}
            <div className="lg:col-span-7 space-y-5">
              {/* 1. Entity Profile Selector */}
              <div>
                <label className="block text-xs font-mono font-bold text-sec-blue uppercase tracking-wider mb-2.5">
                  Step 1: Select Entity Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {entityProfiles.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => {
                        playSound('click');
                        setSelectedProfileId(profile.id);
                      }}
                      onMouseEnter={() => playSound('hover')}
                      className={`p-3 rounded-lg text-left border transition-all cursor-pointer ${
                        selectedProfileId === profile.id
                          ? 'bg-sec-blue/15 border-sec-blue text-cyber-light'
                          : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:border-cyber-border/80'
                      }`}
                    >
                      <div className="text-xs font-bold font-display text-cyber-light">
                        {profile.name}
                      </div>
                      <p className="text-[11px] text-cyber-dim mt-0.5">
                        {profile.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Active Risk Factors Checkboxes */}
              <div>
                <label className="block text-xs font-mono font-bold text-sec-blue uppercase tracking-wider mb-2.5">
                  Step 2: Select Unaddressed Risk Factors & Bad Habits
                </label>
                <div className="space-y-2">
                  {riskFactors.map((factor) => {
                    const isChecked = selectedRiskFactorIds.includes(factor.id);
                    return (
                      <div
                        key={factor.id}
                        onClick={() => toggleRiskFactor(factor.id)}
                        onMouseEnter={() => playSound('hover')}
                        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-start gap-3 ${
                          isChecked
                            ? 'bg-sec-red/10 border-sec-red/40 text-cyber-light'
                            : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:border-cyber-border/80'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                            isChecked
                              ? 'bg-sec-red border-sec-red text-white'
                              : 'bg-cyber-card border-cyber-border'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-cyber-light">
                            {factor.name}
                          </div>
                          <p className="text-[11px] text-cyber-muted mt-0.5 font-sans">
                            {factor.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Real-time Exposure Dashboard */}
            <div className="lg:col-span-5 rounded-xl bg-cyber-surface border border-cyber-border p-5 sm:p-6 space-y-5 shadow-sec-card sticky top-28">
              <div className="flex items-center justify-between border-b border-cyber-border pb-3">
                <span className="text-xs font-mono font-bold text-sec-blue">
                  CALCULATED EXPOSURE
                </span>
                <span className="text-[10px] font-mono text-cyber-dim">
                  REAL-TIME BENCHMARK
                </span>
              </div>

              {/* Exposure Index Score Bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono text-cyber-muted">Vulnerability Index:</span>
                  <span
                    className={`font-mono font-extrabold text-xs ${
                      riskIndexScore > 70
                        ? 'text-sec-red'
                        : riskIndexScore > 40
                        ? 'text-sec-amber'
                        : 'text-sec-green'
                    }`}
                  >
                    {riskIndexScore}/100 ({riskIndexScore > 70 ? 'CRITICAL RISK' : riskIndexScore > 40 ? 'ELEVATED RISK' : 'LOW RISK'})
                  </span>
                </div>
                <div className="h-2 w-full bg-cyber-card rounded-full overflow-hidden border border-cyber-border">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      riskIndexScore > 70
                        ? 'bg-sec-red'
                        : riskIndexScore > 40
                        ? 'bg-sec-amber'
                        : 'bg-sec-green'
                    }`}
                    style={{ width: `${riskIndexScore}%` }}
                  />
                </div>
              </div>

              {/* Estimated Financial Exposure */}
              <div className="p-3.5 rounded-lg bg-cyber-card border border-cyber-border">
                <span className="text-[11px] font-mono text-cyber-dim block mb-1">
                  Estimated Breach Financial Impact:
                </span>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyber-light">
                  ${estimatedCost.toLocaleString()}
                </div>
                <span className="text-[10px] font-mono text-cyber-dim mt-1 block">
                  Forensic investigation, identity restoration, and lost productivity
                </span>
              </div>

              {/* Estimated Downtime */}
              <div className="p-3.5 rounded-lg bg-cyber-card border border-cyber-border">
                <span className="text-[11px] font-mono text-cyber-dim block mb-1">
                  Estimated Recovery Downtime:
                </span>
                <div className="text-xl sm:text-2xl font-display font-extrabold text-sec-blue">
                  ~{totalDowntime} Days
                </div>
                <span className="text-[10px] font-mono text-cyber-dim mt-1 block">
                  Time required to sanitize devices, rotate credentials, and verify integrity
                </span>
              </div>

              {/* Immediate Recommended Defensive Priority */}
              <div className="p-3.5 rounded-lg bg-sec-blue/10 border border-sec-blue/20 text-xs text-cyber-muted space-y-1.5 font-sans">
                <div className="flex items-center gap-1.5 font-bold text-sec-blue font-mono">
                  <ShieldCheck className="w-4 h-4 text-sec-blue" />
                  Top Mitigation Priority:
                </div>
                <p className="text-[11px] leading-relaxed text-cyber-muted">
                  {selectedRiskFactorIds.includes('no-mfa')
                    ? 'Deploy hardware FIDO2 or TOTP authenticator app Multi-Factor Authentication immediately. This single step eliminates 99.2% of credential spray risk.'
                    : selectedRiskFactorIds.includes('no-backups')
                    ? 'Establish an immutable 3-2-1 air-gapped backup strategy to protect against total data loss from ransomware.'
                    : 'Maintain rapid software update cycles and use password managers to generate 20+ character unique credentials.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. METRIC DEEP-DIVE MODAL */}
        {selectedMetric && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
            <div
              className="relative w-full max-w-2xl rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  playSound('pop');
                  setSelectedMetric(null);
                }}
                className="absolute top-4 right-4 w-7 h-7 rounded-md bg-cyber-surface border border-cyber-border text-cyber-muted hover:text-cyber-light flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="border-b border-cyber-border pb-3 pr-8">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      selectedMetric.deepDive.severity === 'CRITICAL'
                        ? 'bg-sec-red/10 text-sec-red border border-sec-red/20'
                        : selectedMetric.deepDive.severity === 'HIGH'
                        ? 'bg-sec-amber/10 text-sec-amber border border-sec-amber/20'
                        : 'bg-sec-green/10 text-sec-green border border-sec-green/20'
                    }`}
                  >
                    {selectedMetric.deepDive.severity}
                  </span>
                  <span className="text-xs font-mono text-cyber-dim">
                    Source: {selectedMetric.deepDive.source} ({selectedMetric.deepDive.sourceYear})
                  </span>
                </div>

                <h3 className="text-xl font-display font-extrabold text-cyber-light mt-1.5">
                  {selectedMetric.label} ({selectedMetric.value})
                </h3>
                <p className="text-xs text-cyber-muted mt-0.5 font-sans">
                  {selectedMetric.subtitle}
                </p>
              </div>

              {/* Root Cause Forensic Analysis */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono font-bold text-sec-blue flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  ROOT CAUSE FORENSIC ANALYSIS
                </h4>
                <p className="text-xs text-cyber-muted leading-relaxed bg-cyber-surface p-3 rounded-lg border border-cyber-border font-sans">
                  {selectedMetric.deepDive.rootCause}
                </p>
              </div>

              {/* MITRE ATT&CK Mapping */}
              {selectedMetric.deepDive.mitreMapping && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5" />
                    MITRE ATT&CK MAPPING
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedMetric.deepDive.mitreMapping.map((mitre, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 font-mono text-xs font-bold"
                      >
                        {mitre}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Insight */}
              <div className="p-3 rounded-lg bg-sec-blue/10 border border-sec-blue/20 text-xs text-cyber-muted font-sans">
                <strong className="text-cyber-light font-mono">Key Takeaway: </strong>
                {selectedMetric.deepDive.keyInsight}
              </div>

              {/* Actionable Countermeasure Checklist */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-sec-green flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  RECOMMENDED DEFENSIVE COUNTERMEASURES
                </h4>
                <div className="space-y-1.5">
                  {selectedMetric.deepDive.countermeasures.map((action, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-cyber-surface border border-cyber-border flex items-start gap-2 text-xs text-cyber-muted font-sans"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sec-green shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Informational Disclaimer */}
        <div className="p-3.5 rounded-lg bg-cyber-surface border border-cyber-border flex items-start sm:items-center gap-2.5 text-xs text-cyber-dim max-w-4xl mx-auto font-sans">
          <Info className="w-4 h-4 text-sec-blue shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Educational & Telemetry Attribution:</strong> Metrics are curated from authoritative industry cybersecurity studies (IBM Cost of a Data Breach, Verizon DBIR, CISA, and AV-TEST Institute).
          </p>
        </div>
      </div>
    </section>
  );
};

