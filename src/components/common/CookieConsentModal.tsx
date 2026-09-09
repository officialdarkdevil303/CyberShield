import React, { useState, useEffect } from 'react';
import { ShieldCheck, EyeOff } from 'lucide-react';

const STORAGE_KEY = 'cybershield_cookie_consent_v1';

export const CookieConsentModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(true);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        const timer = setTimeout(() => setIsOpen(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          essential: true,
          drills: true,
          analytics: analyticsAllowed,
          timestamp: Date.now(),
        })
      );
    } catch {}
    setIsOpen(false);
  };

  const handleSavePreferences = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          essential: true,
          drills: analyticsAllowed,
          analytics: analyticsAllowed,
          timestamp: Date.now(),
        })
      );
    } catch {}
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-[420px] w-[calc(100vw-3rem)] animate-fadeInUp select-none">
      <div
        className="rounded-xl p-6 border"
        style={{
          background: 'var(--cs-surface-modal)',
          borderColor: 'var(--cs-border)',
          boxShadow: 'var(--cs-shadow-xl)',
          color: 'var(--cs-text-primary)',
        }}
      >
        <div className="space-y-3">
          <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--cs-text-secondary)' }}>
            We use essential cookies to make our site work. With your consent, we may also use non-essential session storage to improve user experience and record simulator drill results. Click &apos;Accept&apos; to agree, or &ldquo;Preferences&rdquo; to customize.
          </p>

          {showPreferences && (
            <div className="pt-3 space-y-2 text-xs font-mono animate-fadeIn" style={{ borderTop: '1px solid var(--cs-border)' }}>
              <div
                className="flex items-center justify-between p-2.5 rounded-lg border"
                style={{ background: 'var(--cs-surface)', borderColor: 'var(--cs-border)' }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--cs-success)' }} />
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--cs-text-primary)' }}>Essential Storage</span>
                </div>
                <span className="text-[9px] uppercase font-semibold" style={{ color: 'var(--cs-success)' }}>Required</span>
              </div>

              <div
                className="flex items-center justify-between p-2.5 rounded-lg border"
                style={{ background: 'var(--cs-surface)', borderColor: 'var(--cs-border)' }}
              >
                <div className="flex items-center gap-2">
                  <EyeOff className="w-3.5 h-3.5" style={{ color: 'var(--cs-primary)' }} />
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--cs-text-primary)' }}>Drill Scores & History</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsAllowed(!analyticsAllowed)}
                  className="w-8 h-[18px] rounded-full transition-colors relative cursor-pointer"
                  style={{ background: analyticsAllowed ? 'var(--cs-primary)' : 'var(--cs-border)' }}
                >
                  <span
                    className="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform"
                    style={{ transform: analyticsAllowed ? 'translateX(14px)' : 'translateX(0)' }}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (showPreferences) {
                handleSavePreferences();
              } else {
                setShowPreferences(true);
              }
            }}
            className="flex-1 py-2.5 px-4 rounded-lg border text-xs font-semibold transition-all cursor-pointer text-center"
            style={{
              borderColor: 'var(--cs-border-hover)',
              color: 'var(--cs-text-primary)',
              background: 'transparent',
            }}
          >
            {showPreferences ? 'Save Choices' : 'Preferences'}
          </button>

          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 py-2.5 px-4 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer text-center"
            style={{
              background: 'var(--cs-text-primary)',
              color: 'var(--cs-bg)',
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
