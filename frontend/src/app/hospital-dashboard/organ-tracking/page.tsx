'use client';
import React, { useState, useMemo } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { useAuth } from '@/context/AuthContext';
import {
  Truck,
  Thermometer,
  Clock,
  MapPin,
  CheckCircle2,
  Navigation,
  RefreshCw,
} from 'lucide-react';

interface TrackItem {
  id: string;
  organ: string;
  bloodGroup: string;
  source: string;
  destination: string;
  status: 'procured' | 'transit' | 'delivered' | 'completed';
  temp: number;
  timeRemaining: string;
  eta: string;
  progress: number;
  donorName: string;
  recipientName: string;
}

// Deterministic temp by organ type
function organTemp(organ: string): number {
  const temps: Record<string, number> = {
    Kidney: 3.4,
    Liver: 4.1,
    Heart: 2.8,
    Lung: 3.0,
    Pancreas: 3.7,
  };
  return temps[organ] ?? 4.0;
}

// Demo-mode fallback data
const demoTracks: TrackItem[] = [
  {
    id: 'TRK-9832',
    organ: 'Kidney',
    bloodGroup: 'O+',
    source: 'Apollo Hospitals, Chennai',
    destination: 'Manipal Hospitals, Bengaluru',
    status: 'transit',
    temp: 3.4,
    timeRemaining: '1h 45m',
    eta: '02:30 AM',
    progress: 65,
    donorName: 'Aditya Kumar',
    recipientName: 'Kavitha Subramaniam',
  },
  {
    id: 'TRK-4812',
    organ: 'Liver',
    bloodGroup: 'A+',
    source: 'Fortis Hospital, Mumbai',
    destination: 'Apollo Hospitals, Chennai',
    status: 'procured',
    temp: 4.1,
    timeRemaining: '4h 10m',
    eta: '05:00 AM',
    progress: 15,
    donorName: 'Neha Singh',
    recipientName: 'Ramesh Iyer',
  },
  {
    id: 'TRK-1209',
    organ: 'Heart',
    bloodGroup: 'O-',
    source: 'AIIMS, New Delhi',
    destination: 'Apollo Hospitals, Chennai',
    status: 'delivered',
    temp: 3.8,
    timeRemaining: '0m',
    eta: 'Delivered',
    progress: 100,
    donorName: 'Mohan Rao',
    recipientName: 'Lakshmi Venkataraman',
  },
];

const statusColor: Record<string, string> = {
  procured: '#fbbf24',
  transit: '#6366f1',
  delivered: '#34d399',
  completed: '#0ea5e9',
};

const steps = [
  { label: 'Organ Procured', desc: 'Surgically retrieved & preserved', status: 'procured' },
  { label: 'In Transit', desc: 'Secure medical courier routing', status: 'transit' },
  { label: 'Delivered', desc: 'Received at recipient facility', status: 'delivered' },
  { label: 'Transplanted', desc: 'Successfully grafted to recipient', status: 'completed' },
];

function getStepIndex(status: string) {
  if (status === 'procured') return 0;
  if (status === 'transit') return 1;
  if (status === 'delivered') return 2;
  return 3;
}

