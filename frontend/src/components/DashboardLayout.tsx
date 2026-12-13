'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Brain,
  Link2,
  Activity,
  BarChart3,
  Users,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  LogOut,
  Settings,
  Shield,
  Truck,
  Menu,
  CheckCircle2,
  Sun,
  Moon,
  Globe,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDashboard } from '@/context/DashboardContext';

const navItems = [
  {
    key: 'nav-dashboard',
    label: 'Hospital Dashboard',
    href: '/hospital-dashboard',
    icon: LayoutDashboard,
    badgeKey: 'pending' as const,
  },
  {
    key: 'nav-ai-matching',
    label: 'AI Matching',
    href: '/ai-matching-dashboard',
    icon: Brain,
    badgeKey: null,
  },
  {
    key: 'nav-blockchain',
    label: 'Blockchain Ledger',
    href: '/hospital-dashboard/blockchain-ledger',
    icon: Link2,
    badgeKey: null,
  },
  {
    key: 'nav-tracking',
    label: 'Organ Tracking',
    href: '/hospital-dashboard/organ-tracking',
    icon: Truck,
    badgeKey: 'verified' as const,
  },
  {
    key: 'nav-analytics',
    label: 'Analytics',
    href: '/hospital-dashboard/analytics',
    icon: BarChart3,
    badgeKey: null,
  },
  {
    key: 'nav-donors',
    label: 'Donors',
    href: '/hospital-dashboard/donors',
    icon: Users,
    badgeKey: null,
  },
  {
    key: 'nav-recipients',
    label: 'Recipients',
    href: '/hospital-dashboard/recipients',
    icon: Activity,
    badgeKey: null,
  },
  {
    key: 'nav-security',
    label: 'Security & Audit',
    href: '/hospital-dashboard/security',
    icon: Shield,
    badgeKey: null,
    adminOnly: true,
  },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { profile, role, signOut } = useAuth();
  const { searchQuery, setSearchQuery, donors, recipients } = useDashboard();

  // Sync theme status on mount and state change
  React.useEffect(() => {
    const saved = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = saved === 'dark' || (!saved && systemPrefersDark);
    setIsDark(initialDark);
    if (initialDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Compute live badge counts from real data
  const pendingDonors = donors.filter((d) => d.status === 'pending').length;
  const pendingRecipients = recipients.filter((r) => r.status === 'pending').length;
  const verifiedDonors = donors.filter((d) => d.status === 'verified').length;
  const totalPending = pendingDonors + pendingRecipients;
  const notificationCount = totalPending; // bell = pending approvals

  const badgeCounts: Record<string, number> = {
    pending: totalPending,
    verified: verifiedDonors,
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = '/';
  };

  // Derived display values
  const displayName = profile?.full_name ?? 'User';
  const displayHospital = profile?.hospital_name ?? 'Hospital';
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const isAdmin = role === 'hospital_admin';

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--dash-bg)' }}>
      {/* Animated background grid */}
      <div className="fixed inset-0 pointer-events-none z-0 dot-pattern opacity-40" />
      {/* Background orbs - extremely subtle for premium feel */}
      <div
        className="fixed top-0 left-1/3 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(167,139,250,0.03) 0%, transparent 65%)',
          filter: 'blur(100px)',
        }}
      />
      <div
        className="fixed bottom-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.03) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="fixed top-1/2 right-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(52,211,153,0.02) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden glass" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── SIDEBAR ── */}
      <aside
        className={[
          'sidebar-transition flex flex-col z-40 h-full flex-shrink-0',
          collapsed ? 'w-16' : 'w-60',
          'fixed lg:relative',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'transition-transform lg:transition-none',
        ].join(' ')}
        style={{
          background: 'var(--dash-card)',
          borderRight: '1px solid var(--dash-border)',
          backdropFilter: 'blur(24px)',
          minHeight: '100vh',
        }}
      >
        <Link
          href="/"
          title="Go to OrganChain Public Landing Page"
          className={[
            'flex items-center h-16 px-3 flex-shrink-0 transition-opacity hover:opacity-85 group',
            collapsed ? 'justify-center' : 'gap-2.5',
          ].join(' ')}
          style={{ borderBottom: '1px solid var(--dash-border)' }}
        >
          <div className="relative w-8 h-8 flex-shrink-0">
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center relative z-10"
              style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5z"
                  fill="#22d3ee"
                  fillOpacity="0.9"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="#09090b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          {!collapsed && (
            <span className="font-semibold text-base tracking-tight text-foreground">
              Organ<span className="gradient-text-cyan font-bold">Chain</span>
            </span>
          )}
        </Link>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
          {!collapsed && <p className="section-label-dash px-3 mb-3">Navigation</p>}
          {navItems
            .filter((item) => !item.adminOnly || isAdmin)
            .map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              const badge = item.badgeKey ? (badgeCounts[item.badgeKey] ?? 0) : 0;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={isActive ? 'nav-item-active' : 'nav-item'}
                >
                  <Icon size={17} className="flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {badge > 0 && (
                        <span
                          className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold"
                          style={{
                            background: 'rgba(255,77,109,0.2)',
                            border: '1px solid rgba(255,77,109,0.4)',
                            color: '#ff4d6d',
                          }}
                        >
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
        </nav>

        {/* Bottom */}
        <div
          className="px-2 py-3 space-y-0.5 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(99,102,241,0.15)' }}
        >
          <Link
            href="/hospital-dashboard/settings"
            className={pathname === '/hospital-dashboard/settings' ? 'nav-item-active' : 'nav-item'}
            title={collapsed ? 'Settings' : undefined}
          >
            <Settings size={17} className="flex-shrink-0" />
            {!collapsed && <span>Settings</span>}
          </Link>
          <button
            onClick={handleSignOut}
            className="nav-item w-full text-rose-500 hover:text-rose-600"
            title={collapsed ? 'Sign Out' : undefined}
          >
            <LogOut size={17} className="flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full items-center justify-center shadow-sm z-50 transition-all duration-200"
          style={{
            background: 'var(--dash-card)',
            border: '1px solid rgba(0,212,255,0.25)',
            color: '#00d4ff',
          }}
          aria-label={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0 relative z-10">
        {/* Topbar */}
        <header
          className="h-16 flex items-center px-4 lg:px-6 gap-4 flex-shrink-0"
          style={{
            background: 'var(--dash-surface)',
            borderBottom: '1px solid var(--dash-border)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <button
            className="lg:hidden p-2 rounded-md transition-colors"
            style={{ color: '#71717a', background: 'rgba(0,0,0,0.03)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open nav"
          >
            <Menu size={20} />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: '#a1a1aa' }}
              />
              <input
                type="text"
                placeholder="Search donors, recipients, transactions…"
                className="input-field pl-9 py-2 text-xs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ fontSize: '0.8rem' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Public Website Button */}
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-black/5"
              style={{
                background: 'rgba(14,165,233,0.06)',
                border: '1px solid rgba(14,165,233,0.2)',
                color: '#0284c7',
              }}
              title="Visit OrganChain Public Website"
            >
              <Globe size={13} />
              <span className="hidden sm:inline">Public Website</span>
            </Link>

            {/* Live status */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(52,211,153,0.05)',
                border: '1px solid rgba(52,211,153,0.15)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full pulse-dot"
                style={{ background: '#34d399' }}
              />
              <span className="text-xs font-medium" style={{ color: '#34d399' }}>
                Blockchain Live
              </span>
            </div>

            {/* AI status */}
            <div
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(139,92,246,0.05)',
                border: '1px solid rgba(167,139,250,0.15)',
              }}
            >
              <Brain size={12} style={{ color: '#8b5cf6' }} />
              <span className="text-xs font-medium" style={{ color: '#8b5cf6' }}>
                AI Active
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md transition-all duration-300 hover:bg-black/5 flex items-center justify-center cursor-pointer hover:rotate-12"
              style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid var(--dash-border)' }}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? (
                <Sun size={16} className="text-amber-400 animate-pulse" />
              ) : (
                <Moon size={16} className="text-zinc-600" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                className="relative p-2 rounded-md transition-all duration-200 hover:bg-black/5 flex items-center justify-center cursor-pointer"
                onClick={() => setShowNotifications(!showNotifications)}
                style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid var(--dash-border)' }}
                title={`${notificationCount} pending approval${notificationCount !== 1 ? 's' : ''}`}
              >
                <Bell size={16} style={{ color: '#71717a' }} />
                {notificationCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-xs flex items-center justify-center font-bold text-white pulse-dot-red"
                    style={{ background: '#fb7185', fontSize: '9px' }}
                  >
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </button>

              {/* Dropdown panel */}
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div
                    className="absolute right-0 mt-2 w-80 rounded-xl border border-zinc-200/80 bg-white shadow-xl z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-200"
                    style={{
                      borderColor: 'rgba(99,102,241,0.15)',
                      boxShadow:
                        '0 10px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.05)',
                    }}
                  >
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-100">
                      <span className="text-xs font-bold text-zinc-800 uppercase tracking-wider">
                        Pending Approvals
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 border border-violet-100">
                        {notificationCount} Awaiting
                      </span>
                    </div>

                    <div className="max-h-60 overflow-y-auto space-y-2 py-1">
                      {notificationCount === 0 ? (
                        <div className="text-center py-6 text-zinc-400 text-xs">
                          <CheckCircle2 className="mx-auto mb-2 text-emerald-400" size={20} />
                          No pending verifications
                        </div>
                      ) : (
                        <>
                          {donors
                            .filter((d) => d.status === 'pending')
                            .map((d) => (
                              <Link
                                key={`notif-d-${d.id}`}
                                href="/hospital-dashboard"
                                onClick={() => setShowNotifications(false)}
                                className="block p-2 rounded-lg hover:bg-zinc-50 border border-transparent hover:border-zinc-100 transition-all text-left"
                              >
                                <div className="flex items-start gap-2">
                                  <div className="w-6 h-6 rounded-full bg-cyan-50 border border-cyan-100 flex items-center justify-center text-[10px] font-bold text-cyan-600 mt-0.5">
                                    D
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-zinc-950 truncate">
                                      Donor: {d.name}
                                    </p>
                                    <p className="text-[10px] text-zinc-500 mt-0.5 truncate">
                                      Needs verification: {d.organ} ({d.bloodGroup})
                                    </p>
                                  </div>
                                </div>
                              </Link>
                            ))}

                          {recipients
                            .filter((r) => r.status === 'pending')
                            .map((r) => (
                              <Link
                                key={`notif-r-${r.id}`}
                                href="/hospital-dashboard"
                                onClick={() => setShowNotifications(false)}
                                className="block p-2 rounded-lg hover:bg-zinc-50 border border-transparent hover:border-zinc-100 transition-all text-left"
                              >
                                <div className="flex items-start gap-2">
                                  <div className="w-6 h-6 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-600 mt-0.5">
                                    R
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-zinc-950 truncate">
                                      Recipient: {r.name}
                                    </p>
                                    <p className="text-[10px] text-zinc-500 mt-0.5 truncate">
                                      Urgency:{' '}
                                      <span className="font-bold text-rose-500 uppercase">
                                        {r.urgency}
                                      </span>{' '}
                                      · {r.requiredOrgan}
                                    </p>
                                  </div>
                                </div>
                              </Link>
                            ))}
                        </>
                      )}
                    </div>

                    <div className="mt-3 pt-2 border-t border-zinc-100 text-center">
                      <Link
                        href="/hospital-dashboard"
                        onClick={() => setShowNotifications(false)}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wider block"
                      >
                        Go to Dashboard Queue →
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Avatar */}
            <div className="flex items-center gap-2.5 cursor-pointer">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold relative"
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  boxShadow: '0 0 12px rgba(0,212,255,0.3)',
                }}
              >
                <span style={{ color: '#ffffff' }}>{initials}</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold leading-none text-foreground">{displayName}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                    style={{
                      background: isAdmin ? 'rgba(14,165,233,0.1)' : 'rgba(139,92,246,0.1)',
                      color: isAdmin ? '#0ea5e9' : '#8b5cf6',
                      border: `1px solid ${isAdmin ? 'rgba(14,165,233,0.2)' : 'rgba(139,92,246,0.2)'}`,
                      fontSize: '0.65rem',
                    }}
                  >
                    {isAdmin ? '🛡 Admin' : '🩺 Doctor'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
