'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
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
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  { key: 'nav-dashboard', label: 'Hospital Dashboard', href: '/hospital-dashboard', icon: LayoutDashboard, badge: 4 },
  { key: 'nav-ai-matching', label: 'AI Matching', href: '/ai-matching-dashboard', icon: Brain, badge: null },
  { key: 'nav-blockchain', label: 'Blockchain Ledger', href: '/hospital-dashboard', icon: Link2, badge: null },
  { key: 'nav-tracking', label: 'Organ Tracking', href: '/hospital-dashboard', icon: Truck, badge: 2 },
  { key: 'nav-analytics', label: 'Analytics', href: '/hospital-dashboard', icon: BarChart3, badge: null },
  { key: 'nav-donors', label: 'Donors', href: '/hospital-dashboard', icon: Users, badge: null },
  { key: 'nav-recipients', label: 'Recipients', href: '/hospital-dashboard', icon: Activity, badge: null },
  { key: 'nav-security', label: 'Security & Audit', href: '/hospital-dashboard', icon: Shield, badge: null },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#050b18' }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: 'rgba(5, 11, 24, 0.8)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'sidebar-transition flex flex-col z-40 h-full flex-shrink-0',
          collapsed ? 'w-16' : 'w-60',
          'fixed lg:relative',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'transition-transform lg:transition-none',
        ].join(' ')}
        style={{
          background: 'rgba(6, 13, 31, 0.95)',
          borderRight: '1px solid rgba(0, 212, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          minHeight: '100vh',
        }}
      >
        {/* Logo */}
        <div
          className={[
            'flex items-center h-16 px-3 flex-shrink-0',
            collapsed ? 'justify-center' : 'gap-2.5',
          ].join(' ')}
          style={{ borderBottom: '1px solid rgba(0, 212, 255, 0.08)' }}
        >
          <div className="relative flex-shrink-0">
            <AppLogo size={32} />
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: 'rgba(0, 212, 255, 0.15)', filter: 'blur(8px)' }}
            />
          </div>
          {!collapsed && (
            <span className="font-bold text-base tracking-tight" style={{ color: '#e2eaf8' }}>
              Organ<span className="gradient-text-cyan-violet">Chain</span>
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
          {!collapsed && (
            <p
              className="text-xs font-bold uppercase tracking-widest px-3 mb-3"
              style={{ color: 'rgba(107, 138, 173, 0.4)' }}
            >
              Navigation
            </p>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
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
                    {item.badge !== null && (
                      <span
                        className="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold"
                        style={{
                          background: 'rgba(255, 77, 109, 0.2)',
                          border: '1px solid rgba(255, 77, 109, 0.4)',
                          color: '#ff4d6d',
                        }}
                      >
                        {item.badge}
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
          style={{ borderTop: '1px solid rgba(0, 212, 255, 0.08)' }}
        >
          <button className="nav-item w-full" title={collapsed ? 'Settings' : undefined}>
            <Settings size={17} className="flex-shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>
          <Link href="/" className="nav-item w-full" title={collapsed ? 'Sign Out' : undefined}>
            <LogOut size={17} className="flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </Link>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full items-center justify-center shadow-sm transition-all duration-200 z-50"
          style={{
            background: '#0a1628',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            color: '#00d4ff',
          }}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header
          className="h-16 flex items-center px-4 lg:px-6 gap-4 flex-shrink-0"
          style={{
            background: 'rgba(6, 13, 31, 0.9)',
            borderBottom: '1px solid rgba(0, 212, 255, 0.08)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: '#00d4ff', background: 'rgba(0, 212, 255, 0.08)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open navigation"
          >
            <LayoutDashboard size={20} />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'rgba(107, 138, 173, 0.6)' }}
              />
              <input
                type="text"
                placeholder="Search donors, recipients, transactions…"
                className="w-full pl-9 pr-4 py-2 rounded-lg text-sm focus:outline-none transition-all duration-200"
                style={{
                  background: 'rgba(13, 26, 46, 0.8)',
                  border: '1px solid rgba(0, 212, 255, 0.12)',
                  color: '#e2eaf8',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(0, 212, 255, 0.35)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.06)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(0, 212, 255, 0.12)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Live indicator */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(0, 255, 136, 0.08)',
                border: '1px solid rgba(0, 255, 136, 0.2)',
              }}
            >
              <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
              <span className="text-xs font-semibold" style={{ color: '#00ff88' }}>
                Blockchain Live
              </span>
            </div>

            {/* Notifications */}
            <button
              className="relative p-2 rounded-lg transition-colors"
              style={{ background: 'rgba(0, 212, 255, 0.06)', border: '1px solid rgba(0, 212, 255, 0.12)' }}
            >
              <Bell size={18} style={{ color: '#00d4ff' }} />
              <span
                className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
                style={{ background: '#ff4d6d', color: '#fff', fontSize: '10px' }}
              >
                3
              </span>
            </button>

            {/* Avatar */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  boxShadow: '0 0 12px rgba(0, 212, 255, 0.3)',
                }}
              >
                <span className="text-white text-xs font-bold">SC</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold leading-none" style={{ color: '#e2eaf8' }}>
                  Dr. S. Chakraborty
                </p>
                <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
                  Transplant Coordinator
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}