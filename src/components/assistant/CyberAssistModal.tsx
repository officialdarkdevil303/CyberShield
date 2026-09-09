import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Send, Bot, User, Sparkles, Terminal, CheckCircle2, 
  ArrowRight, ExternalLink, ShieldCheck, RefreshCw, Zap
} from 'lucide-react';
import { queryAssistantKnowledge, AssistantResponse, AssistantContextAction } from '../../data/aiAssistantKnowledge';
import { playSound } from '../../utils/audio';

interface ChatItem {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  responsePayload?: AssistantResponse;
  timestamp: string;
}

interface CyberAssistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CyberAssistModal: React.FC<CyberAssistModalProps> = ({ isOpen, onClose }) => {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatItem[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      content: 'CyberShield Command Console Online. I am Shield AI, your defensive cyber assistant. Ask me to explain any attack vector, inspect suspicious communications, or navigate CyberShield tools.',
      responsePayload: queryAssistantKnowledge('phishing'),
      timestamp: 'ONLINE'
    }
  ]);

  const quickPrompts = [
    'What is phishing?',
    'How does ransomware work?',
    'How do I check a suspicious link?',
    'What is social engineering?',
    'Why is MFA so important?',
    'How does a brute-force attack work?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (queryToSend?: string) => {
    const text = queryToSend || inputText;
    if (!text.trim()) return;

    playSound('click');
    const userMsg: ChatItem = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: 'SENT'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate cyber console response calculation
    setTimeout(() => {
      playSound('pop');
      const responseData = queryAssistantKnowledge(text);
      const assistantMsg: ChatItem = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        content: responseData.summary,
        responsePayload: responseData,
        timestamp: 'STATUS: OK'
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 400);
  };

  const handleActionClick = (action: AssistantContextAction) => {
    playSound('click');
    const target = document.querySelector(action.targetHref);
    if (target) {
      onClose();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[440px] max-w-[460px] animate-fadeIn">
      <div className="bg-cyber-navy/95 border border-blue-500/40 rounded-3xl glass-panel shadow-2xl overflow-hidden flex flex-col h-[560px] max-h-[82vh]">
        {/* Command Console Top Bar */}
        <div className="p-4 bg-slate-950/90 border-b border-blue-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-0.5 shadow-neon-blue flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-blue-400">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono font-extrabold text-white tracking-wider">
                  CYBERSHIELD // AI ASSISTANT
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                STATUS: ONLINE
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              playSound('pop');
              onClose();
            }}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-all"
            aria-label="Close assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-3 py-2 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-blue-950/60 border border-slate-700 hover:border-blue-500/40 text-[10px] font-mono text-slate-300 hover:text-blue-300 whitespace-nowrap transition-all shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-6 h-6 rounded-lg bg-blue-950 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-2xl max-w-[85%] space-y-2 ${
                    isUser
                      ? 'bg-blue-500 text-slate-950 font-semibold shadow-neon-blue rounded-tr-none'
                      : 'bg-slate-950/90 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <p className="leading-relaxed font-sans">{msg.content}</p>

                  {/* Bullet Key Points */}
                  {!isUser && msg.responsePayload && msg.responsePayload.keyPoints.length > 0 && (
                    <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px] text-slate-300 font-sans">
                      {msg.responsePayload.keyPoints.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-1.5">
                          <span className="text-blue-400 font-mono">&bull;</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Contextual Action Buttons */}
                  {!isUser && msg.responsePayload && msg.responsePayload.recommendedActions.length > 0 && (
                    <div className="pt-2 border-t border-slate-800 space-y-1.5">
                      <span className="text-[9px] font-mono text-blue-400 font-bold uppercase tracking-wider block">
                        Direct Platform Action:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.responsePayload.recommendedActions.map((act, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => handleActionClick(act)}
                            className="px-2.5 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/40 text-blue-300 text-[10px] font-mono font-bold flex items-center gap-1 transition-all"
                            title={act.description}
                          >
                            <span>{act.label}</span>
                            <ArrowRight className="w-3 h-3 text-blue-400" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span>Analyzing threat intelligence heuristics...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder="Ask a question (e.g. What is phishing?)..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-blue-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 disabled:opacity-40 text-slate-950 font-bold shadow-neon-blue transition-all"
            aria-label="Send query"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
