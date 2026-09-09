import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle2, AlertTriangle, Play, RefreshCw, Sparkles, Target, ShieldCheck, Mail } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { SECURITY_TEST_SCENARIOS, SecurityTestScenario, Hotspot } from '../../../data/securityTestData';
import { playSound } from '../../../utils/audio';

export const SecurityTest30s: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [foundHotspots, setFoundHotspots] = useState<Record<string, boolean>>({});
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  const scenario: SecurityTestScenario = SECURITY_TEST_SCENARIOS[scenarioIdx];
  const foundCount = Object.keys(foundHotspots).length;
  const totalHotspots = scenario.hotspots.length;

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0 && foundCount < totalHotspots) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 || foundCount === totalHotspots) {
      setIsActive(false);
      setIsGameOver(true);
      if (foundCount === totalHotspots) {
        playSound('success');
      } else {
        playSound('alert');
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, foundCount, totalHotspots]);

  const handleStart = () => {
    playSound('click');
    setTimeLeft(30);
    setFoundHotspots({});
    setIsGameOver(false);
    setIsActive(true);
  };

  const handleHotspotClick = (hotspot: Hotspot) => {
    if (!isActive || foundHotspots[hotspot.id]) return;
    playSound('pop');
    setFoundHotspots(prev => ({ ...prev, [hotspot.id]: true }));
  };

  return (
    <section id="security-test-30s" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-blue-500/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="TIME ATTACK CHALLENGE"
          title="CAN YOU SPOT THE THREAT IN 30 SECONDS?"
          subtitle="30 seconds on the clock. Review the incoming phishing message and click the 3 suspicious red flags before time runs out."
          glowColor="cyan"
        />

        {/* Challenge Control Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 font-mono">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Timer className={`w-5 h-5 ${timeLeft <= 10 && isActive ? 'text-rose-400 animate-ping' : 'text-blue-400'}`} />
              <span className="text-xs text-slate-400">TIME REMAINING:</span>
              <span className={`text-xl font-bold font-display ${timeLeft <= 10 && isActive ? 'text-rose-400' : 'text-white'}`}>
                {timeLeft}s
              </span>
            </div>

            <div className="text-xs text-slate-400">
              TARGETS FOUND: <strong className="text-emerald-400 text-sm font-display">{foundCount}</strong> / {totalHotspots}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isActive && !isGameOver ? (
              <button
                onClick={handleStart}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-slate-950 font-display font-extrabold text-xs shadow-neon-blue flex items-center gap-2 transition-all"
              >
                <Play className="w-4 h-4 text-slate-950" />
                <span>START 30-SECOND TIMER</span>
              </button>
            ) : (
              <button
                onClick={handleStart}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restart Challenge</span>
              </button>
            )}
          </div>
        </div>

        {/* Simulated Email Inspection Canvas */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-blue-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 relative overflow-hidden">
          {/* Email Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/40">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-blue-400 uppercase font-bold">
                  INCOMING TRANSMISSION
                </span>
                <h4 className="text-base font-display font-bold text-white">
                  {scenario.title}
                </h4>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-500">{scenario.timestamp}</span>
          </div>

          {/* Interactive Email Body with Hotspots */}
          <div className="p-5 sm:p-6 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4 font-sans text-xs sm:text-sm">
            {/* Sender Area Hotspot */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="space-y-0.5">
                <div className="text-slate-400 font-mono text-xs">
                  From: <strong className="text-slate-200">{scenario.senderName}</strong>
                </div>

                {/* Hotspot 1: Sender Email */}
                <button
                  onClick={() => handleHotspotClick(scenario.hotspots[0])}
                  className={`px-2 py-1 rounded font-mono text-xs text-left transition-all border ${
                    foundHotspots[scenario.hotspots[0].id]
                      ? 'bg-rose-500/30 border-rose-400 text-rose-200 shadow-neon-rose'
                      : isActive
                      ? 'bg-slate-900 border-slate-700 hover:border-blue-400 text-slate-300 cursor-pointer'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {scenario.senderEmail}
                  {foundHotspots[scenario.hotspots[0].id] && ' 🎯 [RED FLAG FOUND]'}
                </button>
              </div>
            </div>

            {/* Subject */}
            <div className="text-white font-bold font-display text-sm">
              Subject: {scenario.subject}
            </div>

            {/* Body Text & Deadline Hotspot */}
            <div className="text-slate-300 font-sans leading-relaxed space-y-2">
              <p>
                Your personal cloud account has exceeded its allocated 2GB quota.{' '}
                {/* Hotspot 2: Urgency Deadline */}
                <button
                  onClick={() => handleHotspotClick(scenario.hotspots[1])}
                  className={`inline px-2 py-0.5 rounded font-mono text-xs transition-all border ${
                    foundHotspots[scenario.hotspots[1].id]
                      ? 'bg-rose-500/30 border-rose-400 text-rose-200 shadow-neon-rose'
                      : isActive
                      ? 'bg-slate-900 border-slate-700 hover:border-blue-400 text-slate-200 cursor-pointer'
                      : 'text-slate-300'
                  }`}
                >
                  Unless you upgrade your storage tier or confirm your active user identity within 30 minutes, 14.8 GB of stored documents and family photos will be PERMANENTLY ERASED from server clusters.
                  {foundHotspots[scenario.hotspots[1].id] && ' 🎯 [RED FLAG FOUND]'}
                </button>
              </p>
            </div>

            {/* Hotspot 3: Suspicious Destination Link */}
            <div className="pt-2">
              <button
                onClick={() => handleHotspotClick(scenario.hotspots[2])}
                className={`p-3 rounded-lg font-mono text-xs transition-all border block w-full text-left truncate ${
                  foundHotspots[scenario.hotspots[2].id]
                    ? 'bg-rose-500/30 border-rose-400 text-rose-200 shadow-neon-rose'
                    : isActive
                    ? 'bg-cyber-slate/50 border-blue-500/30 hover:border-blue-400 text-blue-300 cursor-pointer'
                    : 'bg-slate-900 border-slate-800 text-blue-400'
                }`}
              >
                🔗 Action URL: {scenario.linkPreview}
                {foundHotspots[scenario.hotspots[2].id] && ' 🎯 [RED FLAG FOUND]'}
              </button>
            </div>
          </div>

          {/* End of Round Result Banner */}
          {isGameOver && (
            <div
              className={`p-6 rounded-2xl border space-y-3 animate-fadeIn ${
                foundCount === totalHotspots
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {foundCount === totalHotspots ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-rose-400" />
                  )}
                  <h4 className="text-xl font-display font-extrabold text-white">
                    {foundCount === totalHotspots
                      ? `${foundCount}/${totalHotspots} RED FLAGS FOUND! You're getting harder to fool.`
                      : `TIME EXPIRED — Found ${foundCount}/${totalHotspots} red flags.`}
                  </h4>
                </div>

                <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-black/40 border border-current">
                  {foundCount === totalHotspots ? 'SECURITY SCORE: 100%' : 'TRY AGAIN'}
                </span>
              </div>

              {/* Explanations of All Hotspots */}
              <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                <span className="font-mono text-blue-300 font-bold block">
                  Identified Red Flags Breakdown:
                </span>
                {scenario.hotspots.map((hs, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-slate-300">
                    <strong className="text-white font-mono">{hs.label}: </strong>
                    <span>{hs.explanation}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