export default function OrganTrackingPage() {
  const { profile } = useAuth();
  const { donors, recipients, demoMode, loading, loadData } = useDashboard();

  const hospitalName = profile?.hospital_name || '';

  // ── Build real track items from verified donors ───────────────
  const liveTracks = useMemo<TrackItem[]>(() => {
    const verifiedDonors = donors.filter((d) => d.status === 'verified');

    return verifiedDonors.map((d, i) => {
      const isMatched = d.matchStatus === 'matched';

      // Try to find a matching verified recipient (same organ + blood group)
      const matchedRecipient = recipients.find(
        (r) =>
          r.status === 'verified' && r.requiredOrgan === d.organ && r.bloodGroup === d.bloodGroup
      );

      const status: TrackItem['status'] = isMatched ? 'transit' : 'procured';
      const progress = isMatched ? 55 : 15;

      return {
        id: `TRK-${d.id.slice(0, 4).toUpperCase()}${i}`,
        organ: d.organ,
        bloodGroup: d.bloodGroup,
        source: d.hospital || hospitalName,
        destination:
          matchedRecipient?.hospital || (isMatched ? 'Recipient Hospital' : 'Pending Assignment'),
        status,
        temp: organTemp(d.organ),
        timeRemaining: isMatched ? '2h 30m' : 'Awaiting match',
        eta: isMatched ? 'In Progress' : 'TBD',
        progress,
        donorName: d.name,
        recipientName: matchedRecipient?.name || (isMatched ? 'Matched Recipient' : '—'),
      };
    });
  }, [donors, recipients, hospitalName]);

  const tracks = demoMode ? demoTracks : liveTracks;

  const [activeId, setActiveId] = useState<string>('');
  const effectiveActiveId = activeId || tracks[0]?.id || '';
  const activeTrack = tracks.find((t) => t.id === effectiveActiveId) || tracks[0];

  // ── Empty state ───────────────────────────────────────────────
  if (!loading && tracks.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <Truck size={20} style={{ color: '#6366f1' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Organ Transit Tracking
            </h1>
            <p className="text-xs text-muted-foreground">
              Real-time cold-chain temperature telemetry and delivery logistics
            </p>
          </div>
        </div>

        <div
          className="bg-white rounded-2xl border p-12 text-center space-y-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <Truck size={48} className="mx-auto text-indigo-300 animate-bounce" />
          <h3 className="text-lg font-bold text-gray-900">No Active Transfers</h3>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            Verified donors will appear here as active organ transfers. Approve a donor to begin
            tracking.
          </p>
          <button
            onClick={loadData}
            className="flex items-center gap-2 mx-auto px-4 py-2 rounded-xl text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)' }}
          >
            <RefreshCw size={13} /> Refresh Data
          </button>
        </div>
      </div>
    );
  }

  // ── Loading state ─────────────────────────────────────────────
  if (loading && tracks.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-indigo-400" size={28} />
        <p className="text-sm text-muted-foreground animate-pulse">Loading organ transfers…</p>
      </div>
    );
  }

  const activeStepIndex = getStepIndex(activeTrack?.status ?? 'procured');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <Truck size={20} style={{ color: '#6366f1' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Organ Transit Tracking
            </h1>
            <p className="text-xs text-muted-foreground">
              Real-time cold-chain temperature telemetry and delivery logistics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {demoMode && (
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(251,191,36,0.1)',
                color: '#fbbf24',
                border: '1px solid rgba(251,191,36,0.2)',
              }}
            >
              ⚠ Demo Mode
            </span>
          )}
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              background: 'rgba(99,102,241,0.08)',
              color: '#6366f1',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            {tracks.length} Active Transfer{tracks.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
            style={{
              background: 'rgba(99,102,241,0.08)',
              color: '#6366f1',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            <RefreshCw size={12} /> Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Transfer list */}
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
            Active Transfers
          </p>
          <div className="space-y-3">
            {tracks.map((track) => {
              const isActive = track.id === effectiveActiveId;
              const sColor = statusColor[track.status] ?? '#6366f1';
              return (
                <button
                  key={track.id}
                  onClick={() => setActiveId(track.id)}
                  className={[
                    'w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer',
                    isActive ? 'active-transfer-card' : 'inactive-transfer-card',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-400 font-mono">{track.id}</span>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: `${sColor}15`, color: sColor }}
                    >
                      {track.status.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {track.organ} ({track.bloodGroup})
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 truncate">
                    Destination: {track.destination}
                  </p>
                  {!demoMode && (
                    <p className="text-xs text-gray-400 mt-0.5 truncate">
                      Donor: {track.donorName}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right — Details */}
        {activeTrack && (
          <div className="lg:col-span-2 space-y-6">
            <div
              className="bg-white rounded-2xl border p-6 space-y-6"
              style={{ borderColor: 'var(--border)' }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <span className="text-xs font-bold text-gray-400 font-mono">
                    TRACKING ID: {activeTrack.id}
                  </span>
                  <h2 className="text-xl font-bold text-gray-900 mt-0.5">
                    {activeTrack.organ} Transit Details
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {activeTrack.donorName} → {activeTrack.recipientName}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-gray-50">
                    <Thermometer size={14} className="text-red-500" />
                    <span className="text-xs font-bold text-gray-700">{activeTrack.temp}°C</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-gray-50">
                    <Clock size={14} className="text-indigo-500" />
                    <span className="text-xs font-bold text-gray-700">
                      {activeTrack.timeRemaining}
                    </span>
                  </div>
                </div>
              </div>

              {/* Route info */}
              <div
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: 'rgba(99,102,241,0.03)',
                  border: '1px solid rgba(99,102,241,0.1)',
                }}
              >
                <MapPin size={14} className="text-indigo-400 flex-shrink-0" />
                <div className="flex-1 min-w-0 text-xs">
                  <span className="font-semibold text-gray-700 truncate block">
                    {activeTrack.source}
                  </span>
                  <span className="text-gray-400">→ {activeTrack.destination}</span>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-lg"
                  style={{
                    background: `${statusColor[activeTrack.status] ?? '#6366f1'}15`,
                    color: statusColor[activeTrack.status] ?? '#6366f1',
                  }}
                >
                  ETA: {activeTrack.eta}
                </span>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-gray-500">
                  <span>Route Progress</span>
                  <span>{activeTrack.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${activeTrack.progress}%`,
                      background: 'linear-gradient(90deg, #6366f1, #a78bfa)',
                    }}
                  />
                </div>
              </div>

              {/* Map placeholder */}
              <div className="h-40 rounded-xl border relative overflow-hidden bg-slate-50 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 pointer-events-none dot-pattern" />
                <div className="text-center z-10 space-y-2">
                  <Navigation size={24} className="mx-auto text-indigo-500 animate-pulse" />
                  <p className="text-xs font-bold text-gray-600">
                    Secure Courier Dispatch — Active Route
                  </p>
                  <p className="text-xs text-gray-400">
                    {activeTrack.source} → {activeTrack.destination}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Milestone Timeline
                </h3>
                <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                  {steps.map((step, index) => {
                    const isDone = index <= activeStepIndex;
                    return (
                      <div key={step.label} className="relative flex items-start gap-4">
                        <div
                          className="absolute -left-[22px] top-1 w-3.5 h-3.5 rounded-full border-2 bg-white flex items-center justify-center transition-colors duration-300"
                          style={{ borderColor: isDone ? '#6366f1' : 'var(--border)' }}
                        >
                          {isDone && (
                            <div
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ background: '#6366f1' }}
                            />
                          )}
                        </div>
                        <div>
                          <p
                            className="text-sm font-semibold leading-none"
                            style={{ color: isDone ? '#09090b' : '#a1a1aa' }}
                          >
                            {step.label}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
