import React, { useState, useEffect } from 'react';
import { Shield, Check } from 'lucide-react';
import { playSound } from '../../utils/audio';

export const BootSequence: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Check if boot sequence has already run in this session
    const hasBooted = sessionStorage.getItem('cybershield_booted');
    if (hasBooted) {
      return;
    }

    setIsVisible(true);
    playSound('scan');

    const steps = [
      setTimeout(() => setBootStep(1), 250), // SECURITY CORE
      setTimeout(() => setBootStep(2), 450), // THREAT ENGINE
      setTimeout(() => setBootStep(3), 650), // ANALYZER
      setTimeout(() => setBootStep(4), 850), // DEFENSE SYSTEM
      setTimeout(() => setBootStep(5), 1050), // SYSTEM READY
      setTimeout(() => {
        setIsFadingOut(true);
      }, 1250),
      setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem('cybershield_booted', 'true');
      }, 1550),
    ];

    return () => {
      steps.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const handleDismiss = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('cybershield_booted', 'true');
    }, 200);
  };

  if (!isVisible) return null;

  return (
    <div
      onClick={handleDismiss}
      className={`fixed inset-0 z-[9999] bg-cyber-void/98 flex items-center justify-center cursor-pointer transition-opacity duration-300 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="max-w-sm w-full mx-4 p-6 rounded-2xl bg-slate-900/95 border border-white/[0.08] shadow-2xl glass-panel text-center font-mono space-y-4">
        <div className="flex items-center justify-center gap-2 text-blue-400">
          <Shield className="w-6 h-6 animate-pulse" />
          <span className="font-display font-extrabold text-lg tracking-wider text-white">
            Cyber<span className="text-blue-400">Shield</span>
          </span>
        </div>

        <div className="text-[11px] text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">
          DEFENSE INITIALIZING...
        </div>

        <div className="space-y-2 text-xs text-left">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">&gt; SECURITY CORE</span>
            {bootStep >= 1 ? (
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                ONLINE <Check className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="text-slate-600">...</span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">&gt; THREAT ENGINE</span>
            {bootStep >= 2 ? (
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                READY <Check className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="text-slate-600">...</span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">&gt; SCAN ENGINE</span>
            {bootStep >= 3 ? (
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                STANDBY <Check className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="text-slate-600">...</span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">&gt; DEFENSE SHIELD</span>
            {bootStep >= 4 ? (
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                ACTIVE <Check className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="text-slate-600">...</span>
            )}
          </div>
        </div>

        {bootStep >= 5 && (
          <div className="pt-2 text-xs font-bold text-blue-300 animate-fadeIn">
            SYSTEM READY &bull; CLICK TO ENTER
          </div>
        )}
      </div>
    </div>
  );
};
