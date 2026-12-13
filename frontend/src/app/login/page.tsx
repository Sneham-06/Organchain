'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import {
  Activity,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Shield,
  Heart,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

const stats = [
  { label: 'Organs Matched', value: '2,847', icon: Heart, color: '#f43f5e' },
  { label: 'Hospitals Connected', value: '134', icon: Building2, color: '#0ea5e9' },
  { label: 'Lives Saved', value: '1,923', icon: Users, color: '#10b981' },
];

const features = [
  'Blockchain-secured organ registry',
  'AI-powered compatibility matching',
  'Real-time cold-chain tracking',
  'HIPAA & GDPR compliant',
];

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoading(false);
      toast.error(error.message);
    } else {
      localStorage.setItem('saved_login_password', password);
      toast.success('Welcome back! Redirecting…');
      window.location.href = '/hospital-dashboard';
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#f8fafc' }}>
      {/* ── Left Panel ── */}
      <div
        className="hidden lg:flex lg:w-[52%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #0f0c29, #1a1040, #0d1b3e)',
        }}
      >
        {/* Background photo — balanced visibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url(/login-panel-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%',
            opacity: 0.38,
          }}
        />
        {/* Balanced overlay — dark enough for text, light enough to see the heart */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(160deg, rgba(10,6,40,0.68) 0%, rgba(15,12,41,0.45) 50%, rgba(13,27,62,0.72) 100%)',
          }}
        />
        {/* Animated orbs */}
        <div
          className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-[-60px] right-[-60px] w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group transition-opacity hover:opacity-85"
            title="Back to OrganChain Home"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(14,165,233,0.3), rgba(139,92,246,0.3))',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <Activity size={20} style={{ color: '#7dd3fc' }} />
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#7dd3fc' }}>Chain</span>
            </span>
          </Link>
        </div>

        {/* Main content */}
        <div className="relative z-10 space-y-10">
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(14,165,233,0.15)',
                color: '#7dd3fc',
                border: '1px solid rgba(14,165,233,0.25)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Trusted by 134+ hospitals across India
            </div>

            <h2
              className="text-4xl font-extrabold leading-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Every second counts
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #7dd3fc, #c084fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                in organ donation
              </span>
            </h2>

            <p
              className="text-base leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '380px' }}
            >
              The blockchain-powered platform that secures organ registries, matches donors to
              recipients with AI, and tracks every transfer in real time.
            </p>
          </div>

          {/* Features list */}
          <div className="space-y-3">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <CheckCircle2 size={16} style={{ color: '#34d399', flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {f}
                </span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl p-4 space-y-2"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: `${s.color}20`, border: `1px solid ${s.color}30` }}
                  >
                    <Icon size={14} style={{ color: s.color }} />
                  </div>
                  <p className="text-xl font-bold" style={{ color: '#ffffff' }}>
                    {s.value}
                  </p>
                  <p className="text-xs leading-tight" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {s.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <blockquote
            className="text-sm italic"
            style={{
              color: 'rgba(255,255,255,0.35)',
              borderLeft: '2px solid rgba(14,165,233,0.4)',
              paddingLeft: '12px',
            }}
          >
            &quot;Organ donation is the gift of life. Technology makes it possible at scale.&quot;
          </blockquote>
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">
        {/* Subtle background */}
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

        {/* Back to home link — top left */}
        <div className="absolute top-5 left-6 z-20">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-semibold transition-all hover:opacity-70 group"
            style={{ color: '#71717a' }}
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to home
          </Link>
        </div>

        <div className="relative z-10 w-full max-w-[400px]">
          {/* Mobile logo */}
          <Link
            href="/"
            className="lg:hidden flex flex-col items-center mb-8 group transition-opacity hover:opacity-85"
            title="Back to OrganChain Home"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
              style={{
                background: 'linear-gradient(135deg, rgba(14,165,233,0.12), rgba(139,92,246,0.12))',
                border: '1px solid rgba(14,165,233,0.2)',
              }}
            >
              <Activity size={22} style={{ color: '#0ea5e9' }} />
            </div>
            <h1
              className="text-2xl font-extrabold"
              style={{ color: '#09090b', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#0ea5e9' }}>Chain</span>
            </h1>
          </Link>

          {/* Form header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={13} style={{ color: '#0ea5e9' }} />
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: '#0ea5e9' }}
              >
                Secure Access
              </span>
            </div>
            <h2
              className="text-3xl font-extrabold"
              style={{ color: '#09090b', letterSpacing: '-0.03em' }}
            >
              Welcome back
            </h2>
            <p className="text-sm mt-1.5" style={{ color: '#71717a' }}>
              Sign in to your hospital dashboard
            </p>
          </div>

          {/* Form card */}
          <div
            className="rounded-2xl p-7 space-y-5"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.07)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
            }}
          >
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#3f3f46' }}>
                  Work Email
                </label>
                <div className="relative">
                  <Mail
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: '#a1a1aa' }}
                  />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@hospital.com"
                    className="input-field pl-10"
                    style={{ background: '#fafafa' }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold" style={{ color: '#3f3f46' }}>
                    Password
                  </label>
                  <span className="text-xs" style={{ color: '#a1a1aa' }}>
                    Forgot password? Contact admin
                  </span>
                </div>
                <div className="relative">
                  <Lock
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: '#a1a1aa' }}
                  />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-10 pr-10"
                    style={{ background: '#fafafa' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors hover:opacity-70"
                    style={{ color: '#a1a1aa' }}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 mt-1"
                style={{
                  background: loading
                    ? 'rgba(14,165,233,0.5)'
                    : 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                  color: '#ffffff',
                  boxShadow: loading ? 'none' : '0 4px 20px rgba(14,165,233,0.35)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />
              <span className="text-xs" style={{ color: '#d4d4d8' }}>
                or
              </span>
              <div className="flex-1 h-px" style={{ background: 'rgba(0,0,0,0.06)' }} />
            </div>

            <p className="text-center text-sm" style={{ color: '#71717a' }}>
              New to OrganChain?{' '}
              <Link
                href="/register"
                className="font-bold transition-colors hover:opacity-80"
                style={{ color: '#0ea5e9' }}
              >
                Create account
              </Link>
            </p>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
            {['🔒 Supabase Auth', '⛓ Blockchain Secured', '🛡 HIPAA Compliant'].map((badge) => (
              <span
                key={badge}
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{
                  background: 'rgba(0,0,0,0.04)',
                  color: '#a1a1aa',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                {badge}
              </span>
            ))}
          </div>

          <p className="text-center text-xs mt-4" style={{ color: '#d4d4d8' }}>
            OrganChain v1.0 · Hospital Portal
          </p>
        </div>
      </div>
    </div>
  );
}
