import React from 'react';
import MetricCard from '@/components/ui/MetricCard';
import { Users, Heart, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function HospitalKpiRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <MetricCard
        title="Pending Donor Approvals"
        value={7}
        subtitle="Awaiting coordinator review"
        trend={{ value: '+2 today', direction: 'up' }}
        icon={<Users size={20} />}
        accentClass=""
        alert
        color="#ff4d6d"
        glow="rgba(255, 77, 109, 0.12)"
        border="rgba(255, 77, 109, 0.25)"
      />
      <MetricCard
        title="Pending Recipient Approvals"
        value={5}
        subtitle="3 critical urgency"
        trend={{ value: '+1 today', direction: 'up' }}
        icon={<AlertTriangle size={20} />}
        accentClass=""
        alert
        color="#f59e0b"
        glow="rgba(245, 158, 11, 0.12)"
        border="rgba(245, 158, 11, 0.25)"
      />
      <MetricCard
        title="Verified Donors"
        value={142}
        subtitle="Available for matching"
        trend={{ value: '+18 this week', direction: 'up' }}
        icon={<CheckCircle2 size={20} />}
        accentClass=""
        color="#00d4ff"
        glow="rgba(0, 212, 255, 0.12)"
        border="rgba(0, 212, 255, 0.2)"
      />
      <MetricCard
        title="Verified Recipients"
        value={98}
        subtitle="Active waiting list"
        trend={{ value: '+6 this week', direction: 'up' }}
        icon={<Heart size={20} />}
        accentClass=""
        color="#a855f7"
        glow="rgba(168, 85, 247, 0.12)"
        border="rgba(168, 85, 247, 0.2)"
      />
    </div>
  );
}