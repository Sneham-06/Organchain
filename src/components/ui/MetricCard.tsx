import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: string; direction: 'up' | 'down' | 'neutral' };
  icon: React.ReactNode;
  accentClass?: string;
  alert?: boolean;
  color?: string;
  glow?: string;
  border?: string;
}

export default function MetricCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  accentClass = 'bg-primary/10 text-primary',
  alert = false,
  color = '#00d4ff',
  glow = 'rgba(0, 212, 255, 0.12)',
  border = 'rgba(0, 212, 255, 0.2)',
}: MetricCardProps) {
  const resolvedColor = alert ? '#ff4d6d' : color;
  const resolvedGlow = alert ? 'rgba(255, 77, 109, 0.12)' : glow;
  const resolvedBorder = alert ? 'rgba(255, 77, 109, 0.25)' : border;

  return (
    <div
      className="relative rounded-2xl p-5 card-hover overflow-hidden flex flex-col gap-3"
      style={{
        background: 'rgba(10, 22, 40, 0.8)',
        border: `1px solid ${resolvedBorder}`,
        boxShadow: `0 4px 24px rgba(0,0,0,0.3), 0 0 20px ${resolvedGlow}`,
      }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${resolvedGlow} 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'rgba(107, 138, 173, 0.7)' }}
          >
            {title}
          </p>
          {subtitle && (
            <p className="text-xs mt-0.5" style={{ color: 'rgba(107, 138, 173, 0.6)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: resolvedGlow,
            border: `1px solid ${resolvedBorder}`,
            boxShadow: `0 0 12px ${resolvedGlow}`,
          }}
        >
          <span style={{ color: resolvedColor }}>{icon}</span>
        </div>
      </div>

      <div className="relative flex items-end justify-between">
        <span
          className="text-3xl font-bold tabular-nums"
          style={{
            color: resolvedColor,
            textShadow: `0 0 20px ${resolvedColor}60`,
          }}
        >
          {value}
        </span>
        {trend && (
          <div
            className="flex items-center gap-1 text-xs font-semibold"
            style={{
              color:
                trend.direction === 'up' ?'#00ff88'
                  : trend.direction === 'down' ?'#ff4d6d' :'rgba(107, 138, 173, 0.7)',
            }}
          >
            {trend.direction === 'up' ? (
              <TrendingUp size={13} />
            ) : trend.direction === 'down' ? (
              <TrendingDown size={13} />
            ) : (
              <Minus size={13} />
            )}
            {trend.value}
          </div>
        )}
      </div>
    </div>
  );
}