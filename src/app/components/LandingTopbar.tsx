'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { key: 'nav-how', label: 'How It Works', href: '#how-it-works' },
  { key: 'nav-features', label: 'Features', href: '#features' },
  { key: 'nav-about', label: 'About', href: '#about' },
];

export default function LandingTopbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(5, 11, 24, 0.92)'
          : 'rgba(5, 11, 24, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(0, 212, 255, 0.15)'
          : '1px solid rgba(0, 212, 255, 0.06)',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <AppLogo size={32} />
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md group-hover:bg-cyan-400/30 transition-all duration-300" />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ color: '#e2eaf8' }}>
            Organ<span className="gradient-text-cyan-violet">Chain</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks?.map((link) => (
            <a
              key={link?.key}
              href={link?.href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:text-primary"
              style={{ color: 'rgba(107, 138, 173, 0.9)' }}
            >
              {link?.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/hospital-dashboard"
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{
              color: '#00d4ff',
              border: '1px solid rgba(0, 212, 255, 0.25)',
              background: 'rgba(0, 212, 255, 0.05)',
            }}
          >
            Hospital Login
          </Link>
          <Link
            href="/hospital-dashboard"
            className="btn-primary text-sm px-4 py-2"
          >
            <Zap size={14} />
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: '#00d4ff', background: 'rgba(0, 212, 255, 0.08)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-4 py-4 space-y-1 fade-in"
          style={{
            background: 'rgba(5, 11, 24, 0.98)',
            borderTop: '1px solid rgba(0, 212, 255, 0.1)',
          }}
        >
          {navLinks?.map((link) => (
            <a
              key={link?.key}
              href={link?.href}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors hover:text-primary"
              style={{ color: 'rgba(107, 138, 173, 0.9)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link?.label}
            </a>
          ))}
          <div className="pt-3 space-y-2">
            <Link
              href="/hospital-dashboard"
              className="block w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold"
              style={{ color: '#00d4ff', border: '1px solid rgba(0, 212, 255, 0.25)', background: 'rgba(0, 212, 255, 0.05)' }}
            >
              Hospital Login
            </Link>
            <Link
              href="/hospital-dashboard"
              className="btn-primary w-full justify-center text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}