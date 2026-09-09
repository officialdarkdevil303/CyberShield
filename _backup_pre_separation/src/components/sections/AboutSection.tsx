import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '../common/FadeIn';
import { AnimatedText } from '../common/AnimatedText';
import { ContactButton } from '../common/ContactButton';
import { Sparkles } from 'lucide-react';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const introStatement =
    "I DON'T JUST BUILD WEBSITES. I BUILD DIGITAL EXPERIENCES PEOPLE REMEMBER.";

  const studioBio =
    "ANURGO is a creative digital studio founded by Anurag. Focused on web design, creative development, 3D experiences, and visual design — the goal is to create websites that look distinctive and feel interactive.";

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-28 overflow-hidden select-none"
    >
      {/* 4 Decorative Corner 3D Objects with Floating Animation */}
      {/* Top-Left: Moon Icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[110px] sm:w-[150px] md:w-[190px] pointer-events-none z-10">
        <motion.div
          animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="3D Moon Icon"
            className="w-full h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Bottom-Left: 3D Object */}
      <div className="absolute bottom-[6%] left-[3%] sm:left-[6%] md:left-[8%] w-[90px] sm:w-[130px] md:w-[160px] pointer-events-none z-10">
        <motion.div
          animate={{ y: [8, -8, 8], rotate: [2, -2, 2] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D Floating Element"
            className="w-full h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Top-Right: Lego Icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[110px] sm:w-[150px] md:w-[190px] pointer-events-none z-10">
        <motion.div
          animate={{ y: [6, -6, 6], rotate: [3, -3, 3] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="3D Lego Icon"
            className="w-full h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Bottom-Right: 3D Group */}
      <div className="absolute bottom-[6%] right-[3%] sm:right-[6%] md:right-[8%] w-[120px] sm:w-[160px] md:w-[200px] pointer-events-none z-10">
        <motion.div
          animate={{ y: [-7, 7, -7], rotate: [-2, 2, -2] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Abstract Group"
            className="w-full h-auto object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            loading="lazy"
          />
        </motion.div>
      </div>

      {/* Center Content Container */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
        {/* Section Badge */}
        <FadeIn delay={0} y={20}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161616] border border-[#D7E2EA]/20 text-[10px] sm:text-xs font-mono text-orange-400 uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Creative Direction • Philosophy</span>
          </div>
        </FadeIn>

        {/* Big Editorial Heading */}
        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(2.75rem, 10vw, 140px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Strong Statement Character Reveal */}
        <div className="max-w-[620px] mx-auto px-2">
          <AnimatedText
            text={introStatement}
            className="text-white font-bold leading-tight tracking-tight uppercase"
            style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2rem)' }}
          />
        </div>

        {/* Concise Studio Bio */}
        <FadeIn delay={0.3} y={20} className="max-w-[560px] mx-auto px-2">
          <p className="text-[#D7E2EA]/75 text-sm sm:text-base leading-relaxed font-sans">
            {studioBio}
          </p>
        </FadeIn>

        {/* Contact CTA Button */}
        <FadeIn delay={0.4} y={20} className="pt-4">
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
