import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../common/FadeIn';
import { Magnet } from '../common/Magnet';
import { Transparent3DFace } from '../common/Transparent3DFace';
import { ArrowRight, Sparkles, RefreshCw, Eye } from 'lucide-react';

interface HeroSectionProps {
  onContactClick?: () => void;
  onExploreWorkClick?: () => void;
}

const CREATOR_FACES = [
  {
    id: 'handsome-creator',
    name: 'Anurag — Creator',
    src: '/anurgo_3d_creator.jpg',
    isCutout: false,
  },
  {
    id: 'studio-avatar',
    name: 'Anurag — Studio',
    src: '/anurgo_3d_avatar.jpg',
    isCutout: false,
  },
  {
    id: 'stylized-art',
    name: 'Stylized 3D',
    src: 'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png',
    isCutout: true,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onExploreWorkClick,
}) => {
  const [selectedFaceIndex, setSelectedFaceIndex] = useState<number>(0);
  const currentFace = CREATOR_FACES[selectedFaceIndex];

  const handleCycleFace = () => {
    setSelectedFaceIndex((prev) => (prev + 1) % CREATOR_FACES.length);
  };

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] pt-24 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 md:px-10 select-none"
    >
      {/* Subtle Background Glow behind the Character */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] md:w-[650px] h-[350px] sm:h-[500px] md:h-[650px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* 1. Background Typography: "HI, I'M ANURGO" (Subtler & Darker so it does not compete with character) */}
      <div className="w-full flex items-center justify-center z-0 overflow-hidden mt-2 sm:mt-4 md:mt-6 px-2 pointer-events-none">
        <FadeIn delay={0.1} y={30} className="w-full flex justify-center">
          <h2
            className="font-black uppercase tracking-tight leading-none whitespace-nowrap text-center w-full select-none"
            style={{
              fontSize: 'clamp(3.5rem, 13.5vw, 210px)',
              background: 'linear-gradient(180deg, #2D3748 0%, #151B26 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              opacity: 0.55,
            }}
          >
            Hi, i&apos;m anurgo
          </h2>
        </FadeIn>
      </div>

      {/* 2. Center 3D Character (Floating Animation + Mouse Parallax + Soft Ambient Glow) */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[290px] sm:w-[380px] md:w-[460px] lg:w-[530px] top-[38%] sm:top-[42%] md:top-[44%] -translate-y-1/2 pointer-events-auto">
        <FadeIn delay={0.3} y={20}>
          <Magnet
            padding={160}
            strength={2.5}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.8s ease-in-out"
            className="flex flex-col items-center justify-center cursor-pointer group"
          >
            {/* Smooth Floating Y Bobbing Animation */}
            <motion.div
              animate={{
                y: [-6, 6, -6],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-full flex items-center justify-center"
            >
              <Transparent3DFace
                src={currentFace.src}
                alt="Anurag — Founder of ANURGO"
                isCutout={currentFace.isCutout}
                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)] drop-shadow-[0_0_40px_rgba(255,84,0,0.18)]"
              />
            </motion.div>

            {/* Micro Quick Face Switcher Pill on Hover */}
            <button
              onClick={handleCycleFace}
              className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#141414]/90 hover:bg-[#1E1E1E] border border-[#D7E2EA]/20 hover:border-orange-500/50 text-[10px] sm:text-xs font-mono text-[#D7E2EA] transition-all opacity-0 group-hover:opacity-100 shadow-xl cursor-pointer"
              title="Click to switch 3D character avatar"
            >
              <RefreshCw className="w-3 h-3 text-orange-400 animate-spin-slow" />
              <span>Switch Avatar ({selectedFaceIndex + 1}/{CREATOR_FACES.length})</span>
            </button>
          </Magnet>
        </FadeIn>
      </div>

      {/* 3. Hero Bottom Content: Headline, Supporting Text & Dual CTAs */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-end relative z-20 mt-36 sm:mt-48 md:mt-56 pt-6 border-t border-[#D7E2EA]/10">
        {/* Left Column: Big Headline */}
        <div className="lg:col-span-6 space-y-2">
          <FadeIn delay={0.35} y={20}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-[10px] sm:text-xs font-mono text-orange-400 uppercase tracking-widest font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Creative Development • 3D Experiences</span>
            </div>

            <h1
              className="font-black uppercase tracking-tight text-white leading-[0.95]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3.25rem)' }}
            >
              CRAFTING DIGITAL <br />
              <span className="text-orange-500">EXPERIENCES</span> <br />
              PEOPLE REMEMBER.
            </h1>
          </FadeIn>
        </div>

        {/* Right Column: Supporting Description & Dual CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start lg:items-end justify-between space-y-5">
          <FadeIn delay={0.45} y={20} className="max-w-md lg:text-right">
            <p className="text-[#D7E2EA]/75 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
              ANURGO creates immersive websites, interactive experiences, and digital identities designed to make brands stand out.
            </p>
          </FadeIn>

          {/* Dual CTAs: "LET'S BUILD →" & "EXPLORE WORK" */}
          <FadeIn delay={0.55} y={20} className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <button
              onClick={() => {
                if (onContactClick) onContactClick();
                else handleScrollTo('contact');
              }}
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 15px rgba(181, 1, 167, 0.3), inset 2px 2px 10px #7721B1',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-2px',
              }}
              className="px-6 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm font-black text-white font-mono uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,84,0,0.4)] cursor-pointer flex items-center gap-2"
            >
              <span>LET&apos;S BUILD</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                if (onExploreWorkClick) onExploreWorkClick();
                else handleScrollTo('work');
              }}
              className="px-5 sm:px-6 py-3.5 rounded-full bg-[#181818] hover:bg-[#222222] border-2 border-[#D7E2EA]/30 hover:border-white text-xs sm:text-sm font-bold font-mono text-[#D7E2EA] hover:text-white uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-orange-400" />
              <span>EXPLORE WORK</span>
            </button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
