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

export default function OrganTypeChartInner({ donors }: { donors: any[] }) {
  // Dynamically count the number of verified donors for each organ type
  const distribution = (donors ?? [])
    .filter(d => d.status === 'verified')
    .reduce((acc, d) => {
      const organ = d.organ;
      acc[organ] = (acc[organ] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

  const data = [
    { name: 'Kidney', value: distribution['Kidney'] || 0, color: 'var(--primary, #0ea5e9)' },
    { name: 'Liver', value: distribution['Liver'] || 0, color: 'var(--warning, #fbbf24)' },
    { name: 'Heart', value: distribution['Heart'] || 0, color: 'var(--danger, #fb7185)' },
    { name: 'Lung', value: distribution['Lung'] || 0, color: 'var(--info, #34d399)' },
    { name: 'Pancreas', value: distribution['Pancreas'] || 0, color: 'var(--accent, #8b5cf6)' },
  ].filter(item => item.value > 0); // only show organs with count > 0

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold text-foreground mb-1">
        Organ Type Distribution
      </h2>
      <p className="text-xs text-muted-foreground mb-4">Verified donors by organ</p>
      {data.length === 0 ? (
        <div className="h-[200px] flex items-center justify-center text-xs text-muted-foreground">
          No verified donors yet
        </div>
      ) : (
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
      )}
    </div>
  );
}