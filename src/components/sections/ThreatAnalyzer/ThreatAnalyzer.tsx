import React, { useState, useEffect } from 'react';
import { Globe, MessageSquareText, Shield, Activity, Lock } from 'lucide-react';
import { playSound } from '../../../utils/audio';
import {
  analyzeUrlSafely, analyzeMessageSafely,
  UrlScanResult, MessageScanResult, ScanHistoryItem
} from '../../../utils/threatEngine';

import { BeforeYouClickBanner } from './BeforeYouClickBanner';
import { ScanningAnimation } from './ScanningAnimation';
import { UrlScanner } from './UrlScanner';
import { UrlResultView } from './UrlResultView';
import { MessageScanner } from './MessageScanner';
import { MessageResultView } from './MessageResultView';
import { RecentAnalysisHistory } from './RecentAnalysisHistory';
import { TrustLayer } from './TrustLayer';
import { ScannerCore3D } from '../../3d/ScannerCore3D';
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
    } catch {}
  }, []);

  // Save history helper
  const saveToHistory = (item: ScanHistoryItem) => {
    try {
      const updated = [item, ...history.filter(h => h.targetPreview !== item.targetPreview)].slice(0, 10);
      setHistory(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const handleClearHistory = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setHistory([]);
    } catch {}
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

    if (analysis.verdict === 'HIGH RISK' || analysis.verdict === 'SUSPICIOUS') {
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
  const handleStartMessageScan = (targetText: string) => {
    playSound('scan');
    setMessageScanTarget(targetText);
    setMessageResult(null);
    setIsScanningMessage(true);
  };

  const handleMessageScanComplete = () => {
    const analysis = analyzeMessageSafely(messageScanTarget);
    setMessageResult(analysis);
    setIsScanningMessage(false);

    if (analysis.riskScore >= 40) {
      playSound('alert');
    } else {
      playSound('success');
    }

    saveToHistory({
      id: 'msg_' + Date.now(),
      type: 'message',
      targetPreview: analysis.rawText.slice(0, 30),
      verdict: analysis.verdict,
      riskScore: analysis.riskScore,
      timestamp: analysis.timestamp
    });
  };

  return (
    <section
      id="threat-analyzer"
      className="relative py-24 sm:py-32 border-b border-[var(--cs-border)]"
      style={{ background: 'var(--cs-surface-elevated)' }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--cs-border)' }}>
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-semibold mb-2" style={{ color: 'var(--cs-primary)' }}>
              <Shield className="w-3.5 h-3.5" />
              <span>05 // IN-BROWSER INSPECTION ENGINE</span>
            </div>
            <h2 className="headline-editorial headline-section">
              IS THIS LINK<br />
              <span style={{ color: 'var(--cs-primary-text)' }}>SAFE?</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base max-w-lg leading-relaxed" style={{ color: 'var(--cs-text-secondary)' }}>
            Real-time client-side heuristic inspection. Paste any suspicious link or message to detect deceptive redirects and typosquatting — without sending data to third parties.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-lg border" style={{ background: 'var(--cs-surface)', borderColor: 'var(--cs-border)' }}>
            <button
              onClick={() => {
                playSound('click');
                setActiveTab('url');
              }}
              className="px-5 py-2 rounded-lg font-display font-semibold text-xs tracking-tight transition-all cursor-pointer flex items-center gap-2"
              style={{
                background: activeTab === 'url' ? 'var(--cs-primary)' : 'transparent',
                color: activeTab === 'url' ? '#FFFFFF' : 'var(--cs-text-muted)',
                boxShadow: activeTab === 'url' ? 'var(--cs-shadow-glow)' : 'none',
              }}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>URL & Domain Scanner</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setActiveTab('message');
              }}
              className="px-5 py-2 rounded-lg font-display font-semibold text-xs tracking-tight transition-all cursor-pointer flex items-center gap-2"
              style={{
                background: activeTab === 'message' ? 'var(--cs-primary)' : 'transparent',
                color: activeTab === 'message' ? '#FFFFFF' : 'var(--cs-text-muted)',
                boxShadow: activeTab === 'message' ? 'var(--cs-shadow-glow)' : 'none',
              }}
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Message & SMS Triage</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--cs-text-muted)' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: 'var(--cs-success)' }} />
            <span>ZERO-DATA RETAINED &bull; 100% CLIENT SIDE</span>
          </div>
        </div>

        {/* Scanner Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Main viewport */}
          <div className="lg:col-span-8 space-y-6">
            <ScannerCore3D
              isScanning={activeTab === 'url' ? isScanningUrl : isScanningMessage}
              verdict={activeTab === 'url' ? urlResult?.verdict : messageResult?.verdict}
              riskScore={activeTab === 'url' ? urlResult?.riskScore : messageResult?.riskScore}
            />

            {activeTab === 'url' ? (
              <>
                <UrlScanner
                  onScan={handleStartUrlScan}
                  isLoading={isScanningUrl}
                  initialValue={urlInput}
                />

                {isScanningUrl && (
                  <ScanningAnimation
                    targetPreview={urlScanTarget}
                    type="url"
                    onComplete={handleUrlScanComplete}
                  />
                )}

                {urlResult && !isScanningUrl && (
                  <UrlResultView
                    result={urlResult}
                    onRescan={() => {
                      setUrlResult(null);
                      setUrlInput('');
                    }}
                  />
                )}
              </>
            ) : (
              <>
                <MessageScanner
                  onAnalyze={handleStartMessageScan}
                  isLoading={isScanningMessage}
                  initialValue={messageInput}
                />

                {isScanningMessage && (
                  <ScanningAnimation
                    targetPreview={messageScanTarget.slice(0, 40) + '...'}
                    type="message"
                    onComplete={handleMessageScanComplete}
                  />
                )}

                {messageResult && !isScanningMessage && (
                  <MessageResultView
                    result={messageResult}
                    onAnalyzeLinkSeparately={(url) => {
                      setActiveTab('url');
                      handleStartUrlScan(url);
                    }}
                    onRescan={() => {
                      setMessageResult(null);
                      setMessageInput('');
                    }}
                  />
                )}
              </>
            )}

            <TrustLayer />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <RecentAnalysisHistory
              history={history}
              onClearHistory={handleClearHistory}
              onSelectHistoryItem={(item: ScanHistoryItem) => {
                playSound('click');
                if (item.type === 'url') {
                  setActiveTab('url');
                  handleStartUrlScan(item.targetPreview);
                } else {
                  setActiveTab('message');
                  handleStartMessageScan(item.targetPreview);
                }
              }}
            />

            <PrivacyNoticeCard />

            <BeforeYouClickBanner onCheckFirstClick={() => {
              playSound('click');
              setActiveTab('url');
            }} />
          </div>

        </div>

      </div>
    </section>
  );
};
