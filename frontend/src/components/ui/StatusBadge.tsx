import React from 'react';
import { CheckCircle2, Clock, XCircle, AlertTriangle, Zap } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

type BadgeVariant =
  | 'verified'
  | 'pending'
  | 'rejected'
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'matched'
  | 'in-transit';

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  showIcon?: boolean;
}

const config: Record<
  BadgeVariant,
  {
    className: string;
    icon: React.ComponentType<{ size: number; className?: string }>;
    defaultLabel: string;
  }
> = {
  verified: {
    className: 'badge-verified',
    icon: CheckCircle2,
    defaultLabel: 'Verified',
  },
  pending: {
    className: 'badge-pending',
    icon: Clock,
    defaultLabel: 'Pending',
  },
  rejected: {
    className: 'badge-rejected',
    icon: XCircle,
    defaultLabel: 'Rejected',
  },
  critical: {
    className: 'badge-critical',
    icon: AlertTriangle,
    defaultLabel: 'Critical',
  },
  high: {
    className: 'badge-high',
    icon: Zap,
    defaultLabel: 'High',
  },
  medium: {
    className: 'badge-medium',
    icon: Clock,
    defaultLabel: 'Medium',
  },
  low: {
    className: 'badge-low',
    icon: Clock,
    defaultLabel: 'Low',
  },
  matched: {
    className:
      'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary',
    icon: CheckCircle2,
    defaultLabel: 'Matched',
  },
  'in-transit': {
    className:
      'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary',
    icon: Zap,
    defaultLabel: 'In Transit',
  },
};

export default function StatusBadge({ variant, label, showIcon = true }: StatusBadgeProps) {
  const badgeConfig = config[variant] || config.pending;
  const { className, icon: Icon, defaultLabel } = badgeConfig;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${className}`}
    >
      {showIcon && <Icon size={11} className="flex-shrink-0" />}
      <span>{label ? label.charAt(0).toUpperCase() + label.slice(1) : defaultLabel}</span>
    </span>
  );
}
