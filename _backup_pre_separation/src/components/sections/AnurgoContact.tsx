import React, { useState } from 'react';
import { 
  Send, 
  Sparkles, 
  MessageSquare, 
  Mail, 
  Check, 
  Copy, 
  ExternalLink, 
  CheckCircle2, 
  Phone, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FadeIn } from '../common/FadeIn';
import { ANURGO_BRAND } from '../../data/anurgoData';

interface AnurgoContactProps {
  initialServiceOrProject?: string;
}

export const AnurgoContact: React.FC<AnurgoContactProps> = ({ initialServiceOrProject }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    businessName: '',
    phone: '',
    projectType: '3D Website',
    budget: 'Not decided yet',
    timeline: '2–4 Weeks',
    details: initialServiceOrProject ? `Interested in discussing: ${initialServiceOrProject}` : '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please enter your name';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) errs.email = 'Please enter a valid email address';
    if (!formData.businessName.trim()) errs.businessName = 'Please enter your business or project name';
    if (!formData.details.trim()) errs.details = 'Please briefly describe what you want to build';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#FF5400', '#FF7A00', '#FFAA00', '#FFFFFF', '#D7E2EA'],
      });
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(ANURGO_BRAND.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      businessName: '',
      phone: '',
      projectType: '3D Website',
      budget: 'Not decided yet',
      timeline: '2–4 Weeks',
      details: '',
    });
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-[#0C0C0C] border-t border-[#D7E2EA]/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <FadeIn delay={0} y={20}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#D7E2EA]/20 text-[10px] sm:text-xs font-mono text-orange-400 uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Initiate Project</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} y={30}>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none text-center"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 90px)' }}
            >
              READY TO CREATE <br />
              <span className="text-orange-500">SOMETHING UNFORGETTABLE?</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={20}>
            <p className="text-[#D7E2EA]/75 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-sans">
              Have an idea, a brand or a project that deserves a better digital experience? Let&apos;s build it.
            </p>
          </FadeIn>
        </div>

        {/* Split Container: Direct Channels & Project Brief Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Professional Trust */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn delay={0.25} y={30} className="p-7 sm:p-8 rounded-[36px] bg-[#121212] border border-[#D7E2EA]/15 space-y-6 shadow-xl">
              <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
                <MessageSquare className="w-5 h-5 text-orange-400" />
                <span>Direct Channels</span>
              </h3>

              <div className="space-y-3">
                {/* WhatsApp Direct */}
                <a
                  href={ANURGO_BRAND.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#181818] hover:bg-[#202020] border border-emerald-500/30 hover:border-emerald-400 text-[#D7E2EA] transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-emerald-300">
                        Chat on WhatsApp
                      </div>
                      <div className="text-xs text-[#D7E2EA]/60">Direct conversation with Anurag</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
                </a>

                {/* Email Direct */}
                <div className="p-4 rounded-2xl bg-[#181818] border border-[#D7E2EA]/15 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 truncate">
                    <div className="p-2.5 rounded-xl bg-orange-500/15 text-orange-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-bold text-white">Direct Email</div>
                      <div className="text-xs font-mono text-[#D7E2EA]/80 truncate">
                        {ANURGO_BRAND.email}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-xl bg-[#242424] hover:bg-[#2F2F2F] text-[#D7E2EA] border border-[#D7E2EA]/20 text-xs font-mono transition-all flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* LinkedIn Profile */}
                <a
                  href={ANURGO_BRAND.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#181818] hover:bg-[#202020] border border-[#D7E2EA]/15 text-[#D7E2EA] transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-sky-300">
                        Connect on LinkedIn
                      </div>
                      <div className="text-xs text-[#D7E2EA]/60">Anurag Chauhan • ANURGO</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white transition-colors" />
                </a>

                {/* Fiverr Direct */}
                <a
                  href={ANURGO_BRAND.fiverr}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#181818] hover:bg-[#202020] border border-emerald-500/25 hover:border-emerald-400 text-[#D7E2EA] transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold font-mono text-sm flex items-center justify-center">
                      fi
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-emerald-300">
                        Hire on Fiverr
                      </div>
                      <div className="text-xs text-[#D7E2EA]/60">Custom 3D & Web Studio Gigs</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-400/70 group-hover:text-emerald-300 transition-colors" />
                </a>
              </div>

              {/* Trust Pillars */}
              <div className="pt-4 border-t border-[#D7E2EA]/10 space-y-2 text-xs text-[#D7E2EA]/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Bespoke Projects • 100% Code & Asset Ownership</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Project Brief Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.35} y={30} className="p-6 sm:p-10 rounded-[36px] sm:rounded-[44px] bg-[#121212] border-2 border-[#D7E2EA]/20 shadow-2xl space-y-6">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black uppercase text-white tracking-tight">MESSAGE RECEIVED.</h4>
                  <p className="text-sm text-[#D7E2EA]/85 max-w-md mx-auto font-medium">
                    THANK YOU. I&apos;LL GET BACK TO YOU SOON.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#1F1F1F] border border-[#D7E2EA]/30 text-xs font-mono text-[#D7E2EA] hover:bg-[#282828] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black uppercase tracking-tight text-white">
                      Project Brief
                    </h3>
                    <p className="text-xs text-[#D7E2EA]/60 font-sans">
                      Fill out the details below to discuss your project scope and direction.
                    </p>
                  </div>

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border ${
                          errors.fullName ? 'border-rose-500' : 'border-[#D7E2EA]/20'
                        } text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-orange-500 transition-colors`}
                      />
                      {errors.fullName && (
                        <span className="text-[11px] text-rose-400">{errors.fullName}</span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className={`w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border ${
                          errors.email ? 'border-rose-500' : 'border-[#D7E2EA]/20'
                        } text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-orange-500 transition-colors`}
                      />
                      {errors.email && (
                        <span className="text-[11px] text-rose-400">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Business Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Business / Project Name *
                      </label>
                      <input
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="Brand or studio name"
                        className={`w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border ${
                          errors.businessName ? 'border-rose-500' : 'border-[#D7E2EA]/20'
                        } text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-orange-500 transition-colors`}
                      />
                      {errors.businessName && (
                        <span className="text-[11px] text-rose-400">{errors.businessName}</span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 / International number"
                        className="w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border border-[#D7E2EA]/20 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Project Type & Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Project Type *
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border border-[#D7E2EA]/20 text-sm text-[#D7E2EA] focus:outline-none focus:border-orange-500 transition-colors cursor-pointer font-sans"
                      >
                        <option value="Web Design">Web Design</option>
                        <option value="3D Website">3D Website</option>
                        <option value="Creative Development">Creative Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Branding">Branding</option>
                        <option value="Motion Design">Motion Design</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                        Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border border-[#D7E2EA]/20 text-sm text-[#D7E2EA] focus:outline-none focus:border-orange-500 transition-colors cursor-pointer font-sans"
                      >
                        <option value="Not decided yet">Not decided yet</option>
                        <option value="₹10K – ₹25K">₹10K – ₹25K</option>
                        <option value="₹25K – ₹50K">₹25K – ₹50K</option>
                        <option value="₹50K – ₹1L">₹50K – ₹1L</option>
                        <option value="₹1L+">₹1L+</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Preferred Timeline */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                      Preferred Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border border-[#D7E2EA]/20 text-sm text-[#D7E2EA] focus:outline-none focus:border-orange-500 transition-colors cursor-pointer font-sans"
                    >
                      <option value="1–2 Weeks">1–2 Weeks (Fast-track)</option>
                      <option value="2–4 Weeks">2–4 Weeks (Standard)</option>
                      <option value="1–2 Months">1–2 Months (Complex)</option>
                      <option value="Flexible">Flexible Timeline</option>
                    </select>
                  </div>

                  {/* Row 5: Project Description */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[#D7E2EA] uppercase tracking-wider">
                      Project Description *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Tell me about what you want to build, target audience, reference sites, or specific features..."
                      className={`w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border ${
                        errors.details ? 'border-rose-500' : 'border-[#D7E2EA]/20'
                      } text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-orange-500 transition-colors font-sans`}
                    />
                    {errors.details && (
                      <span className="text-[11px] text-rose-400">{errors.details}</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-black font-black text-sm sm:text-base font-mono uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-98 cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,84,0,0.35)]"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING BRIEF...</span>
                      ) : (
                        <>
                          <span>LET&apos;S BUILD</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnurgoContact;
