import React, { useState, useEffect } from 'react';
import { Shield, ShieldCheck, Lock, EyeOff, Sliders, X } from 'lucide-react';

const STORAGE_KEY = 'cybershield_cookie_consent_v1';

export const CookieConsentModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(true);
  const [sfxAllowed, setSfxAllowed] = useState(true);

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
          sfx: sfxAllowed,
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
          sfx: sfxAllowed,
          timestamp: Date.now(),
        })
      );
    } catch {}
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-[420px] w-[calc(100vw-3rem)] animate-revealUp select-none">
      <div className="bg-[#141414] border border-[#2E2E2C] rounded-2xl p-6 shadow-2xl text-[#F2F0EA]">
        
        {/* Main Banner Body */}
        <div className="space-y-3">
          <p className="text-xs sm:text-[13px] font-sans text-[#D4D2CB] leading-relaxed">
            We use essential cookies to make our site work. With your consent, we may also use non-essential session storage to improve user experience and record cyber attack simulator drills. By clicking &apos;Accept&apos;, you agree to our website&apos;s cookie use. You can change your cookie settings at any time by clicking &ldquo;Preferences&rdquo;.
          </p>

          {/* Preferences Accordion */}
          {showPreferences && (
            <div className="pt-3 space-y-2 border-t border-[#262624] text-xs font-mono text-[#9A9A95] animate-fadeIn">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181816] border border-[#262624]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span className="text-[#F2F0EA] text-[11px] font-semibold">Essential Security Telemetry</span>
                </div>
                <span className="text-[9px] text-[#22C55E] uppercase font-bold">Required</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181816] border border-[#262624]">
                <div className="flex items-center gap-2">
                  <EyeOff className="w-3.5 h-3.5 text-[#FF5500]" />
                  <span className="text-[#F2F0EA] text-[11px] font-semibold">Drill Scores & Audit History</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsAllowed(!analyticsAllowed)}
                  className={`w-8 h-4.5 rounded-full transition-colors relative cursor-pointer ${
                    analyticsAllowed ? 'bg-[#FF5500]' : 'bg-[#2E2E2C]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                      analyticsAllowed ? 'translate-x-3.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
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
            className="flex-1 py-2.5 px-4 rounded-xl border border-[#3E3E3A] hover:border-[#555550] bg-transparent text-[#F2F0EA] text-xs font-sans font-semibold transition-all cursor-pointer text-center"
          >
            {showPreferences ? 'Save Choices' : 'Preferences'}
          </button>

          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#0055FF] hover:bg-[#0044DD] text-white text-xs font-sans font-bold transition-all active:scale-95 shadow-md cursor-pointer text-center"
          >
            Accept
          </button>
        </div>

      </div>
    </div>
  );
};
