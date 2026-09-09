import React from 'react';
import { SectionHeader } from '../../common/SectionHeader';
import { CREATOR_PROFILE } from '../../../data/creatorProfile';
import { CreatorProfileCard } from './CreatorProfileCard';
import { StoryTimeline } from './StoryTimeline';
import { MissionCards } from './MissionCards';

export const BehindTheShield: React.FC = () => {
  return (
    <section id="behind-the-shield" className="relative py-20 bg-cyber-void border-b border-cyber-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Section Header */}
        <SectionHeader
          badge="PLATFORM ENGINEERING"
          title="BEHIND THE SHIELD"
          subtitle="Meet the mind behind CyberShield. Discover who built the platform, the journey of understanding cyber threats, and the mission to make digital defense accessible to everyone."
          badgeVariant="blue"
        />

        {/* Split Screen Profile & Story Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Creator Profile Card */}
          <div className="lg:col-span-6 space-y-5">
            <CreatorProfileCard profile={CREATOR_PROFILE} />
          </div>

          {/* Right Column: Genesis Story Timeline */}
          <div className="lg:col-span-6 space-y-5">
            <StoryTimeline />
          </div>
        </div>

        {/* Mission Pillars */}
        <MissionCards />
      </div>
    </section>
  );
};

