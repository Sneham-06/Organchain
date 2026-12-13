'use client';
import React, { useState, useMemo } from 'react';
import { Brain, RefreshCw, Zap, Sliders, RotateCcw } from 'lucide-react';
import DonorProfileCard from './DonorProfileCard';
import RecipientMatchTable from './RecipientMatchTable';
import SelectedMatchCard from './SelectedMatchCard';
import ScoreBreakdownChart from './ScoreBreakdownChart';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { formatErrorMessage } from '@/lib/formatError';

export interface Recipient {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  requiredOrgan: string;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  waitingTime: string;
  waitingYears: number;
  hospital: string;
  medicalCondition: string;
  compatibilityScore: number;
  urgencyScore: number;
  waitingScore: number;
  finalScore: number;
  aiConfidence: number;
}

const recipients: Recipient[] = [
  {
    id: 'match-recip-001',
    name: 'Kavitha Subramaniam',
    age: 41,
    bloodGroup: 'O+',
    requiredOrgan: 'Kidney',
    urgency: 'critical',
    waitingTime: '3.2 years',
    waitingYears: 3.2,
    hospital: 'Apollo Hospitals, Chennai',
    medicalCondition: 'End-stage renal disease',
    compatibilityScore: 96,
    urgencyScore: 99,
    waitingScore: 87,
    finalScore: 94.2,
    aiConfidence: 97,
  },
  {
    id: 'match-recip-002',
    name: 'Balasubramanian R.',
    age: 52,
    bloodGroup: 'O-',
    requiredOrgan: 'Kidney',
    urgency: 'high',
    waitingTime: '3.7 years',
    waitingYears: 3.7,
    hospital: 'Apollo Hospitals, Chennai',
    medicalCondition: 'Polycystic kidney disease',
    compatibilityScore: 88,
    urgencyScore: 82,
    waitingScore: 93,
    finalScore: 87.6,
    aiConfidence: 91,
  },
  {
    id: 'match-recip-003',
    name: 'Karthik Sundaram',
    age: 38,
    bloodGroup: 'O+',
    requiredOrgan: 'Kidney',
    urgency: 'critical',
    waitingTime: '4.1 years',
    waitingYears: 4.1,
    hospital: 'Apollo Hospitals, Chennai',
    medicalCondition: 'Chronic glomerulonephritis',
    compatibilityScore: 91,
    urgencyScore: 95,
    waitingScore: 96,
    finalScore: 93.8,
    aiConfidence: 94,
  },
  {
    id: 'match-recip-004',
    name: 'Muthukumar Selvam',
    age: 44,
    bloodGroup: 'B-',
    requiredOrgan: 'Kidney',
    urgency: 'low',
    waitingTime: '1.2 years',
    waitingYears: 1.2,
    hospital: 'Apollo Hospitals, Chennai',
    medicalCondition: 'Diabetic nephropathy',
    compatibilityScore: 74,
    urgencyScore: 45,
    waitingScore: 38,
    finalScore: 55.4,
    aiConfidence: 78,
  },
  {
    id: 'match-recip-005',
    name: 'Anitha Chandrasekaran',
    age: 35,
    bloodGroup: 'O-',
    requiredOrgan: 'Kidney',
    urgency: 'high',
    waitingTime: '4.0 years',
    waitingYears: 4.0,
    hospital: 'Apollo Hospitals, Chennai',
    medicalCondition: 'Polycystic kidney disease',
    compatibilityScore: 82,
    urgencyScore: 78,
    waitingScore: 95,
    finalScore: 84.1,
    aiConfidence: 88,
  },
];

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { donorService } from '@/services/donors';
import { recipientService } from '@/services/recipients';
import { matchingService } from '@/services/matching';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

