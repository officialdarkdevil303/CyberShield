import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isAudioEnabled, toggleAudio, playSound } from '../../utils/audio';

export const AudioToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(isAudioEnabled());

  const handleToggle = () => {
    const nextState = toggleAudio();
    setEnabled(nextState);
    if (nextState) {
      playSound('pop');
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-mono transition-all border whitespace-nowrap shrink-0 ${
        enabled
          ? 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.3)] hover:border-cyan-400'
          : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-slate-200'
      }`}
      title={enabled ? 'Mute Cyber Audio FX' : 'Enable Cyber Audio FX'}
      aria-label="Toggle sound effects"
    >
      {enabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">SFX</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">MUTED</span>
        </>
      )}
    </button>
  );
};
