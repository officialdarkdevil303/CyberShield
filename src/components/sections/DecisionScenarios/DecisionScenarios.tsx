import React, { useState } from 'react';
import { 
  AlertTriangle, CheckCircle2, XCircle, ShieldAlert, Key, FileCode, 
  Smartphone, PhoneCall, Usb, ArrowRight, RefreshCw, Lightbulb 
} from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { DECISION_SCENARIOS_DATA, DecisionScenario, DecisionChoice } from '../../../data/decisionScenariosData';
import { playSound } from '../../../utils/audio';

export const DecisionScenarios: React.FC = () => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);

  const scenario: DecisionScenario = DECISION_SCENARIOS_DATA[activeScenarioIdx] || DECISION_SCENARIOS_DATA[0];
  const chosenOption: DecisionChoice | undefined = scenario.choices.find(c => c.id === selectedChoiceId);

  const handleSelectChoice = (choice: DecisionChoice) => {
    setSelectedChoiceId(choice.id);
    if (choice.isBestResponse) {
      playSound('success');
    } else {
      playSound('alert');
    }
  };

  const handleNextScenario = () => {
    playSound('pop');
    setSelectedChoiceId(null);
    setActiveScenarioIdx((prev) => (prev + 1) % DECISION_SCENARIOS_DATA.length);
  };

  const getScenarioIcon = (name: string) => {
    switch (name) {
      case 'Key':
        return Key;
      case 'FileCode':
        return FileCode;
      case 'Smartphone':
        return Smartphone;
      case 'PhoneCall':
        return PhoneCall;
      case 'Usb':
        return Usb;
      case 'ShieldAlert':
      default:
        return ShieldAlert;
    }
  };

  const ScenarioIcon = getScenarioIcon(scenario.contextIcon);

  return (
    <section id="decisions" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-rose-500/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="CRISIS RESPONSE DRILLS"
          title="YOU'RE UNDER ATTACK. WHAT DO YOU DO?"
          subtitle="Test your immediate reaction to active cybersecurity emergencies. Make critical decisions and discover the most effective defensive response."
          glowColor="rose"
        />

        {/* Scenario Progress & Switcher Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-slate-950/80 border border-slate-800">
          {DECISION_SCENARIOS_DATA.map((sc, idx) => {
            const isSelected = activeScenarioIdx === idx;
            return (
              <button
                key={sc.id}
                onClick={() => {
                  playSound('click');
                  setActiveScenarioIdx(idx);
                  setSelectedChoiceId(null);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                  isSelected
                    ? 'bg-rose-500 text-white border-rose-400 shadow-neon-rose scale-105'
                    : 'bg-cyber-navy/80 text-slate-400 border-slate-800 hover:border-rose-500/40 hover:text-white'
                }`}
              >
                <span>Drill 0{idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Active Scenario Card */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-rose-500/40 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 animate-fadeIn">
          {/* Scenario Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
                <ScenarioIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">
                  {scenario.category} CRISIS
                </span>
                <h4 className="text-xl font-display font-extrabold text-white">
                  {scenario.title}
                </h4>
              </div>
            </div>

            <span className="text-xs font-mono text-slate-400">
              Drill {activeScenarioIdx + 1} of {DECISION_SCENARIOS_DATA.length}
            </span>
          </div>

          {/* Emergency Situation Narrative */}
          <div className="p-5 sm:p-6 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 font-sans">
            <span className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
              Emergency Situation:
            </span>
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              "{scenario.situation}"
            </p>
          </div>

          {/* Choice Selection Options */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider block">
              Choose your immediate reaction:
            </span>

            <div className="grid grid-cols-1 gap-3">
              {scenario.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;

                return (
                  <button
                    key={choice.id}
                    onClick={() => handleSelectChoice(choice)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? choice.isBestResponse
                          ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-neon-emerald'
                          : 'bg-rose-950/40 border-rose-500 text-white shadow-neon-rose'
                        : 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-rose-500/40'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? choice.isBestResponse
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {choice.label}
                    </span>
                    <span className="text-xs sm:text-sm font-sans flex-1">
                      {choice.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback & Expert Analysis Panel */}
          {chosenOption && (
            <div
              className={`p-5 rounded-2xl border space-y-3 animate-fadeIn ${
                chosenOption.isBestResponse
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {chosenOption.isBestResponse ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-400" />
                  )}
                  <span className="text-xs font-mono font-extrabold tracking-wider">
                    {chosenOption.verdict}
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 border border-current">
                  {chosenOption.isBestResponse ? 'OPTIMAL PROTOCOL' : 'HIGH RISK ADVISORY'}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-sans leading-relaxed text-slate-200">
                {chosenOption.explanation}
              </p>

              <div className="p-3 rounded-lg bg-black/40 border border-white/10 text-xs font-sans text-slate-300">
                <strong className="text-cyan-300 font-mono">Immediate Risk: </strong>
                {chosenOption.immediateRisk}
              </div>

              <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-xs font-sans text-cyan-200 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{scenario.expertRule}</span>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextScenario}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold font-mono text-xs shadow-neon-cyan flex items-center gap-2 transition-all"
                >
                  <span>Next Crisis Drill &rarr;</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
