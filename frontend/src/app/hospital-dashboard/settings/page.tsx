'use client';
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useDashboard } from '@/context/DashboardContext';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import {
  Settings,
  User,
  Bell,
  Shield,
  Database,
  RefreshCw,
  CheckCircle,
  Globe,
  Lock,
  Hospital,
  Phone,
  Save,
  Eye,
  EyeOff,
  Zap,
  Brain,
  KeyRound,
  AlertCircle,
  Mail,
  ChevronRight,
} from 'lucide-react';

// ── Helpers ─────────────────────────────────────────────────
function SettingRow({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex items-start justify-between py-4 border-b last:border-0 gap-4"
      style={{ borderColor: 'rgba(0,0,0,0.05)' }}
    >
      <div className="flex-1">
        <p className="text-sm font-semibold" style={{ color: '#18181b' }}>
          {label}
        </p>
        {description && (
          <p className="text-xs mt-0.5" style={{ color: '#71717a' }}>
            {description}
          </p>
        )}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
      style={{ background: checked ? '#8b5cf6' : 'rgba(0,0,0,0.12)' }}
    >
      <span
        className="inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: checked ? 'translateX(1.4rem)' : 'translateX(0.2rem)' }}
      />
    </button>
  );
}

function SectionCard({
  title,
  icon: Icon,
  iconColor,
  children,
}: {
  title: string;
  icon: any;
  iconColor: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: '#ffffff',
        border: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
      }}
    >
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', background: 'rgba(0,0,0,0.01)' }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${iconColor}15`, border: `1px solid ${iconColor}30` }}
        >
          <Icon size={16} style={{ color: iconColor }} />
        </div>
        <h2 className="text-sm font-bold" style={{ color: '#09090b' }}>
          {title}
        </h2>
      </div>
      <div className="px-5">{children}</div>
    </div>
  );
}

function ReadOnlyField({ value, icon: Icon }: { value: string; icon?: any }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium"
      style={{
        background: 'rgba(0,0,0,0.03)',
        border: '1px solid rgba(0,0,0,0.07)',
        color: '#52525b',
        minWidth: '200px',
      }}
    >
      {Icon && <Icon size={13} style={{ color: '#a1a1aa', flexShrink: 0 }} />}
      <span className="truncate">{value || '—'}</span>
    </div>
  );
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
  name,
  id,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  name?: string;
  id?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative w-full sm:w-64">
      <input
        id={id}
        name={name}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? '••••••••'}
        className="input-field text-xs pr-9 w-full"
        autoComplete={autoComplete}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
        title={show ? 'Hide password' : 'Show password'}
      >
        {show ? <EyeOff size={13} /> : <Eye size={13} />}
      </button>
    </div>
  );
}

function PasswordStrengthBar({ password }: { password: string }) {
  if (!password) return null;
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', '#fb7185', '#fbbf24', '#34d399', '#22d3ee'];
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: i <= score ? colors[score] : 'rgba(0,0,0,0.08)' }}
          />
        ))}
      </div>
      <p className="text-xs font-semibold" style={{ color: colors[score] }}>
        {labels[score]}
      </p>
    </div>
  );
}

