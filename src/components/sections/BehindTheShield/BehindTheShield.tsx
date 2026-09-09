import React from 'react';
import { ArrowRight, Sparkles, UserCheck } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { CREATOR_PROFILE } from '../../../data/creatorProfile';
import { CreatorProfileCard } from './CreatorProfileCard';
import { StoryTimeline } from './StoryTimeline';
import { MissionCards } from './MissionCards';
import { playSound } from '../../../utils/audio';

interface BehindTheShieldProps {
  onOpenFounderPage?: () => void;
}

export const BehindTheShield: React.FC<BehindTheShieldProps> = ({ onOpenFounderPage }) => {
  return (
    <section id="behind-the-shield" className="relative py-24 sm:py-32 bg-cyber-void border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <SectionHeader
            badge="PLATFORM FOUNDER"
            title="BEHIND THE SHIELD"
            subtitle="Meet the mind behind CyberShield. Discover who built the platform, the journey of understanding cyber threats, and the mission to make digital defense accessible to everyone."
            badgeVariant="blue"
          />

          {onOpenFounderPage && (
            <button
              onClick={() => {
                playSound('click');
                onOpenFounderPage();
              }}
              className="btn-tactile btn-primary px-5 py-3 text-xs font-mono font-bold tracking-wider shrink-0 flex items-center gap-2 cursor-pointer shadow-[var(--cs-shadow-glow)] self-start md:self-end"
            >
              <UserCheck className="w-4 h-4" />
              <span>EXPLORE FULL FOUNDER PAGE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Split Screen Profile & Story Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Creator Profile Card */}
          <div className="lg:col-span-6 space-y-6">
            <CreatorProfileCard profile={CREATOR_PROFILE} />
          </div>

          {/* Right Column: Genesis Story Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <StoryTimeline />
          </div>
        </div>

        {/* Mission Pillars */}
        <MissionCards />
      </div>
    </section>
  );
};


