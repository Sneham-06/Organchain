'use client';
import React, { useEffect, useRef, useState } from 'react';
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

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const step = Math.ceil(target / 40);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}</>;
}

export default function MetricCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  alert = false,
  color = '#22d3ee',
  glow = 'rgba(34,211,238,0.06)',
  border = 'var(--dash-border)',
}: MetricCardProps) {
  const resolvedColor = alert ? '#fb7185' : color;
  const resolvedGlow = alert ? 'rgba(251,113,133,0.08)' : glow;
  const resolvedBorder = alert ? 'rgba(251,113,133,0.15)' : border;
  const numericValue = typeof value === 'number' ? value : null;

  return (
    <div
      className="relative rounded-xl p-5 flex flex-col gap-3 overflow-hidden group dash-card"
      style={{
        border: `1px solid ${resolvedBorder}`,
      }}
    >
      {/* Corner glow blob - very subtle */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${resolvedGlow} 0%, transparent 70%)`,
          filter: 'blur(30px)',
        }}
      />

      {/* Scan line on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scan-line pointer-events-none" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="section-label-dash mb-1" style={{ color: 'var(--dash-muted)' }}>
            {title}
          </p>
          {subtitle && (
            <p className="text-xs" style={{ color: 'rgba(161,161,170,0.6)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: resolvedGlow, border: `1px solid ${resolvedBorder}` }}
        >
          <span style={{ color: resolvedColor }}>{icon}</span>
        </div>
      </div>

      <div className="relative flex items-end justify-between">
        <span
          className="text-3xl font-bold tabular-nums"
          style={{ color: '#fafafa', letterSpacing: '-0.02em' }}
        >
          {numericValue !== null ? <AnimatedCounter target={numericValue} /> : value}
        </span>
        {trend && (
          <div
            className="flex items-center gap-1 text-xs font-medium"
            style={{
              color:
                trend.direction === 'up'
                  ? '#34d399'
                  : trend.direction === 'down'
                    ? '#fb7185'
                    : 'var(--dash-muted)',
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

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${resolvedColor}40, transparent)`,
        }}
      />
    </div>
  );
}
