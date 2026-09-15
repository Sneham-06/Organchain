'use client';
import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from 'recharts';
import { Recipient } from './AIMatchingContent';

interface Props {
  recipient: Recipient;
}

interface TooltipPayloadItem {
  name: string;
  value: number;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card p-3 shadow-card-md text-xs">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={`tp-${i}`} className="text-muted-foreground">
          Score:{' '}
          <span className="font-bold text-foreground tabular-nums">{p.value}</span>
          /100
        </p>
      ))}
    </div>
  );
}

export default function ScoreBreakdownChartInner({ recipient: r }: Props) {
  const barData = [
    {
      name: 'Compatibility',
      score: r.compatibilityScore,
      fill: 'var(--primary)',
    },
    {
      name: 'Urgency',
      score: r.urgencyScore,
      fill: 'var(--danger)',
    },
    {
      name: 'Waiting Time',
      score: r.waitingScore,
      fill: 'var(--secondary)',
    },
    {
      name: 'AI Confidence',
      score: r.aiConfidence,
      fill: 'var(--accent)',
    },
    {
      name: 'Final Score',
      score: Math.round(r.finalScore),
      fill: 'var(--success)',
    },
  ];

  const radarData = [
    { subject: 'Compatibility', A: r.compatibilityScore, fullMark: 100 },
    { subject: 'Urgency', A: r.urgencyScore, fullMark: 100 },
    { subject: 'Waiting', A: r.waitingScore, fullMark: 100 },
    { subject: 'AI Confidence', A: r.aiConfidence, fullMark: 100 },
    { subject: 'Final', A: Math.round(r.finalScore), fullMark: 100 },
  ];

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Score Breakdown — {r.name}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            AI-computed dimension scores for this recipient
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success-bg border border-success/20">
          <span className="text-xs font-bold text-success tabular-nums">
            Final: {r.finalScore.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Score Comparison
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={barData}
              margin={{ top: 0, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`bar-cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar chart */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Dimension Radar
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
              />
              <Radar
                name={r.name}
                dataKey="A"
                stroke="var(--primary)"
                fill="var(--primary)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Score legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-border">
        {[
          { label: 'Compatibility', value: r.compatibilityScore, color: 'bg-primary' },
          { label: 'Urgency', value: r.urgencyScore, color: 'bg-danger' },
          { label: 'Waiting Time', value: r.waitingScore, color: 'bg-secondary' },
          { label: 'AI Confidence', value: r.aiConfidence, color: 'bg-accent' },
        ].map((item) => (
          <div key={`legend-${item.label}`} className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span className={['w-2 h-2 rounded-full', item.color].join(' ')} />
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-xl font-bold tabular-nums text-foreground">
              {item.value}
            </p>
            <div className="h-1 bg-muted rounded-full mt-1 overflow-hidden">
              <div
                className={['h-full rounded-full score-bar', item.color].join(' ')}
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}