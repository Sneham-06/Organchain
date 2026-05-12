'use client';
import React from 'react';
import { CheckCircle2, AlertTriangle, Heart, Clock, Brain, Zap } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import { Recipient } from './AIMatchingContent';
import Icon from '@/components/ui/AppIcon';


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
  const accentColor = approved ? '#00ff88' : '#a855f7';
  const accentGlow = approved ? 'rgba(0, 255, 136, 0.15)' : 'rgba(168, 85, 247, 0.15)';
  const accentBorder = approved ? 'rgba(0, 255, 136, 0.3)' : 'rgba(168, 85, 247, 0.3)';

  return (
    <div
      className="relative rounded-2xl p-5 overflow-hidden"
      style={{
        background: 'rgba(10, 22, 40, 0.8)',
        border: `1px solid ${accentBorder}`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 25px ${accentGlow}`,
      }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accentGlow} 0%, transparent 70%)`,
          filter: 'blur(25px)',
        }}
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: accentGlow, border: `1px solid ${accentBorder}` }}
          >
            {approved ? <CheckCircle2 size={14} style={{ color: accentColor }} /> : <Brain size={14} style={{ color: accentColor }} />}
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
            <h3 className="text-lg font-bold" style={{ color: '#e2eaf8' }}>{r.name}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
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
              background: 'rgba(0, 255, 136, 0.06)',
              border: '1px solid rgba(0, 255, 136, 0.15)',
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
              Final Priority
            </p>
            <p
              className="text-2xl font-bold tabular-nums"
              style={{ color: '#00ff88', textShadow: '0 0 15px rgba(0, 255, 136, 0.5)' }}
            >
              {r.finalScore.toFixed(1)}
            </p>
            <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.5)' }}>out of 100</p>
          </div>
          <div
            className="rounded-xl px-3 py-3 text-center"
            style={{
              background: 'rgba(168, 85, 247, 0.06)',
              border: '1px solid rgba(168, 85, 247, 0.15)',
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
              AI Confidence
            </p>
            <p
              className="text-2xl font-bold tabular-nums"
              style={{ color: '#a855f7', textShadow: '0 0 15px rgba(168, 85, 247, 0.5)' }}
            >
              {r.aiConfidence}%
            </p>
            <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.5)' }}>match certainty</p>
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
                <div className="flex items-center gap-1.5" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
                  <Icon size={12} style={{ color: item.color }} />
                  <span>{item.label}</span>
                </div>
                <span className="font-semibold" style={{ color: '#e2eaf8' }}>{item.value}</span>
              </div>
            );
          })}
        </div>

        {/* Approve button */}
        {approved ? (
          <div
            className="flex items-center gap-2 justify-center py-3 rounded-xl"
            style={{
              background: 'rgba(0, 255, 136, 0.08)',
              border: '1px solid rgba(0, 255, 136, 0.25)',
            }}
          >
            <CheckCircle2 size={16} style={{ color: '#00ff88' }} />
            <span className="text-sm font-semibold" style={{ color: '#00ff88' }}>
              Recorded on Blockchain
            </span>
          </div>
        ) : (
          <button
            onClick={onApprove}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #a855f7, #7c3aed)',
              color: '#fff',
              boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)',
            }}
          >
            <Zap size={16} /> Approve Allocation
          </button>
        )}
      </div>
    </div>
  );
}