import React from 'react';
import { Shield, Mail, Terminal, Sparkles } from 'lucide-react';
import { CreatorProfile } from '../../../data/creatorProfile';
import { playSound } from '../../../utils/audio';

interface CreatorProfileCardProps {
  profile: CreatorProfile;
}

export const CreatorProfileCard: React.FC<CreatorProfileCardProps> = ({ profile }) => {
  return (
    <div className="rounded-xl bg-cyber-card border border-cyber-border p-6 sm:p-7 space-y-5 shadow-sec-card relative overflow-hidden">
      
      {/* Avatar & Profile Badge */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-xl bg-cyber-surface border border-cyber-border p-1 shadow-xs">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-full bg-cyber-card rounded-lg flex flex-col items-center justify-center text-sec-blue">
                <Shield className="w-7 h-7" />
              </div>
            )}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-sec-green ring-2 ring-cyber-card" />
        </div>

        {/* Name, Role & Headline */}
        <div className="space-y-1 flex-1">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sec-blue/10 border border-sec-blue/20 text-[10px] font-mono text-sec-blue font-bold uppercase tracking-wider">
            <span>CREATOR & DEFENDER</span>
          </div>

          <h3 className="text-xl font-display font-extrabold text-cyber-light tracking-tight">
            {profile.name}
          </h3>

          <div className="text-xs font-mono text-cyber-muted font-semibold flex items-center justify-center sm:justify-start gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-sec-blue" />
            <span>{profile.role}</span>
          </div>

          <p className="text-xs text-cyber-muted font-sans italic pt-0.5">
            "{profile.headline}"
          </p>
        </div>
      </div>

      {/* Message Box */}
      <div className="p-4 rounded-lg bg-cyber-surface border border-cyber-border text-xs text-cyber-muted font-sans leading-relaxed space-y-1.5">
        <div className="flex items-center gap-1.5 text-sec-blue font-mono text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Mission Statement</span>
        </div>
        <p className="leading-relaxed">
          {profile.bio}
        </p>
      </div>

      {/* Focus Areas & Interests */}
      <div className="space-y-2.5 pt-2 border-t border-cyber-border">
        <div>
          <span className="text-[10px] font-mono text-cyber-dim font-bold uppercase tracking-wider block mb-1.5">
            Core Focus Areas:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.focusAreas.map((area, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyber-surface text-cyber-light border border-cyber-border"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-[10px] font-mono text-cyber-dim font-bold uppercase tracking-wider block mb-1.5">
            Technologies & Research:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.map((interest, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyber-surface/60 text-cyber-muted border border-cyber-border"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex items-center justify-between pt-3 border-t border-cyber-border">
        <span className="text-[11px] font-mono text-cyber-dim">Connect:</span>
        <div className="flex items-center gap-2">
          {profile.socialLinks.map((link, idx) => {
            const getIcon = () => {
              switch (link.icon) {
                case 'github':
                  return (
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  );
                case 'linkedin':
                  return (
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  );
                case 'email':
                default:
                  return <Mail className="w-3.5 h-3.5" />;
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
                className="px-2.5 py-1 rounded bg-cyber-surface hover:bg-cyber-surface/80 text-cyber-muted hover:text-cyber-light border border-cyber-border transition-all flex items-center gap-1.5 text-xs font-mono"
                title={link.platform}
              >
                {getIcon()}
                <span className="hidden sm:inline">{link.platform}</span>
              </a>
            );
          })}
        </div>
      </div>

    </div>
  );
};

