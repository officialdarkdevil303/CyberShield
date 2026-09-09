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
      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all border whitespace-nowrap shrink-0 cursor-pointer ${
        enabled
          ? 'bg-[#161616] hover:bg-[#20201E] border-[#FF5500]/40 text-[#FF5500]'
          : 'bg-[#161616] hover:bg-[#20201E] border-[#262624] text-[#9A9A95]'
      }`}
      title={enabled ? 'Mute Cyber Audio FX' : 'Enable Cyber Audio FX'}
      aria-label="Toggle sound effects"
    >
      {enabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#FF5500] shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap text-[11px] font-bold">SFX ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-[#9A9A95] shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap text-[11px]">MUTED</span>
        </>
      )}
    </button>
  );
};
