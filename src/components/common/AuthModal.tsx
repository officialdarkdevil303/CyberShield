import React, { useState } from 'react';
import { X, Shield, Mail, User, CheckCircle2, AlertCircle, ArrowRight, Sparkles, Key } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-cyber-card border border-cyber-border rounded-xl p-6 sm:p-7 shadow-2xl space-y-5">
        {/* Close Button */}
        <button
          onClick={() => {
            playSound('pop');
            onClose();
          }}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-cyber-surface hover:bg-cyber-surface/80 text-cyber-dim hover:text-cyber-light border border-cyber-border transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-cyber-border pb-3.5">
          <div className="w-9 h-9 rounded-lg bg-sec-blue/10 border border-sec-blue/20 flex items-center justify-center text-sec-blue shadow-xs">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-sec-blue uppercase tracking-wider block">
              CYBERSHIELD DEFENSE ID
            </span>
            <h3 className="text-base sm:text-lg font-display font-extrabold text-cyber-light">
              {mode === 'login' && 'ACCESS DEFENDER CONSOLE'}
              {mode === 'signup' && 'ENROLL NEW CYBER DEFENDER'}
              {mode === 'verify' && 'EMAIL VERIFICATION'}
            </h3>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        {mode !== 'verify' && (
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-cyber-surface border border-cyber-border font-mono text-xs">
            <button
              onClick={() => {
                playSound('pop');
                setMode('login');
                setErrorMessage(null);
              }}
              className={`py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-sec-blue text-white shadow-xs'
                  : 'text-cyber-muted hover:text-cyber-light'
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
              className={`py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-sec-blue text-white shadow-xs'
                  : 'text-cyber-muted hover:text-cyber-light'
              }`}
            >
              CREATE ACCOUNT
            </button>
          </div>
        )}

        {/* Error / Success Alerts */}
        {errorMessage && (
          <div className="p-3 rounded-lg bg-sec-red/10 border border-sec-red/30 text-sec-red text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-sec-red" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-lg bg-sec-green/10 border border-sec-green/30 text-sec-green text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-sec-green" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Form Container */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sec-blue" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="defender@cybershield.dev"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs text-cyber-light placeholder-cyber-dim focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-sec-blue" /> Security Passphrase
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs text-cyber-light placeholder-cyber-dim focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white font-display font-extrabold text-xs tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              <span>{isLoading ? 'AUTHENTICATING...' : 'ACCESS DASHBOARD'}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </form>
        )}

        {mode === 'signup' && (
          <form onSubmit={handleSignup} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-sec-blue" /> Defender Handle / Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="CyberSentinel_42"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs text-cyber-light placeholder-cyber-dim focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sec-blue" /> Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="newdefender@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs text-cyber-light placeholder-cyber-dim focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-sec-blue" /> Master Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg bg-cyber-surface border border-cyber-border focus:border-sec-blue text-xs text-cyber-light placeholder-cyber-dim focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg bg-sec-green hover:bg-emerald-600 text-white font-display font-extrabold text-xs tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              <span>{isLoading ? 'INITIALIZING PROFILE...' : 'ENROLL AS DEFENDER'}</span>
              <Sparkles className="w-4 h-4 text-white" />
            </button>
          </form>
        )}

        {mode === 'verify' && (
          <form onSubmit={handleVerify} className="space-y-3.5">
            <p className="text-xs text-cyber-muted font-sans leading-relaxed">
              We sent a 4-digit verification code to <strong className="text-sec-blue">{email}</strong>. Enter the digits below to activate your defender status:
            </p>

            <div className="space-y-1">
              <label className="text-xs font-mono text-cyber-muted">4-Digit Security PIN</label>
              <input
                type="text"
                maxLength={6}
                required
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="1234"
                className="w-full px-4 py-2.5 rounded-lg bg-cyber-surface border border-sec-blue/50 text-center text-lg tracking-widest text-sec-blue font-mono focus:outline-none"
              />
              <span className="text-[10px] font-mono text-cyber-dim text-center block pt-0.5">
                (Demo mode: enter any 4 digits such as 1234)
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg bg-sec-blue hover:bg-blue-600 text-white font-display font-extrabold text-xs tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{isLoading ? 'VERIFYING...' : 'CONFIRM DEFENDER ACCESS'}</span>
              <CheckCircle2 className="w-4 h-4 text-white" />
            </button>
          </form>
        )}

        {/* Footer Note */}
        <div className="text-[10px] font-mono text-cyber-dim text-center border-t border-cyber-border pt-3">
          🔒 Zero-Data Privacy Architecture &bull; Client-side security model
        </div>
      </div>
    </div>
  );
};

