'use client';
import React from 'react';
import { Users, Heart, CheckCircle2, Activity } from 'lucide-react';

const stats = [
  {
    key: 'stat-donors',
    icon: Users,
    value: '12,847',
    label: 'Verified Donors',
    sub: 'Fully vetted and active',
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
    border: 'rgba(14,165,233,0.2)',
  },
  {
    key: 'stat-matches',
    icon: Heart,
    value: '3,561',
    label: 'Successful Matches',
    sub: 'Saved by AI precision',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.1)',
    border: 'rgba(139,92,246,0.2)',
  },
  {
    key: 'stat-hospitals',
    icon: Activity,
    value: '284',
    label: 'Hospitals Connected',
    sub: 'Across 38 states',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    border: 'rgba(245,158,11,0.2)',
  },
  {
    key: 'stat-tx',
    icon: CheckCircle2,
    value: '1.2M+',
    label: 'Blockchain Transactions',
    sub: 'Immutable audit records',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    border: 'rgba(16,185,129,0.2)',
  },
];

export default function StatsSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#fafafa]">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: '#71717a' }}
          >
            Scale & Impact
          </p>
          <h2
            className="text-4xl font-extrabold text-[#09090b]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Transforming lives, securely.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.key}
                className="relative rounded-2xl p-8 bg-white border border-[#e4e4e7] overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: s.bg, border: `1px solid ${s.border}` }}
                >
                  <Icon size={26} style={{ color: s.color }} />
                </div>
                <p
                  className="text-4xl font-extrabold text-[#09090b] tabular-nums mb-2"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {s.value}
                </p>
                <p className="text-sm font-semibold text-[#3f3f46] mb-1">{s.label}</p>
                <p className="text-xs text-[#71717a]">{s.sub}</p>

                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${s.color}15 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                    transform: 'translate(30%, -30%)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
