import React, { useState } from 'react';
import { X, Shield, Globe, Zap, Sliders, Flame, Radio, AlertOctagon } from 'lucide-react';
import { CyberDefenseScene, Defense3DMode } from './CyberDefenseScene';
import { playSound } from '../../utils/audio';

interface Cyber3DViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cyber3DViewerModal: React.FC<Cyber3DViewerModalProps> = ({ isOpen, onClose }) => {
  const [selectedMode, setSelectedMode] = useState<Defense3DMode>('shield');
  const [shieldPower, setShieldPower] = useState<number>(98);
  const [simulationLog, setSimulationLog] = useState<string[]>([
    '3D Defense Matrix initialized in WebGL space.',
    'Cryptographic barrier active at 4096-bit depth.',
    'Ready for threat vector simulation testing.',
  ]);

  if (!isOpen) return null;

  const runSimulation = (threatName: string, damage: number) => {
    playSound('shield');
    const newLog = `[${new Date().toLocaleTimeString()}] SIMULATED: ${threatName} intercepted & deflected (Power: ${shieldPower}%)`;
    setSimulationLog((prev) => [newLog, ...prev.slice(0, 4)]);
    setShieldPower((prev) => Math.max(70, Math.min(100, prev - damage + 5)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[90vh] max-h-[820px] rounded-xl bg-cyber-card border border-cyber-border shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyber-border bg-cyber-surface shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-sec-blue/10 text-sec-blue border border-sec-blue/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-cyber-light">
                  CyberShield 3D Defense Laboratory
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sec-green/10 text-sec-green border border-sec-green/20">
                  WEBGL LIVE
                </span>
              </div>
              <p className="text-xs font-mono text-cyber-dim">
                Interactive spatial threat vector inspection & deflection laboratory
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('pop');
              onClose();
            }}
            className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-cyber-dim hover:text-cyber-light transition-all cursor-pointer"
            aria-label="Close 3D Lab"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
          {/* Main 3D Viewport Column */}
          <div className="lg:col-span-8 relative bg-cyber-void flex items-center justify-center p-4 border-b lg:border-b-0 lg:border-r border-cyber-border">
            <CyberDefenseScene
              initialMode={selectedMode}
              className="w-full h-full min-h-[350px]"
            />
          </div>

          {/* Right Control & Simulation Panel */}
          <div className="lg:col-span-4 p-5 bg-cyber-card flex flex-col justify-between overflow-y-auto space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyber-light uppercase tracking-wider">
                <Sliders className="w-4 h-4 text-sec-blue" />
                <span>Tactical Defense Controls</span>
              </div>

              {/* Mode Selectors */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-cyber-dim">Select 3D Topology:</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      playSound('pop');
                      setSelectedMode('shield');
                    }}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-mono font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      selectedMode === 'shield'
                        ? 'bg-sec-blue text-white border-sec-blue shadow-xs'
                        : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:text-cyber-light'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    <span>Shield</span>
                  </button>

                  <button
                    onClick={() => {
                      playSound('pop');
                      setSelectedMode('globe');
                    }}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-mono font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      selectedMode === 'globe'
                        ? 'bg-sec-blue text-white border-sec-blue shadow-xs'
                        : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:text-cyber-light'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                    <span>Globe</span>
                  </button>

                  <button
                    onClick={() => {
                      playSound('pop');
                      setSelectedMode('core');
                    }}
                    className={`py-2 px-2.5 rounded-lg border text-xs font-mono font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      selectedMode === 'core'
                        ? 'bg-sec-blue text-white border-sec-blue shadow-xs'
                        : 'bg-cyber-surface border-cyber-border text-cyber-muted hover:text-cyber-light'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    <span>Core</span>
                  </button>
                </div>
              </div>

              {/* Stress Test Simulation Triggers */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-cyber-dim">Trigger Threat Ingress:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => runSimulation('DDoS Surge (100 Gbps)', 8)}
                    className="p-2.5 rounded-lg bg-cyber-surface hover:bg-cyber-surface/80 border border-cyber-border text-left text-xs font-mono text-cyber-muted hover:text-cyber-light transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>DDoS Ingress</span>
                    <Flame className="w-3.5 h-3.5 text-sec-red" />
                  </button>

                  <button
                    onClick={() => runSimulation('Credential Spray (10k/s)', 5)}
                    className="p-2.5 rounded-lg bg-cyber-surface hover:bg-cyber-surface/80 border border-cyber-border text-left text-xs font-mono text-cyber-muted hover:text-cyber-light transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span>Brute Spray</span>
                    <AlertOctagon className="w-3.5 h-3.5 text-sec-amber" />
                  </button>
                </div>
              </div>

              {/* Telemetry Log */}
              <div className="p-3 rounded-lg bg-cyber-surface border border-cyber-border space-y-1.5 font-mono text-[11px]">
                <div className="text-[10px] text-cyber-dim uppercase flex items-center justify-between pb-1 border-b border-cyber-border">
                  <span className="flex items-center gap-1 text-sec-blue">
                    <Radio className="w-3 h-3 animate-pulse" />
                    SIMULATION TELEMETRY
                  </span>
                  <span className="text-sec-green">INTEGRITY: {shieldPower}%</span>
                </div>
                <div className="space-y-1 text-cyber-light">
                  {simulationLog.map((log, idx) => (
                    <div key={idx} className="truncate">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-cyber-border text-right">
              <span className="text-[10px] font-mono text-cyber-dim">
                WebGL 2.0 &bull; Hardware Accelerated
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

