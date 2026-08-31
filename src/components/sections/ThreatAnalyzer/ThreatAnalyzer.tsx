import React, { useState, useEffect } from 'react';
import { Globe, MessageSquareText, Shield, Sparkles, Activity } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { playSound } from '../../../utils/audio';
import { 
  analyzeUrlSafely, analyzeMessageSafely, 
  UrlScanResult, MessageScanResult, ScanHistoryItem 
} from '../../../utils/threatEngine';

import { BeforeYouClickBanner } from './BeforeYouClickBanner';
import { CyberRadar } from './CyberRadar';
import { ScanningAnimation } from './ScanningAnimation';
import { UrlScanner } from './UrlScanner';
import { UrlResultView } from './UrlResultView';
import { MessageScanner } from './MessageScanner';
import { MessageResultView } from './MessageResultView';
import { RecentAnalysisHistory } from './RecentAnalysisHistory';
import { TrustLayer } from './TrustLayer';
import { PrivacyNoticeCard } from './PrivacyNoticeCard';

const STORAGE_KEY = 'cybershield_threat_scan_history';

export const ThreatAnalyzer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'url' | 'message'>('url');

  // URL Scanner State
  const [urlInput, setUrlInput] = useState<string>('');
  const [isScanningUrl, setIsScanningUrl] = useState<boolean>(false);
  const [urlScanTarget, setUrlScanTarget] = useState<string>('');
  const [urlResult, setUrlResult] = useState<UrlScanResult | null>(null);

  // Message Scanner State
  const [messageInput, setMessageInput] = useState<string>('');
  const [isScanningMessage, setIsScanningMessage] = useState<boolean>(false);
  const [messageScanTarget, setMessageScanTarget] = useState<string>('');
  const [messageResult, setMessageResult] = useState<MessageScanResult | null>(null);

  // Local History State
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);

  // Load history from localStorage safely
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch {
      // Ignore localStorage read errors
    }
  }, []);

  // Save history helper
  const saveToHistory = (item: ScanHistoryItem) => {
    try {
      const updated = [item, ...history.filter(h => h.targetPreview !== item.targetPreview)].slice(0, 10);
      setHistory(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearHistory = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setHistory([]);
    } catch {
      // Ignore storage errors
    }
  };

  // URL Scan Trigger
  const handleStartUrlScan = (targetUrl: string) => {
    playSound('scan');
    setUrlScanTarget(targetUrl);
    setUrlResult(null);
    setIsScanningUrl(true);
  };

  const handleUrlScanComplete = () => {
    const analysis = analyzeUrlSafely(urlScanTarget);
    setUrlResult(analysis);
    setIsScanningUrl(false);

    if (analysis.verdict === 'HIGH RISK') {
      playSound('alert');
    } else if (analysis.verdict === 'SUSPICIOUS') {
      playSound('alert');
    } else {
      playSound('success');
    }

    saveToHistory({
      id: 'url_' + Date.now(),
      type: 'url',
      targetPreview: analysis.breakdown.domain.hostname || analysis.target,
      verdict: analysis.verdict,
      riskScore: analysis.riskScore,
      timestamp: analysis.timestamp
    });
  };

  // Message Scan Trigger
  const handleStartMessageScan = (rawText: string) => {
    playSound('scan');
    setMessageScanTarget(rawText);
    setMessageResult(null);
    setIsScanningMessage(true);
  };

  const handleMessageScanComplete = () => {
    const analysis = analyzeMessageSafely(messageScanTarget);
    setMessageResult(analysis);
    setIsScanningMessage(false);

    if (analysis.verdict === 'LIKELY PHISHING / SCAM' || analysis.verdict === 'HIGHLY SUSPICIOUS') {
      playSound('alert');
    } else {
      playSound('success');
    }

    saveToHistory({
      id: 'msg_' + Date.now(),
      type: 'message',
      targetPreview: analysis.rawText.slice(0, 35) + (analysis.rawText.length > 35 ? '...' : ''),
      verdict: analysis.verdict,
      riskScore: analysis.riskScore,
      timestamp: analysis.timestamp
    });
  };

  // Bridge: Analyze link from inside message
  const handleAnalyzeLinkFromMessage = (link: string) => {
    setActiveTab('url');
    setUrlInput(link);
    handleStartUrlScan(link);

    const el = document.getElementById('threat-analyzer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // History Item Click Re-scan
  const handleSelectHistoryItem = (item: ScanHistoryItem) => {
    if (item.type === 'url') {
      setActiveTab('url');
      setUrlInput(item.targetPreview);
      handleStartUrlScan(item.targetPreview);
    } else {
      setActiveTab('message');
      setMessageInput(item.targetPreview);
      handleStartMessageScan(item.targetPreview);
    }
  };

  const handleScrollToInput = () => {
    const el = document.getElementById('analyzer-tab-controls');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="threat-analyzer" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-cyan-500/20">
      {/* Anchor alias for backwards compatibility */}
      <div id="threat-scanner" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Section Header */}
        <SectionHeader
          badge="CYBERSHIELD THREAT ANALYZER"
          title="CYBERSHIELD THREAT ANALYZER"
          subtitle="Don't trust it. Analyze it. Scan a website URL or suspicious message and get an easy-to-understand security assessment before you interact with it."
          glowColor="cyan"
        />

        {/* 1. "Before You Click" Teaser Banner */}
        <BeforeYouClickBanner onCheckFirstClick={handleScrollToInput} />

        {/* 2. Top Controls & Decorative Threat Radar */}
        <div id="analyzer-tab-controls" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Tab Switcher & Active Scanner Form */}
          <div className="lg:col-span-8 space-y-6">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center justify-center sm:justify-start gap-3 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-md">
              <button
                onClick={() => {
                  playSound('click');
                  setActiveTab('url');
                }}
                className={`flex-1 sm:flex-initial px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2.5 border ${
                  activeTab === 'url'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 border-cyan-300 shadow-neon-cyan scale-[1.02]'
                    : 'bg-cyber-navy/50 text-slate-300 border-slate-700/60 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>🔗 SCAN A URL</span>
              </button>

              <button
                onClick={() => {
                  playSound('click');
                  setActiveTab('message');
                }}
                className={`flex-1 sm:flex-initial px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2.5 border ${
                  activeTab === 'message'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-300 shadow-neon-purple scale-[1.02]'
                    : 'bg-cyber-navy/50 text-slate-300 border-slate-700/60 hover:border-purple-500/40 hover:text-white'
                }`}
              >
                <MessageSquareText className="w-4 h-4" />
                <span>💬 ANALYZE A MESSAGE</span>
              </button>
            </div>

            {/* TAB 1: URL SCANNER */}
            {activeTab === 'url' && (
              <div className="space-y-6 animate-fadeIn">
                {!isScanningUrl && !urlResult && (
                  <UrlScanner
                    onScan={handleStartUrlScan}
                    isLoading={isScanningUrl}
                    initialValue={urlInput}
                  />
                )}

                {isScanningUrl && (
                  <ScanningAnimation
                    type="url"
                    targetPreview={urlScanTarget}
                    onComplete={handleUrlScanComplete}
                    durationMs={2800}
                  />
                )}

                {urlResult && !isScanningUrl && (
                  <UrlResultView
                    result={urlResult}
                    onRescan={() => {
                      setUrlResult(null);
                    }}
                  />
                )}
              </div>
            )}

            {/* TAB 2: MESSAGE ANALYZER */}
            {activeTab === 'message' && (
              <div className="space-y-6 animate-fadeIn">
                {!isScanningMessage && !messageResult && (
                  <MessageScanner
                    onAnalyze={handleStartMessageScan}
                    isLoading={isScanningMessage}
                    initialValue={messageInput}
                  />
                )}

                {isScanningMessage && (
                  <ScanningAnimation
                    type="message"
                    targetPreview={messageScanTarget.slice(0, 45) + (messageScanTarget.length > 45 ? '...' : '')}
                    onComplete={handleMessageScanComplete}
                    durationMs={2800}
                  />
                )}

                {messageResult && !isScanningMessage && (
                  <MessageResultView
                    result={messageResult}
                    onAnalyzeLinkSeparately={handleAnalyzeLinkFromMessage}
                    onRescan={() => {
                      setMessageResult(null);
                    }}
                  />
                )}
              </div>
            )}
          </div>

          {/* Right Column: Decorative Threat Radar & Quick Info */}
          <div className="lg:col-span-4 space-y-6">
            <CyberRadar />

            {/* Micro Feature Summary */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono space-y-2 text-slate-400">
              <div className="text-cyan-400 font-bold uppercase flex items-center gap-2">
                <Activity className="w-3.5 h-3.5" /> Threat Engine Specs
              </div>
              <div>&bull; Multi-vector lexical & domain heuristics</div>
              <div>&bull; Typosquatting & lookalike algorithm</div>
              <div>&bull; Social engineering urgency NLP triage</div>
              <div>&bull; Safe in-browser execution with zero tracking</div>
            </div>
          </div>
        </div>

        {/* 3. Recent Local Scan History */}
        <RecentAnalysisHistory
          history={history}
          onClearHistory={handleClearHistory}
          onSelectHistoryItem={handleSelectHistoryItem}
        />

        {/* 4. Trust Layer ("How CyberShield Makes a Decision") */}
        <TrustLayer />

        {/* 5. Privacy-First Architecture Notice */}
        <PrivacyNoticeCard />
      </div>
    </section>
  );
};
