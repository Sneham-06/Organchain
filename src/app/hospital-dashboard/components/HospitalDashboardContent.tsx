'use client';
import React from 'react';
import HospitalKpiRow from './HospitalKpiRow';
import PendingDonorsTable from './PendingDonorsTable';
import PendingRecipientsTable from './PendingRecipientsTable';
import VerifiedDonorsTable from './VerifiedDonorsTable';
import VerifiedRecipientsTable from './VerifiedRecipientsTable';
import BlockchainTransactionLog from './BlockchainTransactionLog';
import OrganTypeChart from './OrganTypeChart';
import { Activity } from 'lucide-react';

export default function HospitalDashboardContent() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'rgba(0, 212, 255, 0.12)',
                border: '1px solid rgba(0, 212, 255, 0.25)',
                boxShadow: '0 0 15px rgba(0, 212, 255, 0.15)',
              }}
            >
              <Activity size={20} style={{ color: '#00d4ff' }} />
            </div>
            <h1 className="text-2xl font-bold" style={{ color: '#e2eaf8', letterSpacing: '-0.02em' }}>
              Hospital Dashboard
            </h1>
          </div>
          <p className="text-sm ml-13" style={{ color: 'rgba(107, 138, 173, 0.8)', marginLeft: '52px' }}>
            Apollo Hospitals, Chennai — Transplant Coordination Unit
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: 'rgba(0, 255, 136, 0.08)',
              border: '1px solid rgba(0, 255, 136, 0.2)',
              boxShadow: '0 0 15px rgba(0, 255, 136, 0.08)',
            }}
          >
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
            <span className="text-xs font-bold" style={{ color: '#00ff88' }}>
              Block #4,821,093 Synced
            </span>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <HospitalKpiRow />

      {/* Pending queues + chart */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <PendingDonorsTable />
          <PendingRecipientsTable />
        </div>
        <div className="space-y-5">
          <OrganTypeChart />
          <BlockchainTransactionLog />
        </div>
      </div>

      {/* Verified tables */}
      <VerifiedDonorsTable />
      <VerifiedRecipientsTable />
    </div>
  );
}