// ── Main ────────────────────────────────────────────────────
export default function SettingsPage() {
  const { profile, user, signOut } = useAuth();
  const { demoMode, dataError, loadData } = useDashboard();
  const supabase = createClient();

  // Profile — auto-populated from auth session
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  // Pre-fill fields once auth data loads
  useEffect(() => {
    if (profile?.full_name) setFullName(profile.full_name);
    // Phone from profile database column or fallback to Supabase user metadata
    const phoneVal =
      profile?.phone_number ??
      (user?.user_metadata?.phone_number as string) ??
      (user?.user_metadata?.phone as string) ??
      '';
    setPhone(phoneVal);
  }, [profile, user]);

  // Password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('saved_login_password');
    if (saved) {
      setCurrentPassword(saved);
    }
  }, []);

  // Notifications
  const [notifDonorApproval, setNotifDonorApproval] = useState(true);
  const [notifAiMatch, setNotifAiMatch] = useState(true);
  const [notifBlockchain, setNotifBlockchain] = useState(false);
  const [notifCritical, setNotifCritical] = useState(true);

  // Display
  const [compactMode, setCompactMode] = useState(false);
  const [showBlockHeight, setShowBlockHeight] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // Security
  const [showApiKey, setShowApiKey] = useState(false);

  // Derived
  const loginEmail = user?.email ?? '—';
  const hospitalName = profile?.hospital_name ?? '—';
  const roleName = profile?.role === 'hospital_admin' ? 'Hospital Admin' : 'Doctor';
  const initials = (profile?.full_name ?? 'U')
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';

  // Save profile changes
  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      await supabase.auth.updateUser({ data: { full_name: fullName, phone_number: phone, phone } });
      await supabase
        .from('profiles')
        .update({ full_name: fullName, phone_number: phone })
        .eq('id', profile?.id ?? '');
      setProfileSaved(true);
      toast.success('Profile updated! ✅');
      setTimeout(() => setProfileSaved(false), 2500);
    } catch (err: any) {
      toast.error(err.message ?? 'Update failed');
    } finally {
      setSavingProfile(false);
    }
  };

  // Change password
  const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;
  const passwordMismatch = confirmPassword.length > 0 && newPassword !== confirmPassword;

  const handleSendResetEmail = async () => {
    if (!user?.email) return toast.error('No login email found');
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) throw error;
      toast.success(`Password reset link sent to ${user.email}! 📧`);
    } catch (err: any) {
      toast.error(err.message ?? 'Failed to send reset email');
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword) return toast.error('Enter your current password');
    if (!newPassword) return toast.error('Enter a new password');
    if (newPassword.length < 8) return toast.error('Password must be at least 8 characters');
    if (newPassword !== confirmPassword) return toast.error('Passwords do not match!');
    setSavingPassword(true);
    try {
      // Verify current password by signing in
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user?.email ?? '',
        password: currentPassword,
      });
      if (verifyError) {
        throw new Error('Incorrect current password');
      }

      // Update to new password
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) throw updateError;
      localStorage.setItem('saved_login_password', newPassword);
      toast.success('Password changed successfully! 🔐');
      setCurrentPassword(newPassword);
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      toast.error(err.message ?? 'Failed to change password');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}
        >
          <Settings size={20} style={{ color: '#8b5cf6' }} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
            Settings
          </h1>
          <p className="text-xs" style={{ color: '#71717a' }}>
            Your account details are pre-loaded from your login session
          </p>
        </div>
      </div>

      {/* Profile card */}
      <div
        className="rounded-2xl p-5 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg,rgba(139,92,246,0.06) 0%,rgba(34,211,238,0.04) 100%)',
          border: '1px solid rgba(139,92,246,0.15)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg,#00d4ff,#a855f7)',
              boxShadow: '0 0 20px rgba(0,212,255,0.3)',
            }}
          >
            <span style={{ color: '#fff' }}>{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-lg font-bold truncate" style={{ color: '#09090b' }}>
              {profile?.full_name ?? '—'}
            </p>
            <p className="text-xs truncate" style={{ color: '#71717a' }}>
              {loginEmail}
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#a1a1aa' }}>
              Account created: {createdAt}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(14,165,233,0.1)',
                  color: '#0ea5e9',
                  border: '1px solid rgba(14,165,233,0.2)',
                }}
              >
                🛡 {roleName}
              </span>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: demoMode ? 'rgba(251,191,36,0.1)' : 'rgba(52,211,153,0.1)',
                  color: demoMode ? '#fbbf24' : '#34d399',
                  border: `1px solid ${demoMode ? 'rgba(251,191,36,0.2)' : 'rgba(52,211,153,0.2)'}`,
                }}
              >
                {demoMode ? '⚠ Demo Mode' : '✓ DB Connected'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── PROFILE INFORMATION ── */}
      <SectionCard title="Profile Information" icon={User} iconColor="#0ea5e9">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSaveProfile();
          }}
        >
          {/* Read-only fields from login */}
          <SettingRow
            label="Login Email"
            description="Your Supabase login email — cannot be changed here"
          >
            <ReadOnlyField value={loginEmail} icon={Mail} />
          </SettingRow>
          <SettingRow
            label="Hospital"
            description="Your registered hospital — assigned during sign-up"
          >
            <ReadOnlyField value={hospitalName} icon={Hospital} />
          </SettingRow>
          <SettingRow label="Role" description="Your access level in the system">
            <ReadOnlyField value={roleName} icon={Shield} />
          </SettingRow>

          {/* Editable fields */}
          <SettingRow
            label="Display Name"
            description="You can update the name shown in the dashboard"
          >
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-field text-xs"
              style={{ width: '210px' }}
            />
          </SettingRow>
          <SettingRow
            label="Phone Number"
            description="Contact number for urgent alerts (optional)"
          >
            <div className="relative">
              <Phone
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2"
                style={{ color: '#a1a1aa' }}
              />
              <input
                type="tel"
                name="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                className="input-field text-xs pl-8"
                style={{ width: '210px' }}
              />
            </div>
          </SettingRow>

          <div className="py-4">
            <button
              type="submit"
              disabled={savingProfile}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200 active:scale-[0.98] disabled:opacity-60"
              style={{
                background: profileSaved
                  ? 'linear-gradient(135deg,#34d399,#10b981)'
                  : 'linear-gradient(135deg,#0ea5e9,#8b5cf6)',
                boxShadow: '0 4px 12px rgba(14,165,233,0.2)',
              }}
            >
              {savingProfile ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : profileSaved ? (
                <CheckCircle size={14} />
              ) : (
                <Save size={14} />
              )}
              {savingProfile ? 'Saving…' : profileSaved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </form>
      </SectionCard>

      {/* ── CHANGE PASSWORD ── */}
      <SectionCard title="Change Password" icon={KeyRound} iconColor="#fb7185">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleChangePassword();
          }}
        >
          {/* Visually hidden username field for browser password managers */}
          <input
            type="text"
            name="username"
            value={loginEmail}
            readOnly
            autoComplete="username"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />

          <SettingRow
            label="Current Password"
            description="Enter your current login password to verify your identity"
          >
            <div>
              <PasswordInput
                id="current-password"
                name="current-password"
                value={currentPassword}
                onChange={setCurrentPassword}
                placeholder="Enter current password"
                autoComplete="current-password"
              />
            </div>
          </SettingRow>

          <SettingRow
            label="New Password"
            description="Must be at least 8 characters with uppercase & numbers"
          >
            <div>
              <PasswordInput
                id="new-password"
                name="new-password"
                value={newPassword}
                onChange={setNewPassword}
                placeholder="Enter new password"
                autoComplete="new-password"
              />
              <PasswordStrengthBar password={newPassword} />
            </div>
          </SettingRow>

          <SettingRow
            label="Confirm New Password"
            description="Re-enter your new password to confirm"
          >
            <div>
              <PasswordInput
                id="confirm-password"
                name="confirm-password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Confirm password"
                autoComplete="new-password"
              />
              {passwordsMatch && (
                <p
                  className="text-xs mt-1.5 flex items-center gap-1 font-semibold"
                  style={{ color: '#34d399' }}
                >
                  <CheckCircle size={12} /> Passwords match
                </p>
              )}
              {passwordMismatch && (
                <p
                  className="text-xs mt-1.5 flex items-center gap-1 font-semibold"
                  style={{ color: '#fb7185' }}
                >
                  <AlertCircle size={12} /> Passwords don&apos;t match
                </p>
              )}
            </div>
          </SettingRow>

          <SettingRow
            label="Forgot Current Password?"
            description="Receive a secure password reset link at your registered email address"
          >
            <button
              type="button"
              onClick={handleSendResetEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-85 cursor-pointer"
              style={{
                background: 'rgba(14,165,233,0.08)',
                color: '#0ea5e9',
                border: '1px solid rgba(14,165,233,0.2)',
              }}
            >
              <Mail size={13} />
              Send Reset Email
            </button>
          </SettingRow>

          <div className="py-4">
            <button
              type="submit"
              disabled={savingPassword || !!passwordMismatch || !newPassword || !currentPassword}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg,#fb7185,#f43f5e)',
                boxShadow: '0 4px 12px rgba(251,113,133,0.2)',
              }}
            >
              {savingPassword ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : (
                <KeyRound size={14} />
              )}
              {savingPassword ? 'Updating…' : 'Update Password'}
            </button>
          </div>
        </form>
      </SectionCard>

      {/* ── NOTIFICATIONS ── */}
      <SectionCard title="Notification Preferences" icon={Bell} iconColor="#f59e0b">
        <SettingRow
          label="Donor Approval Alerts"
          description="Get notified when a donor is verified or rejected"
        >
          <Toggle checked={notifDonorApproval} onChange={setNotifDonorApproval} />
        </SettingRow>
        <SettingRow
          label="AI Match Notifications"
          description="Notify when a new AI compatibility match is found"
        >
          <Toggle checked={notifAiMatch} onChange={setNotifAiMatch} />
        </SettingRow>
        <SettingRow
          label="Critical Urgency Alerts"
          description="Immediate alerts for critical-urgency recipients"
        >
          <Toggle checked={notifCritical} onChange={setNotifCritical} />
        </SettingRow>
        <SettingRow
          label="Blockchain Confirmations"
          description="Notify on every new block confirmation"
        >
          <Toggle checked={notifBlockchain} onChange={setNotifBlockchain} />
        </SettingRow>
      </SectionCard>

      {/* ── DISPLAY ── */}
      <SectionCard title="Display & Interface" icon={Globe} iconColor="#34d399">
        <SettingRow label="Compact Mode" description="Reduce spacing for more data density">
          <Toggle checked={compactMode} onChange={setCompactMode} />
        </SettingRow>
        <SettingRow
          label="Show Block Height"
          description="Display live blockchain block number in sidebar"
        >
          <Toggle checked={showBlockHeight} onChange={setShowBlockHeight} />
        </SettingRow>
        <SettingRow
          label="Animations & Transitions"
          description="Enable smooth micro-animations and effects"
        >
          <Toggle checked={animationsEnabled} onChange={setAnimationsEnabled} />
        </SettingRow>
      </SectionCard>

      {/* ── SYSTEM ── */}
      <SectionCard title="System & Connection" icon={Database} iconColor="#6366f1">
        <SettingRow
          label="Backend API Status"
          description="Current connection to the OrganChain backend"
        >
          <div
            className="flex items-center gap-2 text-xs font-semibold"
            style={{ color: dataError ? '#f87171' : demoMode ? '#fbbf24' : '#34d399' }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: dataError ? '#f87171' : demoMode ? '#fbbf24' : '#34d399',
                boxShadow: `0 0 6px ${dataError ? '#f87171' : demoMode ? '#fbbf24' : '#34d399'}`,
              }}
            />
            {dataError
              ? `Unavailable: ${dataError}`
              : demoMode
                ? 'Demo Mode (Offline)'
                : 'Connected'}
          </div>
        </SettingRow>
        <SettingRow
          label="Refresh Database Connection"
          description="Re-fetch all data from backend & Supabase"
        >
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{
              background: 'rgba(99,102,241,0.08)',
              color: '#6366f1',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            <RefreshCw size={13} />
            Reconnect
          </button>
        </SettingRow>
        <SettingRow label="Supabase Project" description="Database instance in use">
          <span
            className="text-xs font-mono px-2 py-1 rounded-md"
            style={{ background: 'rgba(0,0,0,0.04)', color: '#52525b' }}
          >
            mzhxjnelcoixeusnanyr
          </span>
        </SettingRow>
        <SettingRow label="Blockchain Network" description="Ethereum Sepolia testnet">
          <div
            className="flex items-center gap-2 text-xs font-semibold"
            style={{ color: '#8b5cf6' }}
          >
            <Zap size={13} />
            Sepolia Testnet
          </div>
        </SettingRow>
      </SectionCard>

      {/* ── SECURITY ── */}
      <SectionCard title="Security" icon={Shield} iconColor="#6366f1">
        <SettingRow label="Supabase Anon Key" description="Public key used by the frontend">
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-mono px-2 py-1 rounded-md"
              style={{
                background: 'rgba(0,0,0,0.04)',
                color: '#52525b',
                maxWidth: '150px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
              }}
            >
              {showApiKey ? 'sb_publishable_DORVl_94V...' : '••••••••••••••••••••'}
            </span>
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </SettingRow>
        <SettingRow
          label="Row Level Security (RLS)"
          description="All DB queries are scoped to your hospital"
        >
          <div
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: '#34d399' }}
          >
            <Lock size={13} />
            Enforced
          </div>
        </SettingRow>
        <SettingRow label="Session" description="Sign out from the current session">
          <button
            onClick={signOut}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{
              background: 'rgba(251,113,133,0.08)',
              color: '#fb7185',
              border: '1px solid rgba(251,113,133,0.2)',
            }}
          >
            Sign Out
          </button>
        </SettingRow>
      </SectionCard>

      {/* ── AI ENGINE ── */}
      <SectionCard title="AI Matching Engine" icon={Brain} iconColor="#a855f7">
        <SettingRow
          label="AI Compatibility Algorithm"
          description="Weighted: Blood 30% · Tissue 25% · Viability 20% · Urgency 15% · Wait 10%"
        >
          <span
            className="text-xs font-semibold px-2 py-1 rounded-lg"
            style={{
              background: 'rgba(168,85,247,0.08)',
              color: '#a855f7',
              border: '1px solid rgba(168,85,247,0.2)',
            }}
          >
            v2.1 Active
          </span>
        </SettingRow>
        <SettingRow
          label="Auto-Matching on Verification"
          description="Run AI match automatically when a donor is verified"
        >
          <Toggle checked={true} onChange={() => {}} />
        </SettingRow>
        <SettingRow
          label="Match Score Threshold"
          description="Minimum score to show a match result"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold" style={{ color: '#a855f7' }}>
              70%
            </span>
            <ChevronRight size={14} style={{ color: '#a1a1aa' }} />
          </div>
        </SettingRow>
      </SectionCard>
    </div>
  );
}