export default function AIMatchingContent() {
  const { profile } = useAuth();
  const searchParams = useSearchParams();
  const queryDonorId = searchParams.get('donor_id');
  const [activeDonorId, setActiveDonorId] = useState<string>('');
  const supabase = createClient();

  const [donor, setDonor] = useState<any>(null);
  const [recipientsList, setRecipientsList] = useState<Recipient[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [approved, setApproved] = useState(false);
  const [approvedTx, setApprovedTx] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [blockHeight, setBlockHeight] = useState(4821093);

  // AI Matching Weights State
  const [compatWeight, setCompatWeight] = useState<number>(50);
  const [urgencyWeight, setUrgencyWeight] = useState<number>(30);
  const [waitWeight, setWaitWeight] = useState<number>(20);

  // Dynamically recalculate and sort recipients based on sliders
  const weightedRecipients = useMemo(() => {
    const total = compatWeight + urgencyWeight + waitWeight || 1;
    const wCompat = compatWeight / total;
    const wUrgency = urgencyWeight / total;
    const wWait = waitWeight / total;

    return recipientsList
      .map((r) => {
        const finalScore =
          r.compatibilityScore * wCompat + r.urgencyScore * wUrgency + r.waitingScore * wWait;
        const aiConfidence = Math.round(finalScore * 0.95 + 4);
        return {
          ...r,
          finalScore,
          aiConfidence,
        };
      })
      .sort((a, b) => b.finalScore - a.finalScore);
  }, [recipientsList, compatWeight, urgencyWeight, waitWeight]);

  const selected = weightedRecipients.find((r) => r.id === selectedId);

  const loadMatchingData = async (forceReanalyze = false) => {
    try {
      setLoading(true);
      setDataError(null);

      const currentHospital = profile?.hospital_name || 'Apollo Hospitals, Chennai';

      let targetDonorId = queryDonorId;
      if (!targetDonorId) {
        try {
          const donorsRes = (await donorService.getAll('verified')) as any;
          const liveVerifiedDonors = donorsRes?.data || [];
          if (liveVerifiedDonors.length > 0) {
            targetDonorId = liveVerifiedDonors[0].id;
          }
        } catch (err) {
          console.warn('Failed to fetch verified donors for default matching view:', err);
        }
      }

      if (!targetDonorId) {
        if (process.env.NODE_ENV === 'production') {
          throw new Error('No verified donors are available for matching.');
        }
        targetDonorId = 'vd-001';
      }

      setActiveDonorId(targetDonorId);

      // 1. Fetch donor details
      let currentDonor: any = null;
      let isDemo = false;
      try {
        const donorRes = (await donorService.getById(targetDonorId)) as any;
        if (donorRes?.success && donorRes?.data) {
          currentDonor = donorRes.data;
          setDonor(currentDonor);
          setDemoMode(false);
        } else {
          throw new Error('Donor fetch failed');
        }
      } catch (err) {
        if (process.env.NODE_ENV === 'production') {
          setDemoMode(false);
          setDonor(null);
          setRecipientsList([]);
          setDataError(err instanceof Error ? err.message : 'Could not load live donor data.');
          return;
        }
        console.warn('Backend API offline, using premium demo fallback donor');
        const mockDonor = {
          id: 'vd-001',
          name: 'Arjun Mehta',
          age: 34,
          blood_group: 'O+',
          organ: 'Kidney',
          hospital_name: currentHospital,
          smoking_status: 'Non-smoker',
          medical_conditions: 'None',
          verified_at: '2026-05-08',
          tx_hash: '0x4f3a9b9a6b1ca27ef2a7b63e04b8c91d04b8c91d04b8c91d04b8c91d04b8b92c',
        };
        currentDonor = mockDonor;
        setDonor(mockDonor);
        setDemoMode(true);
        isDemo = true;
      }

      if (isDemo || !currentDonor) {
        // Mock candidates for offline fallback
        const mockRecips: Recipient[] = [
          {
            id: 'match-recip-001',
            name: 'Kavitha Subramaniam',
            age: 41,
            bloodGroup: 'O+',
            requiredOrgan: currentDonor?.organ || 'Kidney',
            urgency: 'critical',
            waitingTime: '3.2 years',
            waitingYears: 3.2,
            hospital: currentHospital,
            medicalCondition: 'End-stage renal disease',
            compatibilityScore: 96,
            urgencyScore: 99,
            waitingScore: 87,
            finalScore: 94.2,
            aiConfidence: 97,
          },
          {
            id: 'match-recip-002',
            name: 'Balasubramanian R.',
            age: 52,
            bloodGroup: 'O-',
            requiredOrgan: currentDonor?.organ || 'Kidney',
            urgency: 'high',
            waitingTime: '3.7 years',
            waitingYears: 3.7,
            hospital: currentHospital,
            medicalCondition: 'Polycystic kidney disease',
            compatibilityScore: 88,
            urgencyScore: 82,
            waitingScore: 93,
            finalScore: 87.6,
            aiConfidence: 91,
          },
          {
            id: 'match-recip-003',
            name: 'Karthik Sundaram',
            age: 38,
            bloodGroup: 'O+',
            requiredOrgan: currentDonor?.organ || 'Kidney',
            urgency: 'critical',
            waitingTime: '4.1 years',
            waitingYears: 4.1,
            hospital: currentHospital,
            medicalCondition: 'Chronic glomerulonephritis',
            compatibilityScore: 91,
            urgencyScore: 95,
            waitingScore: 96,
            finalScore: 93.8,
            aiConfidence: 94,
          },
        ];
        setRecipientsList(mockRecips);
        setSelectedId(mockRecips[0]?.id || '');
        setLoading(false);
        return;
      }

      // 2. Fetch existing matching results for this donor
      let matchResultsRes = (await matchingService.getResults(targetDonorId)) as any;
      let matches = matchResultsRes?.data || [];

      // 3. If no matches exist or we are forcing a re-analysis, fetch verified recipients of same organ type and calculate matches
      if (matches.length === 0 || forceReanalyze) {
        setIsAnalyzing(true);
        // Fetch all verified recipients with the same required organ
        const recipsRes = (await recipientService.getAll('verified')) as any;
        const candidates = (recipsRes?.data || []).filter(
          (r: any) => r.required_organ === currentDonor.organ
        );

        if (candidates.length === 0) {
          toast.info('No verified recipients found needing this organ type');
        } else {
          // Trigger match scoring calculation for each candidate
          await Promise.all(
            candidates.map((candidate: any) =>
              matchingService.runMatch(targetDonorId, candidate.id)
            )
          );
          // Refetch results
          matchResultsRes = (await matchingService.getResults(targetDonorId)) as any;
          matches = matchResultsRes?.data || [];
        }
        setIsAnalyzing(false);
      }

      // 4. Map the DB matches to the frontend Recipient interface format
      const mappedRecipients: Recipient[] = matches.map((m: any) => {
        const r = m.recipient;
        return {
          id: r.id,
          name: r.name,
          age: r.age || 45,
          bloodGroup: r.blood_group,
          requiredOrgan: r.required_organ,
          urgency: r.urgency,
          waitingTime: r.waiting_time_days
            ? `${(r.waiting_time_days / 365).toFixed(1)} years`
            : '1.5 years',
          waitingYears: r.waiting_time_days ? r.waiting_time_days / 365 : 1.5,
          hospital: r.hospital_name || currentHospital,
          medicalCondition: r.medical_condition || 'Unknown',
          compatibilityScore: m.blood_compatibility || 80,
          urgencyScore: m.urgency_score || 70,
          waitingScore: m.wait_time_rank || 75,
          finalScore: m.overall_score || 85,
          aiConfidence: Math.round(m.overall_score * 0.95 + 4),
        };
      });

      // Deduplicate recipients by ID
      const uniqueRecipients = Array.from(new Map(mappedRecipients.map((r) => [r.id, r])).values());

      // Sort by final score descending
      uniqueRecipients.sort((a, b) => b.finalScore - a.finalScore);

      setRecipientsList(uniqueRecipients);
      if (uniqueRecipients.length > 0) {
        setSelectedId(uniqueRecipients[0].id);
      }
    } catch (err: any) {
      console.error(err);
      if (process.env.NODE_ENV === 'production') {
        setDemoMode(false);
        setDonor(null);
        setRecipientsList([]);
        setDataError(err instanceof Error ? err.message : 'Could not load live matching data.');
      }
      toast.error('Failed to load matching candidates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatchingData();
    // Simulate live block updates
    const blockInterval = setInterval(() => {
      setBlockHeight((h) => h + 1);
    }, 8000);
    return () => clearInterval(blockInterval);
  }, [queryDonorId]);

  const handleReanalyze = async () => {
    await loadMatchingData(true);
  };

  const handleApprove = async () => {
    setConfirmOpen(false);

    if (demoMode) {
      setApproved(true);
      setApprovedTx(
        `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`
      );
      toast.success('Organ allocation approved (Demo Mode)');
      return;
    }

    try {
      setLoading(true);

      const newTxHash = `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;

      // Save organ_transferred transaction to database
      const { data, error } = await supabase.from('blockchain_transactions').insert({
        tx_hash: newTxHash,
        block_number: blockHeight + 1,
        action: 'organ_transferred',
        entity_id: selectedId,
        entity_type: 'match',
      });

      if (error) {
        throw new Error(error.message);
      }

      setApproved(true);
      setApprovedTx(newTxHash.slice(0, 10) + '...' + newTxHash.slice(-6));
      toast.success('Allocation approved & logged on the blockchain!');
    } catch (err: any) {
      toast.error(formatErrorMessage(err, 'Approval failed'));
    } finally {
      setLoading(false);
    }
  };

  if (loading && !donor) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">
          Running AI matching diagnostics...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      {dataError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
          <strong>Live matching data unavailable.</strong> {dataError}
        </div>
      )}
      {demoMode && (
        <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-amber-800 dark:text-amber-200 shadow-sm">
          <span className="w-2 h-2 rounded-full animate-pulse mt-1.5 bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)] flex-shrink-0" />
          <div className="text-xs" style={{ lineHeight: '1.6' }}>
            <strong className="font-bold text-sm text-amber-900 dark:text-amber-300">
              Demo Fallback Mode Active
            </strong>
            <p className="mt-1 text-amber-800/80 dark:text-amber-200/70">
              The system is currently running on simulated mock data because the database is either
              offline or the schema has not been applied. Apply <code>database/schema.sql</code> in
              your Supabase SQL Editor before using live database records.
            </p>
            <p className="mt-2 text-amber-800/80 dark:text-amber-200/70">
              Once applied, register a donor, verify them in the{' '}
              <a
                href="/hospital-dashboard/donors"
                className="underline font-bold text-amber-950 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300"
              >
                Donors Tab
              </a>
              , and click <strong>Run AI Match</strong> to perform matches on live database records.
            </p>
          </div>
        </div>
      )}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'rgba(168, 85, 247, 0.15)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                boxShadow: '0 0 15px rgba(168, 85, 247, 0.2)',
              }}
            >
              <Brain size={20} style={{ color: '#a855f7' }} />
            </div>
            <h1 className="text-2xl font-bold text-foreground" style={{ letterSpacing: '-0.02em' }}>
              AI Matching Dashboard
            </h1>
          </div>
          <p className="text-sm" style={{ color: 'var(--dash-muted)' }}>
            Donor: {donor?.name} · {donor?.organ} · Blood Group{' '}
            {donor?.blood_group || donor?.bloodGroup} · {donor?.hospital_name || donor?.hospital}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {approved && (
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{
                background: 'rgba(0, 255, 136, 0.08)',
                border: '1px solid rgba(0, 255, 136, 0.3)',
                boxShadow: '0 0 15px rgba(0, 255, 136, 0.1)',
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: '#00ff88' }} />
              <span className="text-sm font-semibold" style={{ color: '#00ff88' }}>
                Allocation Approved · Tx #{approvedTx}
              </span>
            </div>
          )}
          <button onClick={handleReanalyze} disabled={isAnalyzing} className="btn-outline text-sm">
            <RefreshCw size={15} className={isAnalyzing ? 'animate-spin' : ''} />
            {isAnalyzing ? 'Re-analyzing…' : 'Re-run AI Analysis'}
          </button>
        </div>
      </div>

      {/* AI confidence banner */}
      <div
        className="flex items-center gap-3 px-5 py-4 rounded-xl"
        style={{
          background: 'rgba(168, 85, 247, 0.06)',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          boxShadow: '0 0 20px rgba(168, 85, 247, 0.05)',
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(168, 85, 247, 0.15)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
          }}
        >
          <Zap size={16} style={{ color: '#a855f7' }} />
        </div>
        {weightedRecipients.length > 0 ? (
          <p className="text-sm text-violet-950 dark:text-violet-200">
            <span className="font-bold" style={{ color: '#7c3aed' }}>
              AI Recommendation:
            </span>{' '}
            {weightedRecipients[0]?.name} is the highest-priority match with a final score of{' '}
            <span className="font-bold tabular-nums" style={{ color: '#059669' }}>
              {weightedRecipients[0]?.finalScore.toFixed(1)}
            </span>{' '}
            and{' '}
            <span className="font-bold tabular-nums" style={{ color: '#0284c7' }}>
              {weightedRecipients[0]?.aiConfidence}%
            </span>{' '}
            AI confidence. Blood group compatibility, medical urgency, and wait times are weighted
            dynamically.
          </p>
        ) : (
          <p className="text-sm" style={{ color: 'var(--dash-muted)' }}>
            <span className="font-bold" style={{ color: '#7c3aed' }}>
              AI Compatibility System:
            </span>{' '}
            No matching candidate recipients have been calculated yet for this organ type. Click
            Re-run to search.
          </p>
        )}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="space-y-5">
          <DonorProfileCard donor={donor} />

          {/* AI Weight Tuner Card */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: 'var(--dash-card)',
              border: '1px solid var(--border)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)',
            }}
          >
            <div
              className="flex items-center justify-between mb-4 border-b pb-3"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-2">
                <Sliders size={16} className="text-violet-500" />
                <h3 className="text-sm font-bold text-foreground">
                  AI Match Sandbox & Weight Tuner
                </h3>
              </div>
              <button
                onClick={() => {
                  setCompatWeight(50);
                  setUrgencyWeight(30);
                  setWaitWeight(20);
                  toast.success('Weights reset to defaults');
                }}
                className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-foreground transition-colors"
              >
                <RotateCcw size={10} />
                Reset
              </button>
            </div>

            <p className="text-[11px] mb-4 text-muted-foreground leading-relaxed">
              Tweak the slider values to simulate real-time adjustments to the matching logic. The
              overall scores and ranks of the candidates will update instantly.
            </p>

            <div className="space-y-4">
              {/* Tissue/HLA Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Tissue / HLA Compatibility</span>
                  <span className="font-mono text-violet-500 font-bold">
                    {Math.round(
                      (compatWeight / (compatWeight + urgencyWeight + waitWeight || 1)) * 100
                    )}
                    %
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={compatWeight}
                  onChange={(e) => setCompatWeight(Number(e.target.value))}
                  className="w-full accent-violet-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Medical Urgency Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Medical Urgency (MELD/LAS)</span>
                  <span className="font-mono text-rose-500 font-bold">
                    {Math.round(
                      (urgencyWeight / (compatWeight + urgencyWeight + waitWeight || 1)) * 100
                    )}
                    %
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={urgencyWeight}
                  onChange={(e) => setUrgencyWeight(Number(e.target.value))}
                  className="w-full accent-rose-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Waiting Time Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Waiting Time Duration</span>
                  <span className="font-mono text-cyan-500 font-bold">
                    {Math.round(
                      (waitWeight / (compatWeight + urgencyWeight + waitWeight || 1)) * 100
                    )}
                    %
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={waitWeight}
                  onChange={(e) => setWaitWeight(Number(e.target.value))}
                  className="w-full accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            <div
              className="mt-4 pt-3 border-t text-[10px] text-muted-foreground flex items-center justify-between"
              style={{ borderColor: 'var(--border)' }}
            >
              <span>
                Formula:{' '}
                <span className="font-mono">Score = (Tissue × W₁ + Urgency × W₂ + Wait × W₃)</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-500 font-bold">
                W₁ + W₂ + W₃ = 100%
              </span>
            </div>
          </div>

          {selected && (
            <SelectedMatchCard
              recipient={selected}
              approved={approved}
              onApprove={() => setConfirmOpen(true)}
            />
          )}
        </div>
        <div className="xl:col-span-2 space-y-5">
          {weightedRecipients.length > 0 && (
            <RecipientMatchTable
              recipients={weightedRecipients}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          )}
          {selected && <ScoreBreakdownChart recipient={selected} />}
        </div>
      </div>

      {selected && (
        <ConfirmModal
          open={confirmOpen}
          title="Approve Organ Allocation"
          description={`This will allocate ${donor?.name}'s ${donor?.organ} to ${selected?.name}. The decision will be permanently recorded as a blockchain transaction and cannot be reversed.`}
          confirmLabel="Approve Allocation & Record on Blockchain"
          cancelLabel="Review Again"
          variant="success"
          onConfirm={handleApprove}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </div>
  );
}
