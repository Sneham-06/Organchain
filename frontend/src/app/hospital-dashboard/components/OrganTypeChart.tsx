'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const OrganTypeChartInner = dynamic(
  () => import('./OrganTypeChartInner'),
  { ssr: false, loading: () => (
    <div className="card p-5">
      <div className="h-6 w-40 bg-muted rounded animate-pulse mb-4" />
      <div className="h-48 bg-muted rounded animate-pulse" />
    </div>
  ) }
);

export default function OrganTypeChart({ donors }: { donors: any[] }) {
  return <OrganTypeChartInner donors={donors} />;
}