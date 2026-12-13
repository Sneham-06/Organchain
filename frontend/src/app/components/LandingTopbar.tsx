'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { key: 'nav-how', label: 'How It Works', href: '#how-it-works' },
  { key: 'nav-features', label: 'Features', href: '#features' },
  { key: 'nav-about', label: 'About', href: '#about' },
];

export default function LandingTopbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Ensure landing page HTML root starts in light mode
    document.documentElement.classList.remove('dark');

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(9, 9, 11, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.1)' : 'none',
      }}
    >
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5z"
                fill="white"
                fillOpacity="0.9"
              />
              <path
                d="M9 12l2 2 4-4"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ color: '#fafafa' }}>
            Organ<span style={{ color: '#0ea5e9' }}>Chain</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150"
              style={{ color: '#d4d4d8' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#fafafa';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#d4d4d8';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium transition-colors"
            style={{ color: '#d4d4d8' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#fafafa';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#d4d4d8';
            }}
          >
            Sign In
          </Link>
          <Link
            href="/login"
            className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200"
            style={{
              background: '#fafafa',
              color: '#09090b',
              boxShadow: '0 2px 10px rgba(255,255,255,0.1)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = '#e4e4e7';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = '#fafafa';
            }}
          >
            Hospital Login
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: '#fafafa', background: 'rgba(255,255,255,0.1)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden px-5 py-4 space-y-1 fade-in"
          style={{ background: 'rgba(9,9,11,0.98)', borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="block py-3 px-4 rounded-lg text-sm font-medium transition-colors"
              style={{ color: '#fafafa' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 pb-2 space-y-3 border-t border-white/10 mt-2">
            <Link
              href="/login"
              className="block w-full text-center px-4 py-3 rounded-lg text-sm font-medium"
              style={{ color: '#fafafa', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              Sign In
            </Link>
            <Link
              href="/login"
              className="flex justify-center w-full px-4 py-3 rounded-lg text-sm font-bold"
              style={{ background: '#fafafa', color: '#09090b' }}
            >
              Hospital Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
