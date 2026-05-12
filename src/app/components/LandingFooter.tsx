import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Shield, Link2, Brain } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function LandingFooter() {
  return (
    <footer
      style={{
        background: '#050b18',
        borderTop: '1px solid rgba(0, 212, 255, 0.1)',
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={32} />
              <span className="font-bold text-lg" style={{ color: '#e2eaf8' }}>
                Organ<span className="gradient-text-cyan-violet">Chain</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-5" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
              Connecting organ donors with recipients through AI-powered
              compatibility matching and immutable blockchain verification.
              Every allocation, secured and auditable.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              {[
                { icon: Shield, label: 'HIPAA', color: '#00ff88' },
                { icon: Link2, label: 'Blockchain', color: '#00d4ff' },
                { icon: Brain, label: 'AI-Powered', color: '#a855f7' },
              ]?.map((badge) => {
                const Icon = badge?.icon;
                return (
                  <div
                    key={`footer-badge-${badge?.label}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                    style={{
                      background: 'rgba(10, 22, 40, 0.8)',
                      border: `1px solid ${badge?.color}25`,
                    }}
                  >
                    <Icon size={12} style={{ color: badge?.color }} />
                    <span className="text-xs font-medium" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
                      {badge?.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-bold mb-4" style={{ color: '#e2eaf8' }}>Platform</h4>
            <ul className="space-y-2.5">
              {[
                { key: 'fl-hospital', label: 'Hospital Dashboard', href: '/hospital-dashboard' },
                { key: 'fl-ai', label: 'AI Matching', href: '/ai-matching-dashboard' },
                { key: 'fl-blockchain', label: 'Blockchain Ledger', href: '/hospital-dashboard' },
                { key: 'fl-tracking', label: 'Organ Tracking', href: '/hospital-dashboard' },
              ]?.map((link) => (
                <li key={link?.key}>
                  <Link
                    href={link?.href}
                    className="text-sm transition-colors duration-200 hover:text-primary"
                    style={{ color: 'rgba(107, 138, 173, 0.7)' }}
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold mb-4" style={{ color: '#e2eaf8' }}>Legal</h4>
            <ul className="space-y-2.5">
              {[
                { key: 'fl-privacy', label: 'Privacy Policy' },
                { key: 'fl-terms', label: 'Terms of Service' },
                { key: 'fl-hipaa', label: 'HIPAA Compliance' },
                { key: 'fl-audit', label: 'Audit Standards' },
              ]?.map((link) => (
                <li key={link?.key}>
                  <a
                    href="#"
                    className="text-sm transition-colors duration-200 hover:text-primary"
                    style={{ color: 'rgba(107, 138, 173, 0.7)' }}
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid rgba(0, 212, 255, 0.08)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.5)' }}>
            © 2026 OrganChain. All rights reserved. For demonstration purposes only.
          </p>
          <p className="text-xs font-mono" style={{ color: 'rgba(0, 212, 255, 0.4)' }}>
            Blockchain Network: Mainnet · Block Height: 4,821,093
          </p>
        </div>
      </div>
    </footer>
  );
}