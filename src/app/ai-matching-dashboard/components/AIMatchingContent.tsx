'use client';
import React, { useState } from 'react';
import { Brain, RefreshCw, Zap } from 'lucide-react';
import DonorProfileCard from './DonorProfileCard';
import RecipientMatchTable from './RecipientMatchTable';
import SelectedMatchCard from './SelectedMatchCard';
import ScoreBreakdownChart from './ScoreBreakdownChart';
import ConfirmModal from '@/components/ui/ConfirmModal';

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

export default function AIMatchingContent() {
  const [selectedId, setSelectedId] = useState<string>('match-recip-001');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [approved, setApproved] = useState(false);

  const selected = recipients.find((r) => r.id === selectedId)!;

  const handleReanalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 1800);
  };

  const handleApprove = () => {
    setConfirmOpen(false);
    setApproved(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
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
            <h1 className="text-2xl font-bold" style={{ color: '#e2eaf8', letterSpacing: '-0.02em' }}>
              AI Matching Dashboard
            </h1>
          </div>
          <p className="text-sm" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
            Donor: Arjun Mehta · Kidney · Blood Group O+ · Apollo Hospitals, Chennai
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
                Allocation Approved · Tx #4,821,094
              </span>
            </div>
          )}
          <button
            onClick={handleReanalyze}
            disabled={isAnalyzing}
            className="btn-outline text-sm"
          >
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
          style={{ background: 'rgba(168, 85, 247, 0.15)', border: '1px solid rgba(168, 85, 247, 0.3)' }}
        >
          <Zap size={16} style={{ color: '#a855f7' }} />
        </div>
        <p className="text-sm" style={{ color: 'rgba(226, 234, 248, 0.9)' }}>
          <span className="font-bold" style={{ color: '#a855f7' }}>AI Recommendation:</span>{' '}
          Kavitha Subramaniam is the highest-priority match with a final score of{' '}
          <span className="font-bold tabular-nums" style={{ color: '#00ff88' }}>94.2</span> and{' '}
          <span className="font-bold tabular-nums" style={{ color: '#00d4ff' }}>97%</span> AI confidence.
          Blood group compatibility and critical urgency are the primary scoring drivers.
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="space-y-5">
          <DonorProfileCard />
          <SelectedMatchCard
            recipient={selected}
            approved={approved}
            onApprove={() => setConfirmOpen(true)}
          />
        </div>
        <div className="xl:col-span-2 space-y-5">
          <RecipientMatchTable
            recipients={recipients}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <ScoreBreakdownChart recipient={selected} />
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Approve Organ Allocation"
        description={`This will allocate Arjun Mehta's kidney to ${selected.name}. The decision will be permanently recorded as a blockchain transaction and cannot be reversed.`}
        confirmLabel="Approve Allocation & Record on Blockchain"
        cancelLabel="Review Again"
        variant="success"
        onConfirm={handleApprove}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}