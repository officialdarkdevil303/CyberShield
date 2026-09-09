import React, { useState } from 'react';
import { X, Shield, Lock, Mail, User, CheckCircle2, AlertCircle, ArrowRight, Sparkles, Key } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { playSound } from '../../utils/audio';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login'
}) => {
  const { login, signup, verifyEmail, isLoading } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup' | 'verify'>(initialMode);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    playSound('click');

    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      playSound('success');
      onClose();
    } else {
      playSound('alert');
      setErrorMessage(res.error || 'Failed to sign in.');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    playSound('click');

    if (!username.trim() || !email.trim()) {
      setErrorMessage('Please enter both a username and email address.');
      return;
    }

    const res = await signup(username, email, password);
    if (res.success) {
      playSound('success');
      setSuccessMessage('Account created! Please enter your 4-digit verification code.');
      setMode('verify');
    } else {
      playSound('alert');
      setErrorMessage(res.error || 'Failed to create account.');
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    playSound('click');

    const res = await verifyEmail(verificationCode);
    if (res.success) {
      playSound('success');
      onClose();
    } else {
      playSound('alert');
      setErrorMessage(res.error || 'Invalid verification code.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-void/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-cyber-navy/95 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 glass-panel shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={() => {
            playSound('pop');
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-all"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-cyan-500/20 pb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-neon-cyan flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
              <Shield className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block">
              CYBERSHIELD DEFENSE ID
            </span>
            <h3 className="text-xl font-display font-extrabold text-white">
              {mode === 'login' && 'ACCESS DEFENDER CONSOLE'}
              {mode === 'signup' && 'ENROLL NEW CYBER DEFENDER'}
              {mode === 'verify' && 'EMAIL VERIFICATION'}
            </h3>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        {mode !== 'verify' && (
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            <button
              onClick={() => {
                playSound('pop');
                setMode('login');
                setErrorMessage(null);
              }}
              className={`py-2 rounded-lg font-bold transition-all ${
                mode === 'login'
                  ? 'bg-cyan-500 text-slate-950 shadow-neon-cyan'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SIGN IN
            </button>
            <button
              onClick={() => {
                playSound('pop');
                setMode('signup');
                setErrorMessage(null);
              }}
              className={`py-2 rounded-lg font-bold transition-all ${
                mode === 'signup'
                  ? 'bg-cyan-500 text-slate-950 shadow-neon-cyan'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              CREATE ACCOUNT
            </button>
          </div>
        )}

        {/* Error / Success Alerts */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-300 text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Form Container */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="defender@cybershield.dev"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-cyan-400" /> Security Passphrase
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-display font-extrabold text-xs tracking-wider shadow-neon-cyan flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <span>{isLoading ? 'AUTHENTICATING...' : 'ACCESS DASHBOARD'}</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" /> Defender Handle / Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="CyberSentinel_42"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="newdefender@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-cyan-400" /> Master Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-display font-extrabold text-xs tracking-wider shadow-neon-emerald flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <span>{isLoading ? 'INITIALIZING PROFILE...' : 'ENROLL AS DEFENDER'}</span>
              <Sparkles className="w-4 h-4 text-slate-950" />
            </button>
          </form>
        )}

        {mode === 'verify' && (
          <form onSubmit={handleVerify} className="space-y-4">
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              We sent a 4-digit verification code to <strong className="text-cyan-300">{email}</strong>. Enter the digits below to activate your defender status:
            </p>

            <div className="space-y-1">
              <label className="text-xs font-mono text-slate-300">4-Digit Security PIN</label>
              <input
                type="text"
                maxLength={6}
                required
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="1234"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-cyan-500/50 text-center text-lg tracking-widest text-cyan-300 font-mono focus:outline-none shadow-inner"
              />
              <span className="text-[10px] font-mono text-slate-400 text-center block pt-1">
                (Demo mode: enter any 4 digits such as 1234)
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-display font-extrabold text-xs tracking-wider shadow-neon-cyan flex items-center justify-center gap-2 transition-all"
            >
              <span>{isLoading ? 'VERIFYING...' : 'CONFIRM DEFENDER ACCESS'}</span>
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
            </button>
          </form>
        )}

        {/* Footer Note */}
        <div className="text-[10px] font-mono text-slate-400 text-center border-t border-slate-800 pt-3">
          🔒 Zero-Data Privacy Architecture &bull; Clean client authentication model
        </div>
      </div>
    </div>
  );
};
