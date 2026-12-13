'use client';
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface ChartDataItem {
  organ: string;
  Supply: number;
  Demand: number;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white/95 border border-zinc-100 rounded-xl p-3 shadow-lg text-xs z-50">
      <p className="font-bold text-zinc-950 mb-1.5">{label}</p>
      {payload.map((item: any, index: number) => (
        <div key={index} className="flex items-center gap-2 mt-0.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
          <span className="text-zinc-500 font-medium">{item.name}:</span>
          <span className="font-bold text-zinc-900 tabular-nums">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function OrganDemandSupplyChartInner({
  donors,
  recipients,
}: {
  donors: any[];
  recipients: any[];
}) {
  const organsList = ['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas'];

  // Count donors by organ
  const supplyCounts = (donors ?? [])
    .filter((d) => d.status === 'verified')
    .reduce(
      (acc, d) => {
        acc[d.organ] = (acc[d.organ] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

  // Count recipients by organ
  const demandCounts = (recipients ?? [])
    .filter((r) => r.status === 'verified')
    .reduce(
      (acc, r) => {
        const organ = r.requiredOrgan;
        acc[organ] = (acc[organ] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

  const data: ChartDataItem[] = organsList.map((organ) => ({
    organ,
    Supply: supplyCounts[organ] || 0,
    Demand: demandCounts[organ] || 0,
  }));

  const hasData = data.some((d) => d.Supply > 0 || d.Demand > 0);

  return (
    <div
      className="bg-white rounded-xl border p-5 flex flex-col h-full"
      style={{ borderColor: 'rgba(0,0,0,0.06)' }}
    >
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-zinc-900 mb-0.5">Organ Demand vs Supply</h2>
        <p className="text-xs text-zinc-500">
          Comparison of verified recipients (Demand) vs verified donors (Supply)
        </p>
      </div>

      {!hasData ? (
        <div className="h-[240px] flex items-center justify-center text-xs text-zinc-400">
          No data available for comparison
        </div>
      ) : (
        <div className="flex-1 min-h-[240px]">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
              <XAxis
                dataKey="organ"
                stroke="#a1a1aa"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#a1a1aa"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.02)' }} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span className="text-xs text-zinc-600 font-semibold">{value}</span>
                )}
              />
              <Bar
                dataKey="Demand"
                name="Demand (Recipients)"
                fill="#ff4d6d"
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
              <Bar
                dataKey="Supply"
                name="Supply (Donors)"
                fill="#22d3ee"
                radius={[4, 4, 0, 0]}
                barSize={12}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
