'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const OrganDemandSupplyChartInner = dynamic(() => import('./OrganDemandSupplyChartInner'), {
  ssr: false,
  loading: () => (
    <div
      className="bg-white rounded-xl border p-5 flex flex-col h-full animate-pulse"
      style={{ borderColor: 'rgba(0,0,0,0.06)' }}
    >
      <div className="h-6 w-40 bg-zinc-200 rounded mb-4" />
      <div className="h-[240px] bg-zinc-100 rounded" />
    </div>
  ),
});

export default function OrganDemandSupplyChart({
  donors,
  recipients,
}: {
  donors: any[];
  recipients: any[];
}) {
  return <OrganDemandSupplyChartInner donors={donors} recipients={recipients} />;
}
