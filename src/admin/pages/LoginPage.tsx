import React, { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LoginPageProps {
  onSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSuccess }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please provide both authorized email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      onSuccess();
    } else {
      setErrorMessage(result.error || 'Authentication failed. Please verify your credentials.');
    }
  };

  const fillQuickDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-brandCharcoal flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Editorial Burgundy Backdrops */}
      <div className="absolute inset-0 bg-gradient-to-tr from-burgundy-deep/80 via-brandCharcoal to-brandDark opacity-90" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-burgundy/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-beige/10 blur-3xl" />

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand Header */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border border-beige/40 shadow-xl mb-4 bg-burgundy-deep">
            <img 
              src="/images/rangmahal-logo.png" 
              alt="Rangmahal by Shantam Official Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl tracking-widest text-white uppercase">
            Rangmahal
          </h1>
          <p className="text-xs tracking-ultra uppercase text-beige/80 mt-0.5 font-medium">
            by Shantam • Management Atelier
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] text-beige font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-beige" />
            <span>Secure Enterprise CMS</span>
          </div>
        </div>

        {/* Login Form Container */}
        <div className="mt-8 bg-offwhite p-8 sm:p-10 shadow-2xl border border-burgundy/20">
          <div className="mb-6">
            <h2 className="font-display text-xl text-brandDark">Administrator Portal</h2>
            <p className="text-xs text-brandMuted mt-1">
              Authorized access only. All authentication attempts are logged for audit compliance.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-6 p-3.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                Authorized Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@rangmahalbyshantam.com"
                  autoComplete="email"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-white border border-burgundy/20 text-sm text-brandDark focus:outline-none focus:ring-1 focus:ring-burgundy focus:border-burgundy"
                />
                <Mail className="w-4 h-4 text-brandMuted absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brandDark mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full pl-10 pr-11 py-3 bg-white border border-burgundy/20 text-sm text-brandDark focus:outline-none focus:ring-1 focus:ring-burgundy focus:border-burgundy"
                />
                <Lock className="w-4 h-4 text-brandMuted absolute left-3.5 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-3.5 text-brandMuted hover:text-burgundy transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-burgundy hover:bg-burgundy-dark text-beige font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-70 mt-2"
            >
              <span>{isSubmitting ? 'Verifying Credentials...' : 'Authenticate & Enter'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Role Tester Panel for Client / QA Verification */}
          <div className="mt-8 pt-6 border-t border-burgundy/10">
            <span className="text-[10px] uppercase font-mono tracking-wider text-brandMuted block mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-burgundy" />
              <span>Verified System Accounts (Click to test roles):</span>
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => fillQuickDemo('admin@rangmahalbyshantam.com', 'Rangmahal@Admin2026')}
                className="p-2 bg-beige-light border border-burgundy/15 text-brandDark text-left hover:border-burgundy transition-all"
              >
                <span className="font-semibold block text-burgundy">Super Admin</span>
                <span className="text-[10px] text-brandMuted">Full CMS & Settings</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('content@rangmahalbyshantam.com', 'Content@Rangmahal2026')}
                className="p-2 bg-beige-light border border-burgundy/15 text-brandDark text-left hover:border-burgundy transition-all"
              >
                <span className="font-semibold block text-burgundy">Content Manager</span>
                <span className="text-[10px] text-brandMuted">Projects & Story</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('enquiry@rangmahalbyshantam.com', 'Enquiry@Rangmahal2026')}
                className="p-2 bg-beige-light border border-burgundy/15 text-brandDark text-left hover:border-burgundy transition-all"
              >
                <span className="font-semibold block text-burgundy">Enquiry Manager</span>
                <span className="text-[10px] text-brandMuted">Leads & Follow-ups</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('media@rangmahalbyshantam.com', 'Media@Rangmahal2026')}
                className="p-2 bg-beige-light border border-burgundy/15 text-brandDark text-left hover:border-burgundy transition-all"
              >
                <span className="font-semibold block text-burgundy">Media Manager</span>
                <span className="text-[10px] text-brandMuted">Uploads & Assets</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-xs text-brandMuted hover:text-burgundy transition-colors inline-flex items-center gap-1"
            >
              <span>← Return to Public Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
