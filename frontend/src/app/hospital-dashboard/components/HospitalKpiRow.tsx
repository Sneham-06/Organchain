import React from 'react';
import MetricCard from '@/components/ui/MetricCard';
import { Users, Heart, CheckCircle2, AlertTriangle } from 'lucide-react';

interface HospitalKpiRowProps {
  pendingDonorsCount: number;
  pendingRecipientsCount: number;
  verifiedDonorsCount: number;
  verifiedRecipientsCount: number;
  criticalRecipientsCount: number;
}

export default function HospitalKpiRow({
  pendingDonorsCount,
  pendingRecipientsCount,
  verifiedDonorsCount,
  verifiedRecipientsCount,
  criticalRecipientsCount,
}: HospitalKpiRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <MetricCard
        title="Pending Donor Approvals"
        value={pendingDonorsCount}
        subtitle="Awaiting coordinator review"
        trend={{ value: 'Real-time', direction: 'up' }}
        icon={<Users size={20} />}
        accentClass=""
        alert={pendingDonorsCount > 0}
        color="#fb7185"
        glow="rgba(251,113,133,0.06)"
        border="rgba(251,113,133,0.15)"
      />
      <MetricCard
        title="Pending Recipient Approvals"
        value={pendingRecipientsCount}
        subtitle={`${criticalRecipientsCount} critical urgency`}
        trend={{ value: 'Real-time', direction: 'up' }}
        icon={<AlertTriangle size={20} />}
        accentClass=""
        alert={pendingRecipientsCount > 0}
        color="#fbbf24"
        glow="rgba(251,191,36,0.06)"
        border="rgba(251,191,36,0.15)"
      />
      <MetricCard
        title="Verified Donors"
        value={verifiedDonorsCount}
        subtitle="Available for matching"
        trend={{ value: 'Active pool', direction: 'up' }}
        icon={<CheckCircle2 size={20} />}
        accentClass=""
        color="#22d3ee"
        glow="rgba(34,211,238,0.06)"
        border="rgba(34,211,238,0.15)"
      />
      <MetricCard
        title="Verified Recipients"
        value={verifiedRecipientsCount}
        subtitle="Active waiting list"
        trend={{ value: 'Organ queue', direction: 'up' }}
        icon={<Heart size={20} />}
        accentClass=""
        color="#a78bfa"
        glow="rgba(167,139,250,0.06)"
        border="rgba(167,139,250,0.15)"
      />
    </div>
  );
}
