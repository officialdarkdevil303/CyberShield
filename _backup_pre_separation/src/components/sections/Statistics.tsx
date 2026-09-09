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
      className="relative py-24 bg-cyber-void border-y border-cyan-500/20 cyber-grid-bg"
    >
      {/* Background Volumetric Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Real-World Threat Intelligence"
          title="CYBER THREAT TELEMETRY & METRICS"
          subtitle="Real-world statistics aggregated from authoritative cybersecurity studies (IBM Cost of Breach, Verizon DBIR, CISA, and SonicWall). Explore verified metrics, industry financial benchmarks, attack vector distributions, and calculate your exposure."
          glowColor="cyan"
        />

        {/* 1. LIVE SESSION THREAT CLOCK & TELEMETRY STREAM */}
        <div className="mb-10 rounded-2xl bg-cyber-navy/80 border border-cyan-500/30 p-4 sm:p-6 glass-panel shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Live Session Counter */}
            <div className="md:col-span-6 flex flex-wrap items-center gap-4 sm:gap-6 border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
                </span>
                <span className="text-xs font-mono font-bold text-slate-300 tracking-wider">
                  SESSION THREAT CLOCK
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-400">
                  {liveAttacksLaunched}
                </span>
                <span className="text-[11px] font-mono text-slate-400 leading-tight">
                  Attacks launched globally<br />since you opened page
                </span>
              </div>

              <div className="flex items-baseline gap-2 pl-2 sm:pl-4 border-l border-slate-800">
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-purple-400">
                  +{liveMalwareDetected}
                </span>
                <span className="text-[11px] font-mono text-slate-400 leading-tight">
                  New malware payloads<br />compiled worldwide
                </span>
              </div>
            </div>

            {/* Simulated Live Global Telemetry Marquee */}
            <div className="md:col-span-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 shrink-0">
                <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="hidden sm:inline">LIVE TELEMETRY:</span>
              </div>

              <div className="flex-1 overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-200 animate-fadeIn truncate">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                      simulatedTelemetryEvents[activeTelemetryIndex].severity === 'CRIT'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : simulatedTelemetryEvents[activeTelemetryIndex].severity === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    }`}
                  >
                    {simulatedTelemetryEvents[activeTelemetryIndex].severity}
                  </span>
                  <span className="font-semibold text-white truncate">
                    {simulatedTelemetryEvents[activeTelemetryIndex].eventType}
                  </span>
                  <span className="text-slate-400 text-[11px] hidden sm:inline truncate">
                    &bull; Target: {simulatedTelemetryEvents[activeTelemetryIndex].targetSector}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-mono text-slate-500 shrink-0">
                {simulatedTelemetryEvents[activeTelemetryIndex].timestamp}
              </span>
            </div>
          </div>
        </div>

        {/* 2. CATEGORY SELECTOR TABS */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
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
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-neon-cyan scale-105'
                    : 'bg-cyber-navy/80 text-slate-300 border-slate-700 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                {cat.id === 'global' && <Globe className="w-4 h-4" />}
                {cat.id === 'industry' && <DollarSign className="w-4 h-4" />}
                {cat.id === 'vectors' && <Crosshair className="w-4 h-4" />}
                {cat.id === 'ransomware' && <ShieldAlert className="w-4 h-4" />}
                {cat.id === 'defense' && <ShieldCheck className="w-4 h-4" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. TAB CONTENT VIEWS */}

        {/* TAB 1: GLOBAL THREAT VELOCITY */}
        {activeTab === 'global' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {globalStatMetrics.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-2xl bg-cyber-navy/70 border border-slate-700/80 p-6 glass-panel glass-panel-hover flex flex-col justify-between group transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)]"
                  >
                    {/* Top Accent Gradient Line */}
                    <div
                      className={`absolute top-0 left-6 right-6 h-0.5 rounded-full ${
                        item.color === 'rose'
                          ? 'bg-rose-400'
                          : item.color === 'purple'
                          ? 'bg-purple-400'
                          : item.color === 'amber'
                          ? 'bg-amber-400'
                          : item.color === 'blue'
                          ? 'bg-blue-400'
                          : item.color === 'emerald'
                          ? 'bg-emerald-400'
                          : 'bg-cyan-400'
                      } opacity-40 group-hover:opacity-100 transition-opacity`}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            item.color === 'rose'
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                              : item.color === 'purple'
                              ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                              : item.color === 'amber'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                              : item.color === 'blue'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                              : item.color === 'emerald'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>

                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-slate-300">
                          {item.trendDirection === 'up' && <TrendingUp className="w-3 h-3 text-rose-400" />}
                          {item.trendDirection === 'down' && <TrendingDown className="w-3 h-3 text-emerald-400" />}
                          {item.trendDirection === 'neutral' && <Activity className="w-3 h-3 text-cyan-400" />}
                          <span>{item.trend}</span>
                        </div>
                      </div>

                      <div className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                        {item.value}
                      </div>

                      <div className="text-sm font-semibold text-slate-200 mt-1.5 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-500">
                        {item.deepDive.source}
                      </span>

                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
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
          <div className="space-y-8 animate-fadeIn">
            <div className="rounded-2xl bg-cyber-navy/90 border border-amber-500/30 p-6 sm:p-8 glass-panel shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-5 mb-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-amber-400" />
                    Global Average Breach Cost by Industry Sector
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Benchmark financials including forensic discovery, regulatory fines, customer compensation, and downtime losses (Source: IBM Cost of a Data Breach Report 2024).
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold shrink-0 self-start sm:self-auto">
                  GLOBAL AVG: $4.88M
                </div>
              </div>

              {/* Comparative Horizontal Bar Charts */}
              <div className="space-y-5">
                {industryCostsData.map((item, idx) => {
                  const percentageWidth = Math.min(100, (item.avgCostMillion / 11.5) * 100);
                  return (
                    <div key={idx} className="space-y-1.5 group">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              item.riskRating === 'CRITICAL'
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                : item.riskRating === 'HIGH'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            }`}
                          >
                            {item.riskRating}
                          </span>
                          <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {item.sector}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-slate-400 text-[11px] hidden md:inline truncate max-w-sm">
                            {item.primaryThreat}
                          </span>
                          <span className="text-sm font-bold text-white font-display">
                            {item.costDisplay}
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar Container */}
                      <div className="h-3 w-full bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                          style={{
                            width: `${percentageWidth}%`,
                            backgroundColor: item.color,
                            boxShadow: `0 0 10px ${item.color}66`
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Callout insight */}
              <div className="mt-8 p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
                <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Why Healthcare tops the chart ($10.93M):</strong> Protected Health Information (PHI) is non-perishable (unlike credit cards, which can be canceled). Attackers extort hospitals with operational downtime that threatens patient lives, leading to higher compliance fines and ransom pressure.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ATTACK VECTORS & INFILTRATION */}
        {activeTab === 'vectors' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Vector Distribution Breakdown */}
              <div className="lg:col-span-7 rounded-2xl bg-cyber-navy/90 border border-purple-500/30 p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <Crosshair className="w-5 h-5 text-purple-400" />
                    Primary Initial Attack Vectors & Infiltration Methods
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    How threat actors successfully breached enterprise and personal perimeters.
                  </p>
                </div>

                <div className="space-y-4">
                  {attackVectorsData.map((vec, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 transition-all space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm text-white">
                          {vec.name}
                        </span>
                        <span className="font-mono font-extrabold text-base text-purple-400">
                          {vec.percentage}%
                        </span>
                      </div>

                      {/* Percentage gauge */}
                      <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${vec.percentage * 2.5}%`,
                            backgroundColor: vec.color
                          }}
                        />
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {vec.description}
                      </p>

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
                        <span>Avg Cost: <strong className="text-slate-200">{vec.avgBreachCost}</strong></span>
                        <span>Dwell Time: <strong className="text-slate-200">{vec.meanTimeToIdentifyDays} days</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Key Takeaway Cards */}
              <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                <div className="rounded-2xl bg-cyber-navy/90 border border-cyan-500/30 p-6 glass-panel space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                    <ShieldAlert className="w-4 h-4" />
                    CRITICAL VECTOR INSIGHT
                  </div>
                  <h4 className="text-lg font-display font-bold text-white">
                    Compromised Credentials Cause Longest Dwell Time (328 Days)
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    When attackers log in using legitimate stolen passwords, security software sees normal user activity. Without behavioral anomaly detection and phishing-resistant MFA, attackers roam undetected for nearly an entire calendar year.
                  </p>
                </div>

                <div className="rounded-2xl bg-cyber-navy/90 border border-emerald-500/30 p-6 glass-panel space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    THE FIRST LINE OF DEFENSE
                  </div>
                  <h4 className="text-lg font-display font-bold text-white">
                    Top 2 Vectors Account for 65% of All Intrusions
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Enforcing FIDO2 Multi-Factor Authentication and deploying automated anti-phishing filters instantly neutralizes the two biggest initial access methods used by ransomware groups worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RANSOMWARE & EXTORTION */}
        {activeTab === 'ransomware' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ransomwareStatsData.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-2xl bg-cyber-navy/70 border border-rose-500/30 p-6 glass-panel glass-panel-hover flex flex-col justify-between group transition-all duration-300 hover:border-rose-400/60 hover:shadow-[0_0_25px_rgba(239,68,68,0.2)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">
                          EXTORTION
                        </span>
                      </div>

                      <div className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight group-hover:text-rose-300 transition-colors">
                        {item.value}
                      </div>

                      <div className="text-sm font-semibold text-slate-200 mt-1.5 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-500">
                        {item.deepDive.source}
                      </span>
                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-400 hover:text-rose-300 transition-colors"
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
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {defenseRoiData.map((item) => {
                const Icon = getMetricIcon(item.id);
                return (
                  <div
                    key={item.id}
                    className="relative rounded-2xl bg-cyber-navy/70 border border-emerald-500/30 p-6 glass-panel glass-panel-hover flex flex-col justify-between group transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          PROVEN ROI
                        </span>
                      </div>

                      <div className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                        {item.value}
                      </div>

                      <div className="text-sm font-semibold text-slate-200 mt-1.5 font-display">
                        {item.label}
                      </div>

                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-500">
                        {item.deepDive.source}
                      </span>
                      <button
                        onClick={() => {
                          playSound('click');
                          setSelectedMetric(item);
                        }}
                        onMouseEnter={() => playSound('hover')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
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
        <div className="mt-16 rounded-3xl bg-cyber-navy/90 border border-cyan-500/40 p-6 sm:p-10 glass-panel shadow-2xl">
          <div className="border-b border-cyan-500/20 pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold mb-2">
                <Calculator className="w-3.5 h-3.5" />
                INTERACTIVE ESTIMATOR
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                Personal & Organizational Breach Risk Calculator
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                Select your entity profile and current security vulnerabilities to calculate estimated incident financial exposure and containment downtime based on industry averages.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Configuration Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Entity Profile Selector */}
              <div>
                <label className="block text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider mb-3">
                  Step 1: Select Entity Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {entityProfiles.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => {
                        playSound('click');
                        setSelectedProfileId(profile.id);
                      }}
                      onMouseEnter={() => playSound('hover')}
                      className={`p-3.5 rounded-xl text-left border transition-all ${
                        selectedProfileId === profile.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-neon-cyan/20'
                          : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-bold font-display text-white">
                        {profile.name}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {profile.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Active Risk Factors Checkboxes */}
              <div>
                <label className="block text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider mb-3">
                  Step 2: Select Unaddressed Risk Factors & Bad Habits
                </label>
                <div className="space-y-2.5">
                  {riskFactors.map((factor) => {
                    const isChecked = selectedRiskFactorIds.includes(factor.id);
                    return (
                      <div
                        key={factor.id}
                        onClick={() => toggleRiskFactor(factor.id)}
                        onMouseEnter={() => playSound('hover')}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          isChecked
                            ? 'bg-rose-950/30 border-rose-500/50 text-white'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                            isChecked
                              ? 'bg-rose-500 border-rose-400 text-slate-950'
                              : 'bg-slate-950 border-slate-700'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-200">
                            {factor.name}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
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
            <div className="lg:col-span-5 rounded-2xl bg-slate-950/90 border border-cyan-500/30 p-6 sm:p-8 space-y-6 shadow-2xl sticky top-28">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono font-bold text-cyan-400">
                  CALCULATED EXPOSURE
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  REAL-TIME BENCHMARK
                </span>
              </div>

              {/* Exposure Index Score Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-slate-300">Vulnerability Index:</span>
                  <span
                    className={`font-mono font-extrabold text-sm ${
                      riskIndexScore > 70
                        ? 'text-rose-400'
                        : riskIndexScore > 40
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {riskIndexScore}/100 ({riskIndexScore > 70 ? 'CRITICAL RISK' : riskIndexScore > 40 ? 'ELEVATED RISK' : 'LOW RISK'})
                  </span>
                </div>
                <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      riskIndexScore > 70
                        ? 'bg-rose-500 shadow-[0_0_10px_#ef4444]'
                        : riskIndexScore > 40
                        ? 'bg-amber-500 shadow-[0_0_10px_#f59e0b]'
                        : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                    }`}
                    style={{ width: `${riskIndexScore}%` }}
                  />
                </div>
              </div>

              {/* Estimated Financial Exposure */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">
                  Estimated Breach Financial Impact:
                </span>
                <div className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  ${estimatedCost.toLocaleString()}
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                  Forensic investigation, identity restoration, and lost productivity
                </span>
              </div>

              {/* Estimated Downtime */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block mb-1">
                  Estimated Recovery Downtime:
                </span>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-400">
                  ~{totalDowntime} Days
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                  Time required to sanitize devices, rotate credentials, and verify integrity
                </span>
              </div>

              {/* Immediate Recommended Defensive Priority */}
              <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-slate-300 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-cyan-300 font-mono">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  Top Mitigation Priority:
                </div>
                <p className="text-[11px] leading-relaxed text-slate-300">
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div
              className="relative w-full max-w-2xl rounded-2xl bg-cyber-navy border border-cyan-500/50 p-6 sm:p-8 shadow-2xl glass-panel space-y-6 max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  playSound('pop');
                  setSelectedMetric(null);
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="border-b border-slate-800 pb-4 pr-10">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      selectedMetric.deepDive.severity === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : selectedMetric.deepDive.severity === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {selectedMetric.deepDive.severity}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Source: {selectedMetric.deepDive.source} ({selectedMetric.deepDive.sourceYear})
                  </span>
                </div>

                <h3 className="text-2xl font-display font-extrabold text-white mt-2">
                  {selectedMetric.label} ({selectedMetric.value})
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  {selectedMetric.subtitle}
                </p>
              </div>

              {/* Root Cause Forensic Analysis */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  ROOT CAUSE FORENSIC ANALYSIS
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                  {selectedMetric.deepDive.rootCause}
                </p>
              </div>

              {/* MITRE ATT&CK Mapping */}
              {selectedMetric.deepDive.mitreMapping && (
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5" />
                    MITRE ATT&CK MAPPING
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMetric.deepDive.mitreMapping.map((mitre, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-purple-950/40 border border-purple-500/40 text-purple-300 font-mono text-xs font-bold"
                      >
                        {mitre}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Insight */}
              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs sm:text-sm text-cyan-200">
                <strong>Key Takeaway: </strong>
                {selectedMetric.deepDive.keyInsight}
              </div>

              {/* Actionable Countermeasure Checklist */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  RECOMMENDED DEFENSIVE COUNTERMEASURES
                </h4>
                <div className="space-y-2">
                  {selectedMetric.deepDive.countermeasures.map((action, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Informational Disclaimer */}
        <div className="mt-12 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start sm:items-center gap-3 text-xs text-slate-400 max-w-4xl mx-auto">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-0" />
          <p>
            <strong>Educational & Telemetry Attribution:</strong> Metrics are curated from authoritative industry cybersecurity studies, including the IBM Security Cost of a Data Breach Report 2024, Verizon Data Breach Investigations Report (DBIR), CISA National Threat Assessments, Sophos State of Ransomware, and AV-TEST Institute malware telemetry.
          </p>
        </div>
      </div>
    </section>
  );
};
