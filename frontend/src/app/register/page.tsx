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
  User,
  Building2,
  ShieldCheck,
  Stethoscope,
  Phone,
  ArrowRight,
  CheckCircle2,
  Heart,
} from 'lucide-react';
import type { UserRole } from '@/types/auth';

const roles: {
  value: UserRole;
  label: string;
  desc: string;
  icon: React.ElementType;
  color: string;
}[] = [
  {
    value: 'hospital_admin',
    label: 'Hospital Admin',
    desc: 'Full access — approve/reject donors & recipients, manage blockchain records',
    icon: ShieldCheck,
    color: '#0ea5e9',
  },
  {
    value: 'doctor',
    label: 'Doctor / Transplant Coordinator',
    desc: 'View-only access — review cases and add clinical notes',
    icon: Stethoscope,
    color: '#8b5cf6',
  },
];

const perks = [
  'Instant blockchain verification for all records',
  'AI-powered donor-recipient matching',
  'Real-time organ transit telemetry',
  'Multi-hospital network visibility',
];

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('doctor');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !password || !confirmPassword || !hospitalName) {
      toast.error('Please fill in all fields');
      return;
    }

    const nameRegex = /^[a-zA-Z\s.]+$/;
    if (!nameRegex.test(fullName.trim())) {
      toast.error('Full Name can only contain letters, spaces, and periods');
      return;
    }

    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.(com|org|net|edu|gov|co|io|in|co\.in|org\.in|ac\.in|gov\.in|net\.in)$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid professional email address');
      return;
    }

    const phoneRegex = /^[+]?[0-9\s\-()]{7,20}$/;
    if (!phoneRegex.test(phone.trim())) {
      toast.error('Please enter a valid phone number');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
          hospital_name: hospitalName,
          phone_number: phone,
        },
      },
    });
    if (error) {
      setLoading(false);
      toast.error(error.message);
    } else {
      localStorage.setItem('saved_login_password', password);
      toast.success('Account created! Redirecting to dashboard…');
      window.location.href = '/hospital-dashboard';
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#f8fafc' }}>
      {/* ── Left Panel ── */}
      <div
        className="hidden lg:flex lg:w-[50%] flex-col justify-between p-12 relative overflow-hidden"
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
          className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-[-60px] left-[-60px] w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)',
            filter: 'blur(60px)',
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
              <Activity size={20} style={{ color: '#c084fc' }} />
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#c084fc' }}>Chain</span>
            </span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(139,92,246,0.15)',
                color: '#c084fc',
                border: '1px solid rgba(139,92,246,0.25)',
              }}
            >
              <Heart size={11} />
              Join India&apos;s Premier Organ Network
            </div>
            <h2
              className="text-3xl font-extrabold leading-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Help save lives
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #c084fc, #7dd3fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                starting today
              </span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '380px' }}
            >
              Connect your hospital to the OrganChain network and gain access to a secure,
              AI-powered organ management platform.
            </p>
          </div>

          {/* Features list */}
          <div className="space-y-3">
            {perks.map((p) => (
              <div key={p} className="flex items-center gap-3">
                <CheckCircle2 size={15} style={{ color: '#34d399', flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {p}
                </span>
              </div>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Organs Matched', value: '2,847', color: '#f43f5e' },
              { label: 'Hospitals Connected', value: '134+', color: '#0ea5e9' },
              { label: 'Lives Saved', value: '1,923', color: '#10b981' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-3.5 space-y-1"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <p className="text-lg font-bold" style={{ color: '#ffffff' }}>
                  {s.value}
                </p>
                <p
                  className="text-[11px] leading-tight"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <blockquote
            className="text-xs italic mb-2"
            style={{
              color: 'rgba(255,255,255,0.35)',
              borderLeft: '2px solid rgba(192,132,252,0.4)',
              paddingLeft: '12px',
            }}
          >
            &quot;Organ donation is the gift of life. Technology makes it possible at scale.&quot;
          </blockquote>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold hover:opacity-80"
              style={{ color: '#c084fc' }}
            >
              Sign in here →
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right Panel / Form ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 relative overflow-y-auto">
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[480px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex flex-col items-center mb-6">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
              style={{
                background: 'linear-gradient(135deg, rgba(14,165,233,0.12), rgba(139,92,246,0.12))',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
            >
              <Activity size={22} style={{ color: '#8b5cf6' }} />
            </div>
            <h1
              className="text-2xl font-extrabold"
              style={{ color: '#09090b', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#8b5cf6' }}>Chain</span>
            </h1>
          </div>

          {/* Header */}
          <div className="mb-6">
            <h2
              className="text-2xl font-extrabold"
              style={{ color: '#09090b', letterSpacing: '-0.03em' }}
            >
              Create your account
            </h2>
            <p className="text-sm mt-1" style={{ color: '#71717a' }}>
              Fill in your hospital details and select your role
            </p>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl p-7 space-y-5"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.07)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}
          >
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Name + Hospital in a grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Ananya Krishnan"
                      className="input-field pl-10"
                      style={{ background: '#fafafa' }}
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Hospital Name
                  </label>
                  <div className="relative">
                    <Building2
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-hospital"
                      type="text"
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      placeholder="Apollo Hospitals"
                      className="input-field pl-10"
                      style={{ background: '#fafafa' }}
                    />
                  </div>
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Work Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-email"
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
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="input-field pl-10"
                      style={{ background: '#fafafa' }}
                    />
                  </div>
                </div>
              </div>

              {/* Password + Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      className="input-field pl-10 pr-10"
                      style={{ background: '#fafafa' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={14}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2"
                      style={{ color: '#a1a1aa' }}
                    />
                    <input
                      id="register-confirm-password"
                      name="confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      className="input-field pl-10"
                      style={{ background: '#fafafa' }}
                    />
                  </div>
                </div>
              </div>

              {/* Role selector */}
              <div>
                <label className="block text-xs font-semibold mb-2" style={{ color: '#3f3f46' }}>
                  Your Role
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const selected = role === r.value;
                    return (
                      <button
                        key={r.value}
                        id={`role-${r.value}`}
                        type="button"
                        onClick={() => setRole(r.value)}
                        className="flex items-start gap-3 p-3.5 rounded-xl text-left transition-all duration-200"
                        style={{
                          border: selected
                            ? `1.5px solid ${r.color}`
                            : '1.5px solid rgba(0,0,0,0.08)',
                          background: selected ? `${r.color}08` : '#fafafa',
                          boxShadow: selected ? `0 0 0 3px ${r.color}15` : 'none',
                        }}
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{
                            background: selected ? `${r.color}15` : 'rgba(0,0,0,0.04)',
                            border: `1px solid ${selected ? r.color + '30' : 'rgba(0,0,0,0.08)'}`,
                          }}
                        >
                          <Icon size={15} style={{ color: selected ? r.color : '#a1a1aa' }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-semibold leading-none mb-1"
                            style={{ color: selected ? r.color : '#09090b' }}
                          >
                            {r.label}
                          </p>
                          <p className="text-xs leading-snug" style={{ color: '#71717a' }}>
                            {r.desc}
                          </p>
                        </div>
                        <div
                          className="flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center mt-1"
                          style={{ borderColor: selected ? r.color : '#d4d4d8' }}
                        >
                          {selected && (
                            <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <button
                id="register-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
                style={{
                  background: loading
                    ? 'rgba(139,92,246,0.5)'
                    : 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                  color: '#ffffff',
                  boxShadow: loading ? 'none' : '0 4px 20px rgba(139,92,246,0.3)',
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
                    Creating account…
                  </>
                ) : (
                  <>
                    Create Account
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
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-bold hover:opacity-80"
                style={{ color: '#0ea5e9' }}
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Donor / Recipient links */}
          <div
            className="mt-5 rounded-xl p-4 text-center"
            style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            <p className="text-xs mb-2.5 font-medium" style={{ color: '#71717a' }}>
              Are you an organ donor or recipient candidate?
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/register/donor"
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  color: '#059669',
                  border: '1px solid rgba(16,185,129,0.2)',
                }}
              >
                🫀 Register as Donor
              </Link>
              <Link
                href="/register/recipient"
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                style={{
                  background: 'rgba(244,63,94,0.08)',
                  color: '#e11d48',
                  border: '1px solid rgba(244,63,94,0.15)',
                }}
              >
                🏥 Register as Recipient
              </Link>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-4 flex items-center justify-center gap-3 flex-wrap">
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
