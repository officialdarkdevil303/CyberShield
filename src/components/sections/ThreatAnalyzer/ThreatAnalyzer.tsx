import React, { useState, useEffect } from 'react';
import { Globe, MessageSquareText, Shield, Sparkles, Activity, ArrowRight, Lock } from 'lucide-react';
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
    <section id="threat-analyzer" className="editorial-light-section relative py-24 sm:py-32 border-b border-black/10">
      <div className="max-w-[1487px] mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#FF5500] font-bold mb-2">
              <span>05 // IN-BROWSER INSPECTION ENGINE</span>
            </div>
            <h2 className="headline-editorial headline-section text-[#0C0C0C]">
              IS THIS LINK SAFE?
            </h2>
          </div>
          <p className="text-sm sm:text-base font-sans text-[#555550] max-w-lg leading-relaxed">
            Real-time client-side heuristic inspection engine. Paste any suspicious link, URL shortener, or phishing message to detect deceptive redirects and typosquatting without sending data to third parties.
          </p>
        </div>

        {/* Tab Switcher: URL Inspector vs Message Inspector */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-full bg-[#E8E6DF] border border-black/10 shadow-xs">
            <button
              onClick={() => {
                playSound('click');
                setActiveTab('url');
              }}
              className={`px-5 py-2 rounded-full font-display font-bold text-xs tracking-tight transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'url'
                  ? 'bg-[#0C0C0C] text-white shadow-sm'
                  : 'text-[#555550] hover:text-[#0C0C0C]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>URL & Domain Scanner</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                setActiveTab('message');
              }}
              className={`px-5 py-2 rounded-full font-display font-bold text-xs tracking-tight transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'message'
                  ? 'bg-[#0C0C0C] text-white shadow-sm'
                  : 'text-[#555550] hover:text-[#0C0C0C]'
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Message & SMS Triage</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#555550]">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span>ZERO-DATA RETAINED &bull; 100% CLIENT SIDE</span>
          </div>
        </div>

        {/* Scanning Workflow Canvas Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Inspection Viewport (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Interactive 3D Analytical Scanner Core (WOW Moment 04) */}
            <ScannerCore3D
              isScanning={activeTab === 'url' ? isScanningUrl : isScanningMessage}
              verdict={activeTab === 'url' ? urlResult?.verdict : messageResult?.verdict}
              riskScore={activeTab === 'url' ? urlResult?.riskScore : messageResult?.riskScore}
            />

            {activeTab === 'url' ? (
              <>
                {/* 1. URL Input Form */}
                <UrlScanner
                  onScan={handleStartUrlScan}
                  isLoading={isScanningUrl}
                  initialValue={urlInput}
                />

                {/* 2. Scanning Progress Simulation */}
                {isScanningUrl && (
                  <ScanningAnimation
                    targetPreview={urlScanTarget}
                    type="url"
                    onComplete={handleUrlScanComplete}
                  />
                )}

                {/* 3. Deep Analysis Results */}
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
                {/* 1. Message Input Form */}
                <MessageScanner
                  onAnalyze={handleStartMessageScan}
                  isLoading={isScanningMessage}
                  initialValue={messageInput}
                />

                {/* 2. Message Scanning Progress */}
                {isScanningMessage && (
                  <ScanningAnimation
                    targetPreview={messageScanTarget.slice(0, 40) + '...'}
                    type="message"
                    onComplete={handleMessageScanComplete}
                  />
                )}

                {/* 3. Deep Message Results */}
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

            {/* Educational Trust & Zero-Log Notice */}
            <TrustLayer />
          </div>

          {/* Sidebar Telemetry & History (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Recent Analysis History */}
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

            {/* Client Privacy Notice */}
            <PrivacyNoticeCard />

            {/* Quick Defensive Checklist */}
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
