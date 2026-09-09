import React from 'react';
import { SectionHeader } from '../../common/SectionHeader';
import { CREATOR_PROFILE } from '../../../data/creatorProfile';
import { CreatorProfileCard } from './CreatorProfileCard';
import { StoryTimeline } from './StoryTimeline';
import { MissionCards } from './MissionCards';

export const BehindTheShield: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <SectionHeader
          badge="BEHIND THE SHIELD"
          title="BEHIND THE SHIELD"
          subtitle="Meet the mind behind CyberShield. Discover who built the platform, the journey of understanding cyber threats, and the mission to make digital defense accessible to everyone."
          glowColor="purple"
        />

        {/* Split Screen Profile & Story Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Creator Profile Card */}
          <div className="lg:col-span-6 space-y-6">
            <CreatorProfileCard profile={CREATOR_PROFILE} />
          </div>

          {/* Right Column: Genesis & Why I Built This Story Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <StoryTimeline />
          </div>
        </div>

        {/* Mission Pillars (Educate, Analyze, Protect) */}
        <MissionCards />
      </div>
    </section>
  );
};
