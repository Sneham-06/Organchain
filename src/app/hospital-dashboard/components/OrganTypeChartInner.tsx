'use client';
import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { name: 'Kidney', value: 58, color: 'var(--primary)' },
  { name: 'Liver', value: 31, color: 'var(--warning)' },
  { name: 'Heart', value: 18, color: 'var(--danger)' },
  { name: 'Lung', value: 24, color: 'var(--info)' },
  { name: 'Pancreas', value: 11, color: 'var(--accent)' },
];

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: { color: string };
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="card p-3 shadow-card-md text-xs">
      <p className="font-semibold text-foreground">{item.name}</p>
      <p className="text-muted-foreground mt-0.5">
        <span className="font-bold text-foreground tabular-nums">{item.value}</span> donors
      </p>
    </div>
  );
}

export default function OrganTypeChartInner() {
  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold text-foreground mb-1">
        Organ Type Distribution
      </h2>
      <p className="text-xs text-muted-foreground mb-4">Verified donors by organ</p>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-organ-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span className="text-xs text-muted-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}