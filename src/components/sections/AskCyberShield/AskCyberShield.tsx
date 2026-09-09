import React, { useState } from 'react';
import { MessageSquare, Send, Bot, User, Sparkles, CheckCircle2, ShieldCheck, ArrowRight, CornerDownLeft } from 'lucide-react';
import { SectionHeader } from '../../common/SectionHeader';
import { getSmartResponse, AskCyberEntry } from '../../../data/askCyberData';
import { playSound } from '../../../utils/audio';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  entry?: AskCyberEntry;
}

export const AskCyberShield: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'bot',
      text: 'Hello! I am your CyberShield Defense Guide. Ask me anything about protecting accounts, identifying phishing, multi-factor authentication, or responding to suspicious messages.',
      entry: getSmartResponse('what is phishing')
    }
  ]);

  const samplePrompts = [
    'How do I protect my Instagram account?',
    'What should I do after clicking a suspicious link?',
    'Why is Multi-Factor Authentication (MFA) so important?',
    'How do I create a strong passphrase?'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    playSound('click');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query
    };

    const smartResult = getSmartResponse(query);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: smartResult.response,
      entry: smartResult
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInputText('');
  };

  return (
    <section id="ask-cybershield" className="relative py-24 bg-cyber-void cyber-grid-bg border-t border-blue-500/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeader
          badge="CONVERSATIONAL DEFENSE GUIDE"
          title="ASK CYBERSHIELD"
          subtitle="Have a cybersecurity question? Ask our interactive defense assistant for immediate best-practice guidance, incident response checklists, and protective advice."
          glowColor="cyan"
        />

        {/* Quick Sample Query Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 hover:border-blue-400 text-xs font-mono text-slate-300 hover:text-blue-300 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>

        {/* Interactive Chat Window */}
        <div className="rounded-2xl bg-cyber-navy/95 border border-blue-500/40 glass-panel shadow-2xl overflow-hidden flex flex-col h-[520px]">
          {/* Chat Window Header */}
          <div className="p-4 border-b border-blue-500/20 bg-slate-950/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-0.5 shadow-neon-blue flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center text-blue-400">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-display font-bold text-white">CyberShield Interactive Assistant</h4>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Local AI Heuristic Engine Active
                </span>
              </div>
            </div>

            <span className="text-[10px] font-mono text-slate-500">Zero Personal Data Stored</span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 font-sans text-xs sm:text-sm">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg bg-blue-950 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`p-4 rounded-2xl max-w-xl space-y-2.5 ${
                      isUser
                        ? 'bg-blue-500 text-slate-950 font-semibold shadow-neon-blue rounded-tr-none'
                        : 'bg-slate-950/90 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>

                    {/* Bot Checklist & Links */}
                    {!isUser && msg.entry && msg.entry.actionChecklist.length > 0 && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-xs font-sans">
                        <span className="text-[10px] font-mono text-blue-300 font-bold uppercase block">
                          Recommended Action Protocol:
                        </span>
                        <ul className="space-y-1 text-slate-300">
                          {msg.entry.actionChecklist.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder="Ask a question (e.g., How do I protect against phishing?)..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-blue-400 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
            />
            <button
              onClick={() => handleSend()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-slate-950 font-bold text-xs font-mono shadow-neon-blue flex items-center gap-1.5 transition-all"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5 text-slate-950" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
