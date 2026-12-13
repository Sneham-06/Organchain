'use client';
import React from 'react';
import { CheckCircle2, AlertTriangle, Heart, Clock, Brain, Zap } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import { Recipient } from './AIMatchingContent';
import Icon from '@/components/ui/AppIcon';
import { useAuth } from '@/context/AuthContext';

interface SelectedMatchCardProps {
  recipient: Recipient;
  approved: boolean;
  onApprove: () => void;
}

export default function SelectedMatchCard({
  recipient: r,
  approved,
  onApprove,
}: SelectedMatchCardProps) {
  const { role } = useAuth();
  const isAdmin = role === 'hospital_admin';
  const accentColor = approved ? '#10b981' : '#8b5cf6';
  const accentGlow = approved ? 'rgba(16, 185, 129, 0.08)' : 'rgba(139, 92, 246, 0.08)';
  const accentBorder = approved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(139, 92, 246, 0.2)';

  return (
    <div
      className="relative rounded-2xl p-5 overflow-hidden dash-card"
      style={{
        background: 'var(--dash-card)',
        border: `1px solid ${accentBorder}`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
      }}
    >
      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: accentGlow, border: `1px solid ${accentBorder}` }}
          >
            {approved ? (
              <CheckCircle2 size={14} style={{ color: accentColor }} />
            ) : (
              <Brain size={14} style={{ color: accentColor }} />
            )}
          </div>
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            {approved ? 'Allocation Approved' : 'AI Top Recommendation'}
          </span>
        </div>

        {/* Recipient name */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold" style={{ color: '#09090b' }}>
              {r.name}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#71717a' }}>
              {r.age} years · {r.medicalCondition}
            </p>
          </div>
          <StatusBadge variant={r.urgency} />
        </div>

        {/* Score highlight */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div
            className="rounded-xl px-3 py-3 text-center"
            style={{
              background: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid rgba(16, 185, 129, 0.15)',
            }}
          >
            <p className="text-xs mb-1" style={{ color: '#71717a' }}>
              Final Priority
            </p>
            <p className="text-2xl font-bold tabular-nums" style={{ color: '#10b981' }}>
              {r.finalScore.toFixed(1)}
            </p>
            <p className="text-xs" style={{ color: '#a1a1aa' }}>
              out of 100
            </p>
          </div>
          <div
            className="rounded-xl px-3 py-3 text-center"
            style={{
              background: 'rgba(139, 92, 246, 0.05)',
              border: '1px solid rgba(139, 92, 246, 0.15)',
            }}
          >
            <p className="text-xs mb-1" style={{ color: '#71717a' }}>
              AI Confidence
            </p>
            <p className="text-2xl font-bold tabular-nums" style={{ color: '#8b5cf6' }}>
              {r.aiConfidence}%
            </p>
            <p className="text-xs" style={{ color: '#a1a1aa' }}>
              match certainty
            </p>
          </div>
        </div>

        {/* Key details */}
        <div className="space-y-1.5 mb-5">
          {[
            { icon: Heart, label: 'Blood Group', value: r.bloodGroup, color: '#ff4d6d' },
            { icon: Clock, label: 'Waiting', value: r.waitingTime, color: '#f59e0b' },
            { icon: AlertTriangle, label: 'Hospital', value: r.hospital, color: '#00d4ff' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`selected-detail-${item.label}`}
                className="flex items-center justify-between text-xs py-1.5"
                style={{ borderBottom: '1px solid rgba(0, 212, 255, 0.06)' }}
              >
                <div className="flex items-center gap-1.5" style={{ color: '#71717a' }}>
                  <Icon size={12} style={{ color: item.color }} />
                  <span>{item.label}</span>
                </div>
                <span className="font-semibold" style={{ color: '#09090b' }}>
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Approve button */}
        {approved ? (
          <div
            className="flex items-center gap-2 justify-center py-3 rounded-xl"
            style={{
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <CheckCircle2 size={16} style={{ color: '#10b981' }} />
            <span className="text-sm font-semibold" style={{ color: '#10b981' }}>
              Recorded on Blockchain
            </span>
          </div>
        ) : isAdmin ? (
          <button
            onClick={onApprove}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
              color: '#fff',
              boxShadow: '0 4px 14px rgba(139, 92, 246, 0.2)',
              cursor: 'pointer',
            }}
          >
            <Zap size={16} /> Approve Allocation
          </button>
        ) : (
          <div
            className="flex items-center gap-2 justify-center py-3 rounded-xl"
            style={{
              background: 'rgba(0, 0, 0, 0.04)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
            }}
          >
            <span className="text-sm font-semibold" style={{ color: '#71717a' }}>
              Awaiting Admin Approval
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
