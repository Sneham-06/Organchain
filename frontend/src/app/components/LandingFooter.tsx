import React from 'react';
import Link from 'next/link';
import { Shield, Link2, Brain } from 'lucide-react';

export default function LandingFooter() {
  return (
    <footer style={{ background: '#09090b', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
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
              <span className="font-bold text-lg text-white">
                Organ<span style={{ color: '#0ea5e9' }}>Chain</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6" style={{ color: '#a1a1aa' }}>
              Connecting organ donors with recipients through AI-powered compatibility matching and
              immutable blockchain verification. Every allocation, secured and auditable.
            </p>
            {/* Trust badges */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { icon: Shield, label: 'HIPAA', color: '#10b981' },
                { icon: Link2, label: 'Blockchain', color: '#0ea5e9' },
                { icon: Brain, label: 'AI-Powered', color: '#8b5cf6' },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <Icon size={12} style={{ color: badge.color }} />
                    <span className="text-xs font-medium" style={{ color: '#d4d4d8' }}>
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-white">Platform</h4>
            <ul className="space-y-3">
              {[
                { key: 'fl-hospital', label: 'Hospital Dashboard', href: '/hospital-dashboard' },
                { key: 'fl-ai', label: 'AI Matching', href: '/ai-matching-dashboard' },
                { key: 'fl-blockchain', label: 'Blockchain Ledger', href: '/hospital-dashboard' },
                { key: 'fl-tracking', label: 'Organ Tracking', href: '/hospital-dashboard' },
              ].map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-150 hover:text-white"
                    style={{ color: '#a1a1aa' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-white">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'HIPAA Compliance', 'Audit Standards'].map(
                (label) => (
                  <li key={label}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-150 hover:text-white"
                      style={{ color: '#a1a1aa' }}
                    >
                      {label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs" style={{ color: '#71717a' }}>
            © 2026 OrganChain. All rights reserved. For demonstration purposes only.
          </p>
          <p className="text-xs font-mono" style={{ color: '#52525b' }}>
            Network: Mainnet · Block #4,821,093
          </p>
        </div>
      </div>
    </footer>
  );
}
