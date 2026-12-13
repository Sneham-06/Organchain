'use client';
import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { useAuth } from '@/context/AuthContext';
import HospitalKpiRow from './HospitalKpiRow';
import PendingDonorsTable from './PendingDonorsTable';
import PendingRecipientsTable from './PendingRecipientsTable';
import VerifiedDonorsTable from './VerifiedDonorsTable';
import VerifiedRecipientsTable from './VerifiedRecipientsTable';
import BlockchainTransactionLog from './BlockchainTransactionLog';
import OrganTypeChart from './OrganTypeChart';
import Link from 'next/link';
import {
  Activity,
  Brain,
  Cpu,
  Zap,
  TrendingUp,
  Shield,
  Database,
  RefreshCw,
  Globe,
} from 'lucide-react';
import { matchingService } from '@/services/matching';

// ── COMPONENT HELPER ─────────────────────────────────────────
function ScoreRing({
  score,
  label,
  color,
  size = 64,
}: {
  score: number;
  label: string;
  color: string;
  size?: number;
}) {
  const [animScore, setAnimScore] = React.useState(0);
  const r = size / 2 - 6;
  const circ = 2 * Math.PI * r;
  const pct = animScore / 100;

  React.useEffect(() => {
    const timer = setTimeout(() => {
      let s = 0;
      const inc = setInterval(() => {
        s = Math.min(s + 2, score);
        setAnimScore(s);
        if (s >= score) clearInterval(inc);
      }, 20);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="5"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - pct)}
            style={{ transition: 'stroke-dashoffset 0.05s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold tabular-nums" style={{ color }}>
            {animScore}%
          </span>
        </div>
      </div>
      <span
        className="text-xs text-center leading-tight"
        style={{ color: '#71717a', maxWidth: size + 8 }}
      >
        {label}
      </span>
    </div>
  );
}

function UrgencyMeter({ level, label, color }: { level: number; label: string; color: string }) {
  const [anim, setAnim] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setAnim(level), 200);
    return () => clearTimeout(t);
  }, [level]);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-xs mb-0.5">
        <span style={{ color: '#71717a' }}>{label}</span>
        <span className="font-bold" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: 'rgba(0,0,0,0.06)' }}>
        <div
          className="h-1.5 rounded-full score-bar"
          style={{
            width: `${anim}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

function Particles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1.5,
            height: Math.random() * 3 + 1.5,
            left: `${10 + i * 11}%`,
            top: `${15 + (i % 3) * 25}%`,
            background: i % 2 === 0 ? 'rgba(14,165,233,0.2)' : 'rgba(139,92,246,0.2)',
            animation: `particleDrift ${5 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function HospitalDashboardContent() {
  const { profile, role } = useAuth();
  const isAdmin = role === 'hospital_admin';

  const {
    donors,
    recipients,
    transactions,
    loading,
    demoMode,
    dataError,
    blockHeight,
    tick,
    loadData,
    handleRegisterDonor,
    handleRegisterRecipient,
    handleApproveDonor,
    handleRejectDonor,
    handleApproveRecipient,
    handleRejectRecipient,
  } = useDashboard();

  // Live Match State
  const [topMatch, setTopMatch] = useState<any>(null);
  const [loadingMatch, setLoadingMatch] = useState(true);

  React.useEffect(() => {
    if (demoMode) {
      setTopMatch(null);
      setLoadingMatch(false);
      return;
    }
    const fetchTopMatch = async () => {
      try {
        setLoadingMatch(true);
        const res = (await matchingService.getResults()) as any;
        if (res?.success && res?.data && res.data.length > 0) {
          setTopMatch(res.data[0]); // Best overall match
        } else {
          setTopMatch(null);
        }
      } catch (err) {
        console.warn('Failed to load real matches for dashboard:', err);
        setTopMatch(null);
      } finally {
        setLoadingMatch(false);
      }
    };
    fetchTopMatch();
    // Re-fetch whenever donors or recipients list changes (new approvals, etc.)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoMode, donors.length, recipients.length, transactions.length]);

  // Modal Open/Close States
  const [isDonorModalOpen, setIsDonorModalOpen] = useState(false);
  const [isRecipientModalOpen, setIsRecipientModalOpen] = useState(false);

  // Donor Form States
  const [donorName, setDonorName] = useState('');
  const [donorAge, setDonorAge] = useState('');
  const [donorBloodGroup, setDonorBloodGroup] = useState('O+');
  const [donorOrgan, setDonorOrgan] = useState('Kidney');
  const [donorSmokingStatus, setDonorSmokingStatus] = useState('Non-smoker');
  const [donorMedicalConditions, setDonorMedicalConditions] = useState('');

  // Recipient Form States
  const [recipientName, setRecipientName] = useState('');
  const [recipientBloodGroup, setRecipientBloodGroup] = useState('O+');
  const [recipientOrgan, setRecipientOrgan] = useState('Kidney');
  const [recipientUrgency, setRecipientUrgency] = useState<'critical' | 'high' | 'medium' | 'low'>(
    'medium'
  );
  const [recipientWaitingTime, setRecipientWaitingTime] = useState('');
  const [recipientMedicalConditions, setRecipientMedicalConditions] = useState('');

  const onRegisterDonorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = parseInt(donorAge);
    if (!donorName || isNaN(ageNum)) return;

    const success = await handleRegisterDonor({
      name: donorName,
      age: ageNum,
      bloodGroup: donorBloodGroup,
      organ: donorOrgan,
      smokingStatus: donorSmokingStatus,
      medicalConditions: donorMedicalConditions,
    });

    if (success) {
      setDonorName('');
      setDonorAge('');
      setDonorBloodGroup('O+');
      setDonorOrgan('Kidney');
      setDonorSmokingStatus('Non-smoker');
      setDonorMedicalConditions('');
      setIsDonorModalOpen(false);
    }
  };

  const onRegisterRecipientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const waitDays = parseInt(recipientWaitingTime);
    if (!recipientName || isNaN(waitDays)) return;

    const success = await handleRegisterRecipient({
      name: recipientName,
      bloodGroup: recipientBloodGroup,
      organ: recipientOrgan,
      urgency: recipientUrgency,
      waitingTime: waitDays,
      medicalConditions: recipientMedicalConditions,
    });

    if (success) {
      setRecipientName('');
      setRecipientBloodGroup('O+');
      setRecipientOrgan('Kidney');
      setRecipientUrgency('medium');
      setRecipientWaitingTime('');
      setRecipientMedicalConditions('');
      setIsRecipientModalOpen(false);
    }
  };

  const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
  const { searchQuery } = useDashboard();
  const hospitalDonors = donors.filter((d) => d.hospital === hospitalName);
  const hospitalRecipients = recipients.filter((r) => r.hospital === hospitalName);

  // Apply search query filtering
  const filteredDonors = hospitalDonors.filter(
    (d) =>
      !searchQuery ||
      d.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      d.organ?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      d.bloodGroup?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  const filteredRecipients = hospitalRecipients.filter(
    (r) =>
      !searchQuery ||
      r.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      r.requiredOrgan?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      r.bloodGroup?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  const filteredTransactions = transactions.filter(
    (tx) =>
      !searchQuery ||
      tx.entity?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      tx.type?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      tx.hash?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  const pendingDonors = filteredDonors.filter((d) => d.status === 'pending');
  const verifiedDonors = filteredDonors.filter((d) => d.status === 'verified');

  const pendingRecipients = filteredRecipients.filter((r) => r.status === 'pending');
  const verifiedRecipients = filteredRecipients.filter((r) => r.status === 'verified');
  const criticalRecipientsCount = pendingRecipients.filter((r) => r.urgency === 'critical').length;

  // Dynamically populated feed based on database records or mock data
  const donorNameEvent = pendingDonors[0]?.name;
  const recipientNameEvent = pendingRecipients[0]?.name;

  const systemEvents = !demoMode
    ? transactions.length > 0
      ? transactions.slice(0, 4).map((tx) => {
          let color = '#0ea5e9';
          let icon = Zap;
          if (tx.type === 'Match Confirmed') {
            color = '#34d399';
            icon = Brain;
          } else if (tx.type === 'Allocation') {
            color = '#a78bfa';
            icon = Cpu;
          } else if (tx.type === 'Recipient Approval') {
            color = '#fb7185';
            icon = Activity;
          } else if (tx.type === 'Donor Approval') {
            color = '#fbbf24';
            icon = Shield;
          }

          return {
            id: tx.id,
            msg: `${tx.type}: ${tx.entity}`,
            color,
            icon,
            time: tx.timestamp,
          };
        })
      : [
          {
            id: 'h1',
            msg: 'System online & connected to database.',
            color: '#34d399',
            icon: Shield,
            time: 'Status',
          },
          {
            id: 'h2',
            msg: `Listening for transactions at block #${blockHeight.toLocaleString()}`,
            color: '#0ea5e9',
            icon: Zap,
            time: 'Live',
          },
        ]
    : [
        {
          id: 1,
          msg: 'AI matched Kidney O+ · Score 94.2%',
          color: '#34d399',
          icon: Brain,
          time: '2s ago',
        },
        {
          id: 2,
          msg: `Block #${(blockHeight - 1).toLocaleString()} confirmed on chain`,
          color: '#0ea5e9',
          icon: Zap,
          time: '8s ago',
        },
        {
          id: 3,
          msg: `Urgency re-score: ${recipientNameEvent || 'Kavitha S.'} → CRITICAL`,
          color: '#fb7185',
          icon: Activity,
          time: '22s ago',
        },
        {
          id: 4,
          msg: `Donor ${donorNameEvent || 'Arjun Mehta'} pending approval`,
          color: '#fbbf24',
          icon: Shield,
          time: '1m ago',
        },
      ];

  if (loading && donors.length === 0) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">
          Syncing with blockchain ledger...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* ── PAGE HEADER ── */}
      <div
        className="relative rounded-2xl overflow-hidden p-6"
        style={{
          background:
            'linear-gradient(135deg, rgba(34,211,238,0.03) 0%, rgba(167,139,250,0.02) 50%, rgba(52,211,153,0.02) 100%)',
          border: '1px solid var(--dash-border)',
        }}
      >
        <Particles />
        <div className="absolute inset-0 scan-line pointer-events-none" />

        <div className="relative flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(14,165,233,0.05)',
                  border: '1px solid rgba(34,211,238,0.15)',
                }}
              >
                <Activity size={22} style={{ color: '#0ea5e9' }} />
              </div>
              <div
                className="absolute inset-0 rounded-xl animate-ping opacity-20"
                style={{ border: '1px solid rgba(34,211,238,0.4)' }}
              />
            </div>
            <div>
              <h1
                className="text-2xl font-extrabold"
                style={{ color: '#18181b', letterSpacing: '-0.02em' }}
              >
                Hospital <span className="gradient-text-cyan-violet">Dashboard</span>
              </h1>
              <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>
                {hospitalName} — Transplant Coordination Unit
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Public Website Button */}
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer hover:opacity-85"
              style={{
                background: 'rgba(14,165,233,0.08)',
                border: '1px solid rgba(14,165,233,0.25)',
                color: '#0284c7',
              }}
              title="Visit OrganChain public landing page"
            >
              <Globe size={13} />
              Public Website ↗
            </Link>

            {isAdmin && (
              <>
                <button
                  onClick={() => setIsDonorModalOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
                    color: '#ffffff',
                    boxShadow: '0 4px 10px rgba(139,92,246,0.15)',
                  }}
                >
                  + Register Donor
                </button>
                <button
                  onClick={() => setIsRecipientModalOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
                    color: '#ffffff',
                    boxShadow: '0 4px 10px rgba(139,92,246,0.15)',
                  }}
                >
                  + Register Recipient
                </button>
              </>
            )}

            {/* API Connection Indicator */}
            <button
              onClick={loadData}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all hover:bg-black/5"
              style={{
                background: dataError
                  ? 'rgba(248,113,113,0.08)'
                  : demoMode
                    ? 'rgba(251,191,36,0.06)'
                    : 'rgba(52,211,153,0.06)',
                border: dataError
                  ? '1px solid rgba(248,113,113,0.25)'
                  : demoMode
                    ? '1px solid rgba(251,191,36,0.2)'
                    : '1px solid rgba(52,211,153,0.2)',
                color: dataError ? '#f87171' : demoMode ? '#fbbf24' : '#34d399',
              }}
              title={dataError || 'Click to reconnect / refresh database'}
            >
              <Database size={12} />
              {dataError ? 'API Unavailable' : demoMode ? 'Demo Mode (Mock)' : 'Database Connected'}
            </button>

            <div
              className="flex items-center gap-2 px-3 py-2 rounded-full"
              style={{
                background: 'rgba(52,211,153,0.05)',
                border: '1px solid rgba(52,211,153,0.15)',
              }}
            >
              <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#34d399' }} />
              <span className="text-xs font-semibold" style={{ color: '#34d399' }}>
                Block #{blockHeight.toLocaleString()}
              </span>
            </div>
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-full"
              style={{
                background: 'rgba(139,92,246,0.05)',
                border: '1px solid rgba(167,139,250,0.15)',
              }}
            >
              <Brain size={12} style={{ color: '#8b5cf6' }} />
              <span className="text-xs font-semibold" style={{ color: '#8b5cf6' }}>
                AI Engine Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI ROW ── */}
      <HospitalKpiRow
        pendingDonorsCount={pendingDonors.length}
        pendingRecipientsCount={pendingRecipients.length}
        verifiedDonorsCount={verifiedDonors.length}
        verifiedRecipientsCount={verifiedRecipients.length}
        criticalRecipientsCount={criticalRecipientsCount}
      />

      {/* ── AI MATCHING PANEL + SYSTEM FEED ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* AI Visualization */}
        <div className="lg:col-span-2 rounded-xl p-5 relative overflow-hidden dash-card">
          <div
            className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />

          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Brain size={16} style={{ color: '#8b5cf6' }} />
              <h2 className="text-sm font-semibold" style={{ color: '#09090b' }}>
                AI Compatibility Analysis
              </h2>
              {topMatch && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{
                    background: 'rgba(52,211,153,0.1)',
                    color: '#34d399',
                    border: '1px solid rgba(52,211,153,0.2)',
                  }}
                >
                  Live · Best Match
                </span>
              )}
            </div>
            <div
              className="flex items-center gap-2 px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(139,92,246,0.05)',
                border: '1px solid rgba(167,139,250,0.15)',
              }}
            >
              <Cpu size={11} style={{ color: '#8b5cf6' }} />
              <span className="text-xs font-medium" style={{ color: '#8b5cf6' }}>
                {demoMode ? 'Demo Mode' : topMatch ? 'Top Match Scores' : 'Awaiting Match Data'}
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: '#8b5cf6',
                  animation: 'pulseDotRed 1.2s ease-in-out infinite',
                }}
              />
            </div>
          </div>

          {/* Score rings */}
          <div className="flex items-center gap-6 flex-wrap mb-6">
            {!demoMode && !topMatch ? (
              // DB connected but no matches yet — show empty state
              loadingMatch ? (
                <div className="flex items-center gap-3 w-full py-4">
                  <div className="w-6 h-6 rounded-full border-2 border-violet-300 border-t-violet-600 animate-spin" />
                  <p className="text-xs text-zinc-400">Loading match analysis from database…</p>
                </div>
              ) : (
                <div className="w-full py-4 text-center">
                  <p className="text-sm font-semibold text-zinc-400 mb-1">
                    No AI matches computed yet
                  </p>
                  <p className="text-xs text-zinc-400">
                    Approve a donor &amp; recipient, then run AI matching to see live scores here.
                  </p>
                </div>
              )
            ) : (
              // Show real match scores (or demo fallback)
              <>
                <ScoreRing
                  score={topMatch ? topMatch.blood_compatibility : 94}
                  label="Blood Compatibility"
                  color="#22d3ee"
                />
                <ScoreRing
                  score={topMatch ? topMatch.tissue_match : 87}
                  label="Tissue Match"
                  color="#a78bfa"
                />
                <ScoreRing
                  score={topMatch ? topMatch.organ_viability : 76}
                  label="Organ Viability"
                  color="#34d399"
                />
                <ScoreRing
                  score={topMatch ? topMatch.urgency_score : 99}
                  label="Urgency Score"
                  color="#fb7185"
                  size={64}
                />
                <ScoreRing
                  score={topMatch ? topMatch.wait_time_rank : 82}
                  label="Wait Time Rank"
                  color="#fbbf24"
                />
              </>
            )}
          </div>

          {/* Urgency meters */}
          <div className="space-y-3">
            <p className="section-label-dash mb-2">Live Urgency Meters</p>
            {!demoMode && verifiedRecipients.length > 0 ? (
              verifiedRecipients.slice(0, 5).map((r) => {
                const urgencyMap: Record<string, number> = {
                  critical: 99,
                  high: 80,
                  medium: 55,
                  low: 30,
                };
                const colorMap: Record<string, string> = {
                  critical: '#fb7185',
                  high: '#fbbf24',
                  medium: '#22d3ee',
                  low: '#a78bfa',
                };
                return (
                  <UrgencyMeter
                    key={r.id}
                    level={urgencyMap[r.urgency] || 50}
                    label={`${r.name} — ${r.requiredOrgan} (${r.urgency.toUpperCase()})`}
                    color={colorMap[r.urgency] || '#a78bfa'}
                  />
                );
              })
            ) : !demoMode ? (
              <p
                className="text-xs text-zinc-400 py-6 text-center border border-dashed rounded-lg border-zinc-200"
                style={{ background: '#fafafa' }}
              >
                No verified recipients registered for your hospital yet.
              </p>
            ) : (
              <>
                <UrgencyMeter level={99} label="Kavitha S. — Kidney (Critical)" color="#fb7185" />
                <UrgencyMeter level={84} label="Lakshmi V. — Heart (Critical)" color="#fb7185" />
                <UrgencyMeter level={71} label="Ramesh I. — Liver (High)" color="#fbbf24" />
                <UrgencyMeter level={52} label="Anitha C. — Kidney (High)" color="#fbbf24" />
                <UrgencyMeter level={38} label="Suresh B. — Lung (Medium)" color="#22d3ee" />
              </>
            )}
          </div>

          {/* Top AI match */}
          {!demoMode && !topMatch ? (
            <div
              className="mt-5 p-3 rounded-lg flex items-center gap-3"
              style={{
                background: 'rgba(113,113,122,0.04)',
                border: '1px solid rgba(113,113,122,0.15)',
              }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-zinc-500">No Matches Computed</p>
                <p className="text-xs truncate text-zinc-400">
                  Register and verify donors & recipients to detect matches.
                </p>
              </div>
            </div>
          ) : (
            <div
              className="mt-5 p-3 rounded-lg flex items-center gap-3"
              style={{
                background: 'rgba(52,211,153,0.04)',
                border: '1px solid rgba(52,211,153,0.15)',
              }}
            >
              <div className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#34d399' }} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: '#34d399' }}>
                  {topMatch ? 'Top AI Match Detected' : 'Top AI Match Detected (Simulated)'}
                </p>
                <p className="text-xs truncate" style={{ color: 'var(--dash-muted)' }}>
                  {topMatch
                    ? `${topMatch.donor?.name || 'Unknown'} (${topMatch.donor?.blood_group || 'O+'}, ${topMatch.donor?.organ || 'Kidney'}) → ${topMatch.recipient?.name || 'Unknown'} · Score: `
                    : 'Aditya Kumar (O+, Kidney) → Kavitha Subramaniam · Score: '}
                  <span style={{ color: '#34d399', fontWeight: 'bold' }}>
                    {topMatch ? `${topMatch.overall_score}%` : '94.2%'}
                  </span>
                </p>
              </div>
              <TrendingUp size={14} style={{ color: '#34d399', flexShrink: 0 }} />
            </div>
          )}
        </div>

        {/* Live System Feed */}
        <div className="rounded-xl overflow-hidden dash-card">
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{ borderBottom: '1px solid var(--dash-border)', background: 'rgba(0,0,0,0.02)' }}
          >
            <div>
              <h2 className="text-sm font-semibold" style={{ color: '#09090b' }}>
                Live System Feed
              </h2>
              <p className="text-xs" style={{ color: 'var(--dash-muted)' }}>
                Real-time events
              </p>
            </div>
            <span
              className="flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full"
              style={{
                background: 'rgba(14,165,233,0.05)',
                border: '1px solid rgba(34,211,238,0.15)',
                color: '#0ea5e9',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full pulse-dot"
                style={{ background: '#0ea5e9' }}
              />
              LIVE
            </span>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--dash-border)' }}>
            {systemEvents.map((ev, i) => {
              const Icon = ev.icon;
              return (
                <div
                  key={ev.id}
                  className="px-4 py-3 flex items-start gap-3 tx-enter group transition-colors duration-150"
                  style={{ animationDelay: `${i * 80}ms` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.02)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${ev.color}15`, border: `1px solid ${ev.color}30` }}
                  >
                    <Icon size={13} style={{ color: ev.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-snug" style={{ color: '#09090b' }}>
                      {ev.msg}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#71717a' }}>
                      {ev.time}
                    </p>
                  </div>
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ background: ev.color, boxShadow: `0 0 4px ${ev.color}` }}
                  />
                </div>
              );
            })}
          </div>
          {/* Tick counter */}
          <div
            className="px-4 py-2 flex items-center gap-2"
            style={{ borderTop: '1px solid var(--dash-border)', background: 'rgba(0,0,0,0.02)' }}
          >
            <Cpu size={11} style={{ color: 'var(--dash-muted)' }} />
            <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--dash-muted)' }}>
              Uptime: {String(Math.floor(tick / 3600)).padStart(2, '0')}:
              {String(Math.floor((tick % 3600) / 60)).padStart(2, '0')}:
              {String(tick % 60).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* ── PENDING QUEUES ── */}
      <PendingDonorsTable
        donors={pendingDonors}
        onApprove={handleApproveDonor}
        onReject={handleRejectDonor}
      />
      <PendingRecipientsTable
        recipients={pendingRecipients}
        onApprove={handleApproveRecipient}
        onReject={handleRejectRecipient}
      />

      {/* ── VERIFIED TABLES ── */}
      <VerifiedDonorsTable donors={verifiedDonors} />
      <VerifiedRecipientsTable recipients={verifiedRecipients} />

      {/* ── BOTTOM ANALYTICS & BLOCKCHAIN LEDGER (Below Verified Recipients) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 pt-2">
        <div className="lg:col-span-2">
          <OrganTypeChart donors={filteredDonors} />
        </div>
        <div className="lg:col-span-3">
          <BlockchainTransactionLog transactions={filteredTransactions} blockHeight={blockHeight} />
        </div>
      </div>

      {/* ── REGISTER DONOR MODAL ── */}
      {isDonorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-black/10 shadow-2xl p-6 relative overflow-hidden transition-all transform scale-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{ color: '#09090b' }}>
                Register New Donor
              </h3>
              <button
                onClick={() => setIsDonorModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Add a new organ donor to the registry. The donor record will be saved in Supabase as
              pending verification.
            </p>

            <form onSubmit={onRegisterDonorSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arjun Mehta"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Age
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="120"
                    placeholder="e.g. 34"
                    value={donorAge}
                    onChange={(e) => setDonorAge(e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Blood Group
                  </label>
                  <select
                    value={donorBloodGroup}
                    onChange={(e) => setDonorBloodGroup(e.target.value)}
                    className="input-field"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Organ to Donate
                  </label>
                  <select
                    value={donorOrgan}
                    onChange={(e) => setDonorOrgan(e.target.value)}
                    className="input-field"
                  >
                    {['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas'].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Smoking Status
                  </label>
                  <select
                    value={donorSmokingStatus}
                    onChange={(e) => setDonorSmokingStatus(e.target.value)}
                    className="input-field"
                  >
                    {['Non-smoker', 'Former smoker', 'Current smoker'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                  Medical Conditions
                </label>
                <input
                  type="text"
                  placeholder="None / Mild Hypertension / etc."
                  value={donorMedicalConditions}
                  onChange={(e) => setDonorMedicalConditions(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDonorModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-black/10 text-gray-700 hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
                >
                  Register Donor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── REGISTER RECIPIENT MODAL ── */}
      {isRecipientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-black/10 shadow-2xl p-6 relative overflow-hidden transition-all transform scale-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{ color: '#09090b' }}>
                Register New Recipient
              </h3>
              <button
                onClick={() => setIsRecipientModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Add a new transplant recipient candidate. The recipient record will be saved in
              Supabase as pending verification.
            </p>

            <form onSubmit={onRegisterRecipientSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kavitha Subramaniam"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Required Organ
                  </label>
                  <select
                    value={recipientOrgan}
                    onChange={(e) => setRecipientOrgan(e.target.value)}
                    className="input-field"
                  >
                    {['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas'].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Blood Group
                  </label>
                  <select
                    value={recipientBloodGroup}
                    onChange={(e) => setRecipientBloodGroup(e.target.value)}
                    className="input-field"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Urgency Level
                  </label>
                  <select
                    value={recipientUrgency}
                    onChange={(e) => setRecipientUrgency(e.target.value as any)}
                    className="input-field"
                  >
                    {['critical', 'high', 'medium', 'low'].map((u) => (
                      <option key={u} value={u}>
                        {u.charAt(0).toUpperCase() + u.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                    Waiting Time (Days)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="e.g. 365"
                    value={recipientWaitingTime}
                    onChange={(e) => setRecipientWaitingTime(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: '#3f3f46' }}>
                  Medical Conditions
                </label>
                <input
                  type="text"
                  placeholder="e.g. End-stage renal disease"
                  value={recipientMedicalConditions}
                  onChange={(e) => setRecipientMedicalConditions(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRecipientModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold border border-black/10 text-gray-700 hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}
                >
                  Register Recipient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
