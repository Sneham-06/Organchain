'use client';
import React from 'react';
import dynamic from 'next/dynamic';
import { Recipient } from './AIMatchingContent';

interface Props {
  recipient: Recipient;
}

const ScoreBreakdownChartInner = dynamic(
  () => import('./ScoreBreakdownChartInner'),
  {
    ssr: false,
    loading: () => (
      <div className="card p-5">
        <div className="h-6 w-48 bg-muted rounded animate-pulse mb-4" />
        <div className="h-56 bg-muted rounded animate-pulse" />
      </div>
    ),
  }
);

export default function ScoreBreakdownChart({ recipient }: Props) {
  return <ScoreBreakdownChartInner recipient={recipient} />;
}