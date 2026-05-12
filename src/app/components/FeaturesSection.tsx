import React from 'react';
import { Brain, Link2, Shield, Activity, Clock, BarChart3 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const features = [
  {
    key: 'feat-ai',
    icon: Brain,
    title: 'AI Compatibility Matching',
    description:
      'Multi-factor AI scoring weighs blood group compatibility, tissue matching, organ viability, urgency level, and waiting time to rank recipients by transplant priority.',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.2)',
    span: 'md:col-span-2',
  },
  {
    key: 'feat-blockchain',
    icon: Link2,
    title: 'Immutable Blockchain Ledger',
    description:
      'Every donor registration, match approval, and organ transfer is recorded as a tamper-proof transaction on the blockchain — creating an auditable chain of custody.',
    color: '#00d4ff',
    glow: 'rgba(0, 212, 255, 0.12)',
    border: 'rgba(0, 212, 255, 0.2)',
    span: '',
  },
  {
    key: 'feat-audit',
    icon: Shield,
    title: 'End-to-End Audit Trail',
    description:
      'Complete chronological logs of every action — from registration to transplant confirmation — with cryptographic hashes ensuring data integrity.',
    color: '#00ff88',
    glow: 'rgba(0, 255, 136, 0.12)',
    border: 'rgba(0, 255, 136, 0.2)',
    span: '',
  },
  {
    key: 'feat-tracking',
    icon: Activity,
    title: 'Real-Time Organ Tracking',
    description:
      'Live transport lifecycle monitoring from organ dispatch to delivery, with GPS integration and automated status notifications for receiving hospitals.',
    color: '#00d4ff',
    glow: 'rgba(0, 212, 255, 0.12)',
    border: 'rgba(0, 212, 255, 0.2)',
    span: '',
  },
  {
    key: 'feat-urgency',
    icon: Clock,
    title: 'Urgency-Weighted Allocation',
    description:
      'Critical patients are automatically elevated in the allocation queue. Dynamic re-scoring ensures no deteriorating patient is overlooked.',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.2)',
    span: '',
  },
  {
    key: 'feat-analytics',
    icon: BarChart3,
    title: 'Hospital Analytics Dashboard',
    description:
      'Per-hospital performance metrics, match success rates, organ type distribution, and approval turnaround times — all in one unified analytics view.',
    color: '#ff4d6d',
    glow: 'rgba(255, 77, 109, 0.12)',
    border: 'rgba(255, 77, 109, 0.2)',
    span: 'md:col-span-2',
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050b18 0%, #060d1f 100%)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div className="relative max-w-screen-2xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Platform Capabilities</p>
          <h2
            className="text-4xl font-bold mb-4"
            style={{ color: '#e2eaf8', letterSpacing: '-0.02em' }}
          >
            Everything a transplant team needs
          </h2>
          <p className="max-w-2xl mx-auto" style={{ color: 'rgba(107, 138, 173, 0.9)', lineHeight: '1.7' }}>
            From donor intake to post-transplant audit — OrganChain handles the
            full organ donation lifecycle with AI precision and blockchain security.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features?.map((f) => {
            const Icon = f?.icon;
            return (
              <div
                key={f?.key}
                className={`relative rounded-2xl p-7 card-hover overflow-hidden ${f?.span}`}
                style={{
                  background: 'rgba(10, 22, 40, 0.7)',
                  border: `1px solid ${f?.border}`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Corner glow */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${f?.glow} 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                  }}
                />
                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: f?.glow,
                      border: `1px solid ${f?.border}`,
                      boxShadow: `0 0 15px ${f?.glow}`,
                    }}
                  >
                    <Icon size={22} style={{ color: f?.color }} />
                  </div>
                  <h3
                    className="text-base font-bold mb-3"
                    style={{ color: '#e2eaf8' }}
                  >
                    {f?.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(107, 138, 173, 0.85)' }}>
                    {f?.description}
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