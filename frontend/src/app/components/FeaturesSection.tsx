'use client';
import React from 'react';
import { Brain, Link2, Shield, Activity, Clock, BarChart3 } from 'lucide-react';

const features = [
  {
    key: 'feat-ai',
    icon: Brain,
    title: 'AI Compatibility Matching',
    description:
      'Multi-factor AI scoring weighs blood group, tissue matching, organ viability, urgency, and wait time to rank recipients by transplant priority.',
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
    tag: 'Core Feature',
    tagColor: '#0ea5e9',
    tagBg: 'rgba(14,165,233,0.1)',
    span: 'md:col-span-2',
  },
  {
    key: 'feat-blockchain',
    icon: Link2,
    title: 'Immutable Blockchain Ledger',
    description:
      'Every donor registration, match approval, and organ transfer is recorded as a tamper-proof blockchain transaction — a full auditable chain of custody.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.1)',
    tag: 'Security',
    tagColor: '#8b5cf6',
    tagBg: 'rgba(139,92,246,0.1)',
    span: '',
  },
  {
    key: 'feat-audit',
    icon: Shield,
    title: 'End-to-End Audit Trail',
    description:
      'Complete chronological logs of every action — from registration to transplant confirmation — with cryptographic hashes ensuring data integrity.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    tag: 'Compliance',
    tagColor: '#10b981',
    tagBg: 'rgba(16,185,129,0.1)',
    span: '',
  },
  {
    key: 'feat-tracking',
    icon: Activity,
    title: 'Real-Time Organ Tracking',
    description:
      'Live transport lifecycle monitoring from organ dispatch to delivery, with GPS integration and automated status notifications for receiving hospitals.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    tag: 'Logistics',
    tagColor: '#f59e0b',
    tagBg: 'rgba(245,158,11,0.1)',
    span: '',
  },
  {
    key: 'feat-urgency',
    icon: Clock,
    title: 'Urgency-Weighted Allocation',
    description:
      'Critical patients are automatically elevated in the allocation queue. Dynamic re-scoring ensures no deteriorating patient is overlooked.',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.1)',
    tag: 'Smart Queue',
    tagColor: '#ef4444',
    tagBg: 'rgba(239,68,68,0.1)',
    span: '',
  },
  {
    key: 'feat-analytics',
    icon: BarChart3,
    title: 'Hospital Analytics Dashboard',
    description:
      'Per-hospital performance metrics, match success rates, organ type distribution, and approval turnaround times — all in one unified analytics view.',
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
    tag: 'Analytics',
    tagColor: '#ec4899',
    tagBg: 'rgba(236,72,153,0.1)',
    span: 'md:col-span-2',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24" style={{ background: '#ffffff' }}>
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: '#71717a' }}
          >
            Platform Capabilities
          </p>
          <h2
            className="text-4xl font-extrabold mb-4"
            style={{ color: '#09090b', letterSpacing: '-0.03em' }}
          >
            Everything a transplant team needs
          </h2>
          <p
            className="max-w-2xl mx-auto text-base"
            style={{ color: '#52525b', lineHeight: '1.6' }}
          >
            From donor intake to post-transplant audit — OrganChain handles the full organ donation
            lifecycle with AI precision and blockchain security.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.key}
                className={`group relative rounded-2xl p-8 flex flex-col gap-5 overflow-hidden transition-all duration-300 hover:-translate-y-1 bg-white border border-[#e4e4e7] ${f.span}`}
                style={{
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 12px 40px ${f.color}15, 0 4px 12px rgba(0,0,0,0.05)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${f.color}30`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.02)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#e4e4e7';
                }}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: f.bg, border: `1px solid ${f.color}20` }}
                  >
                    <Icon size={22} style={{ color: f.color }} />
                  </div>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md"
                    style={{
                      background: f.tagBg,
                      color: f.tagColor,
                      border: `1px solid ${f.tagColor}20`,
                    }}
                  >
                    {f.tag}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#09090b' }}>
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#52525b' }}>
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
