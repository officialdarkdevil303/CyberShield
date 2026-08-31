import React, { useState } from 'react';
import { MailWarning, Bug, Lock, Database, ServerCrash, Radio, Key, Users, ShieldAlert, Eye, Cpu, Code2, ArrowRight, ShieldCheck, Target, Filter } from 'lucide-react';
import { attacksData, AttackDetail } from '../../data/attacksData';
import { AttackModal } from './AttackModal';
import { SectionHeader } from '../common/SectionHeader';
import { TiltCard } from '../common/TiltCard';
import { playSound } from '../../utils/audio';

interface AttackCardsProps {
  selectedAttackId?: string | null;
  onClearSelectedAttack?: () => void;
}

export const AttackCards: React.FC<AttackCardsProps> = ({ selectedAttackId, onClearSelectedAttack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [modalAttack, setModalAttack] = useState<AttackDetail | null>(null);

  // Synchronize external modal selection if provided (e.g. from search modal)
  React.useEffect(() => {
    if (selectedAttackId) {
      const match = attacksData.find((a) => a.id === selectedAttackId);
      if (match) {
        setModalAttack(match);
      }
    }
  }, [selectedAttackId]);

  const categories = ['All', 'Social', 'Malware', 'Web', 'Network', 'Identity'];

  const filteredAttacks = activeCategory === 'All'
    ? attacksData
    : attacksData.filter((a) => a.category === activeCategory);

  const getAttackIcon = (iconName: string) => {
    switch (iconName) {
      case 'MailWarning': return <MailWarning className="w-6 h-6 text-rose-400" />;
      case 'Bug': return <Bug className="w-6 h-6 text-rose-400" />;
      case 'Lock': return <Lock className="w-6 h-6 text-rose-400" />;
      case 'Database': return <Database className="w-6 h-6 text-amber-400" />;
      case 'ServerCrash': return <ServerCrash className="w-6 h-6 text-amber-400" />;
      case 'Radio': return <Radio className="w-6 h-6 text-amber-400" />;
      case 'Key': return <Key className="w-6 h-6 text-amber-400" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-rose-400" />;
      case 'Eye': return <Eye className="w-6 h-6 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-cyan-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-amber-400" />;
      default: return <ShieldAlert className="w-6 h-6 text-cyan-400" />;
    }
  };

  const handleOpenModal = (attack: AttackDetail) => {
    playSound('pop');
    setModalAttack(attack);
  };

  const handleCloseModal = () => {
    setModalAttack(null);
    if (onClearSelectedAttack) {
      onClearSelectedAttack();
    }
  };

  return (
    <section id="attacks" className="relative py-24 bg-cyber-void cyber-grid-bg preserve-3d">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Threat Matrix"
          title="TYPES OF CYBER ATTACKS"
          subtitle="Explore the most critical attack vectors targeting systems and human behavior worldwide. Click any card to inspect technical mechanics, indicators, and defensive countermeasures."
          glowColor="rose"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  playSound('click');
                  setActiveCategory(cat);
                }}
                onMouseEnter={() => playSound('hover')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-neon-cyan scale-105'
                    : 'bg-cyber-navy/80 text-slate-300 border border-slate-700/80 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'ALL THREATS (12)' : `${cat.toUpperCase()}`}
              </button>
            );
          })}
        </div>

        {/* 12 Attack Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAttacks.map((attack) => (
            <TiltCard
              key={attack.id}
              maxTilt={4}
              glowColor={attack.riskLevel === 'CRITICAL' ? 'rose' : attack.riskLevel === 'HIGH' ? 'amber' : 'cyan'}
              className="h-full rounded-2xl"
            >
              <div
                className="h-full rounded-2xl bg-cyber-navy/60 border border-slate-700/60 p-6 glass-panel flex flex-col justify-between group holo-card-shine"
              >
                {/* Card Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center shadow-inner group-hover:border-cyan-400 transition-colors">
                      {getAttackIcon(attack.icon)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {attack.category}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          attack.riskLevel === 'CRITICAL'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : attack.riskLevel === 'HIGH'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        }`}
                      >
                        {attack.riskLevel}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {attack.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-sans line-clamp-3">
                    {attack.shortDesc}
                  </p>

                  {/* Common Target Badge */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Target className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="font-mono text-[11px] text-slate-300 truncate">
                        Target: {attack.commonTargets[0]}
                      </span>
                    </div>

                    <div className="flex items-start gap-1.5 text-xs text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] text-slate-300 line-clamp-2">
                        {attack.preventionTip}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-5 pt-3 border-t border-slate-800/80">
                  <button
                    onClick={() => handleOpenModal(attack)}
                    onMouseEnter={() => playSound('hover')}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900/80 hover:bg-cyan-950/60 border border-slate-700 hover:border-cyan-500/60 text-cyan-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                  >
                    <span>LEARN MORE & DEFENSE</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Attack Detail Modal */}
        <AttackModal attack={modalAttack} onClose={handleCloseModal} />
      </div>
    </section>
  );
};

