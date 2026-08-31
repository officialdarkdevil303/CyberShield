import React from 'react';
import { Shield, Mail, Code, Terminal, Sparkles, ExternalLink, Cpu, Globe, Share2 } from 'lucide-react';
import { CreatorProfile } from '../../../data/creatorProfile';
import { TiltCard } from '../../common/TiltCard';
import { playSound } from '../../../utils/audio';

interface CreatorProfileCardProps {
  profile: CreatorProfile;
}

export const CreatorProfileCard: React.FC<CreatorProfileCardProps> = ({ profile }) => {
  return (
    <TiltCard
      maxTilt={4}
      glowColor="purple"
      className="rounded-2xl bg-cyber-navy/90 border border-cyan-500/30 p-6 sm:p-8 glass-panel shadow-2xl space-y-6 relative overflow-hidden group holo-card-shine holo-scan-beam"
    >
      {/* Background Holographic CyberShield Watermark */}
      <div className="absolute -right-12 -bottom-12 opacity-5 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none transform rotate-12">
        <Shield className="w-80 h-80 text-cyan-400" />
      </div>

      {/* Background Cyber Accents */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Avatar & Profile Badge */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left relative z-10">
        {/* Futuristic Cyber Avatar Frame with 3D Elevation */}
        <div className="relative shrink-0">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-rose-500 via-cyan-500 to-purple-600 p-1 shadow-[0_0_30px_rgba(239,68,68,0.4)] transform group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-cyber-void rounded-full flex flex-col items-center justify-center relative overflow-hidden ring-2 ring-cyber-void">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-cyan-400">
                  <Shield className="w-10 h-10 animate-pulse text-cyan-400" />
                  <span className="text-[9px] font-mono font-bold text-slate-300 mt-1">FOUNDER</span>
                </div>
              )}
            </div>
          </div>
          <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 ring-4 ring-cyber-void animate-ping" />
        </div>

        {/* Name, Role & Headline */}
        <div className="space-y-1.5 flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-300 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
            <Shield className="w-3.5 h-3.5 text-rose-400" />
            <span>FOUNDER OF CYBERSHIELD</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
            {profile.name}
          </h3>

          <div className="text-sm font-mono text-cyan-300 font-bold flex items-center justify-center sm:justify-start gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>{profile.role}</span>
          </div>

          <p className="text-xs text-slate-400 font-sans italic pt-0.5">
            "{profile.headline}"
          </p>
        </div>
      </div>

      {/* Founder's Message Box */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-950/80 border border-cyan-500/20 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed relative z-10 space-y-2">
        <div className="flex items-center gap-2 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>About The Founder &bull; Mission Statement</span>
        </div>
        <p className="text-slate-200 leading-relaxed font-sans">
          {profile.bio}
        </p>
      </div>

      {/* Focus Areas & Interests */}
      <div className="space-y-3 pt-1 border-t border-slate-800 relative z-10">
        <div>
          <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block mb-2">
            Core Focus Areas:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.focusAreas.map((area, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-cyber-slate/50 text-cyan-300 border border-cyan-500/30 shadow-sm"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block mb-2">
            Technologies & Research:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.map((interest, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-purple-950/40 text-purple-300 border border-purple-500/30"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Social & Contact Links */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800 relative z-10">
        <span className="text-[11px] font-mono text-slate-500">Connect with the project:</span>
        <div className="flex items-center gap-2">
          {profile.socialLinks.map((link, idx) => {
            const getIcon = () => {
              switch (link.icon) {
                case 'github':
                  return (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  );
                case 'linkedin':
                  return (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  );
                case 'email':
                default:
                  return <Mail className="w-4 h-4" />;
              }
            };

            return (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
                className="p-2 rounded-xl bg-slate-900 hover:bg-cyan-950/60 text-slate-300 hover:text-cyan-300 border border-slate-700 hover:border-cyan-500/40 transition-all flex items-center gap-1.5 text-xs font-mono"
                title={link.platform}
              >
                {getIcon()}
                <span className="hidden sm:inline">{link.platform}</span>
              </a>
            );
          })}
        </div>
      </div>
    </TiltCard>
  );
};

