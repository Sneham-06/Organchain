'use client';
import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { BarChart3, RefreshCw, Activity, Heart, Award, ArrowUpRight } from 'lucide-react';
import OrganTypeChart from '../components/OrganTypeChart';
import OrganDemandSupplyChart from '../components/OrganDemandSupplyChart';

export default function AnalyticsPage() {
  const { donors, recipients, loading, loadData } = useDashboard();

  const totalDonors = donors.length;
  const verifiedDonorsCount = donors.filter((d) => d.status === 'verified').length;
  const pendingDonorsCount = donors.filter((d) => d.status === 'pending').length;

  const totalRecipients = recipients.length;
  const verifiedRecipientsCount = recipients.filter((r) => r.status === 'verified').length;
  const pendingRecipientsCount = recipients.filter((r) => r.status === 'pending').length;

  const criticalRecipientsCount = recipients.filter((r) => r.urgency === 'critical').length;
  const highRecipientsCount = recipients.filter((r) => r.urgency === 'high').length;
  const mediumRecipientsCount = recipients.filter((r) => r.urgency === 'medium').length;

  if (loading && donors.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">Computing analytics models...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.2)' }}
          >
            <BarChart3 size={20} style={{ color: '#ec4899' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Transplant Analytics
            </h1>
            <p className="text-xs text-muted-foreground">
              Statistical summary of registrations, queue urgency, and matching metrics
            </p>
          </div>
        </div>

        <button
          onClick={() => loadData(true)}
          className="p-2 rounded-xl border border-black/10 hover:bg-black/5 transition-colors flex items-center justify-center cursor-pointer"
          title="Refresh analytics data"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          className="bg-white rounded-xl p-5 border flex items-center gap-4"
          style={{ borderColor: 'rgba(0,0,0,0.06)' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(14,165,233,0.1)' }}
          >
            <Heart size={18} className="text-sky-500" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Total Donors</p>
            <h3 className="text-xl font-bold text-gray-900 mt-0.5">{totalDonors}</h3>
            <p className="text-xs text-gray-400 mt-1">
              {verifiedDonorsCount} verified · {pendingDonorsCount} pending
            </p>
          </div>
        </div>

        <div
          className="bg-white rounded-xl p-5 border flex items-center gap-4"
          style={{ borderColor: 'rgba(0,0,0,0.06)' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(251,113,133,0.1)' }}
          >
            <Activity size={18} className="text-rose-500" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Total Recipients</p>
            <h3 className="text-xl font-bold text-gray-900 mt-0.5">{totalRecipients}</h3>
            <p className="text-xs text-gray-400 mt-1">
              {verifiedRecipientsCount} verified · {pendingRecipientsCount} pending
            </p>
          </div>
        </div>

        <div
          className="bg-white rounded-xl p-5 border flex items-center gap-4"
          style={{ borderColor: 'rgba(0,0,0,0.06)' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(139,92,246,0.1)' }}
          >
            <Award size={18} className="text-violet-500" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-semibold">Critical Urgency</p>
            <h3 className="text-xl font-bold text-gray-900 mt-0.5">{criticalRecipientsCount}</h3>
            <p className="text-xs text-gray-400 mt-1">
              {highRecipientsCount} high · {mediumRecipientsCount} medium urgency
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Organ Distribution Chart */}
        <div className="flex flex-col">
          <OrganTypeChart donors={donors} />
        </div>

        {/* Urgency Summary Details */}
        <div
          className="bg-white rounded-xl border p-5 space-y-4"
          style={{
            borderColor: 'rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-900 mb-0.5">
                Waitlist Urgency Breakdown
              </h2>
              <p className="text-xs text-gray-500">Recipients categorized by clinical urgency</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  label: 'Critical Priority',
                  count: criticalRecipientsCount,
                  pct: totalRecipients
                    ? Math.round((criticalRecipientsCount / totalRecipients) * 100)
                    : 0,
                  color: '#fb7185',
                },
                {
                  label: 'High Priority',
                  count: highRecipientsCount,
                  pct: totalRecipients
                    ? Math.round((highRecipientsCount / totalRecipients) * 100)
                    : 0,
                  color: '#fbbf24',
                },
                {
                  label: 'Medium Priority',
                  count: mediumRecipientsCount,
                  pct: totalRecipients
                    ? Math.round((mediumRecipientsCount / totalRecipients) * 100)
                    : 0,
                  color: '#0ea5e9',
                },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>{item.label}</span>
                    <span className="tabular-nums">
                      {item.count} ({item.pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-50 border">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${item.pct}%`, background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <ArrowUpRight size={12} className="text-emerald-500" /> Auto-updates with clinical
              triage
            </span>
            <span className="font-mono text-gray-400">
              Total list: {totalRecipients} candidates
            </span>
          </div>
        </div>
      </div>

      {/* Demand vs Supply Chart */}
      <div>
        <OrganDemandSupplyChart donors={donors} recipients={recipients} />
      </div>
    </div>
  );
}
