import React from 'react';
import { Users, Heart, CheckCircle2, Activity } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  {
    key: 'stat-donors',
    icon: Users,
    value: '12,847',
    label: 'Registered Donors',
    sub: '+342 this month',
    color: '#00d4ff',
    glow: 'rgba(0, 212, 255, 0.15)',
    border: 'rgba(0, 212, 255, 0.2)',
  },
  {
    key: 'stat-recipients',
    icon: Heart,
    value: '9,213',
    label: 'Active Recipients',
    sub: '1,204 critical urgency',
    color: '#ff4d6d',
    glow: 'rgba(255, 77, 109, 0.15)',
    border: 'rgba(255, 77, 109, 0.2)',
  },
  {
    key: 'stat-matches',
    icon: CheckCircle2,
    value: '3,561',
    label: 'Successful Matches',
    sub: '98.2% post-transplant survival',
    color: '#00ff88',
    glow: 'rgba(0, 255, 136, 0.15)',
    border: 'rgba(0, 255, 136, 0.2)',
  },
  {
    key: 'stat-hospitals',
    icon: Activity,
    value: '284',
    label: 'Partner Hospitals',
    sub: 'Across 38 states',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.15)',
    border: 'rgba(168, 85, 247, 0.2)',
  },
];

export default function StatsSection() {
  return (
    <section className="py-16" style={{ background: '#050b18' }}>
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats?.map((s) => {
            const Icon = s?.icon;
            return (
              <div
                key={s?.key}
                className="relative rounded-2xl p-6 card-hover overflow-hidden"
                style={{
                  background: 'rgba(10, 22, 40, 0.8)',
                  border: `1px solid ${s?.border}`,
                  boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 30px ${s?.glow}`,
                }}
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${s?.glow} 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                  }}
                />
                <div className="relative flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${s?.glow}`,
                      border: `1px solid ${s?.border}`,
                      boxShadow: `0 0 15px ${s?.glow}`,
                    }}
                  >
                    <Icon size={24} style={{ color: s?.color }} />
                  </div>
                  <div>
                    <p
                      className="text-3xl font-bold tabular-nums"
                      style={{ color: s?.color, textShadow: `0 0 20px ${s?.color}60` }}
                    >
                      {s?.value}
                    </p>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: '#e2eaf8' }}>
                      {s?.label}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
                      {s?.sub}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}