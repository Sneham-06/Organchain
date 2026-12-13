'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { donorService } from '@/services/donors';
import { recipientService } from '@/services/recipients';
import { blockchainService } from '@/services/matching';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase/client';

// ── MOCK DATA FALLBACKS ──────────────────────────────────────
const mockDonors = [
  {
    id: 'donor-001',
    name: 'Arjun Mehta',
    age: 34,
    bloodGroup: 'O+',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-12',
    smokingStatus: 'Non-smoker',
    medicalConditions: 'None',
    status: 'pending',
  },
  {
    id: 'donor-002',
    name: 'Priya Nair',
    age: 28,
    bloodGroup: 'A+',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-12',
    smokingStatus: 'Non-smoker',
    medicalConditions: 'Controlled hypertension',
    status: 'pending',
  },
  {
    id: 'donor-003',
    name: 'Rahul Sharma',
    age: 42,
    bloodGroup: 'B-',
    organ: 'Heart',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-11',
    smokingStatus: 'Former smoker',
    medicalConditions: 'Type 2 Diabetes',
    status: 'pending',
  },
  {
    id: 'donor-004',
    name: 'Sunita Patel',
    age: 31,
    bloodGroup: 'AB+',
    organ: 'Lung',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-11',
    smokingStatus: 'Non-smoker',
    medicalConditions: 'None',
    status: 'pending',
  },
  {
    id: 'donor-005',
    name: 'Vikram Reddy',
    age: 45,
    bloodGroup: 'O-',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-10',
    smokingStatus: 'Current smoker',
    medicalConditions: 'CKD Stage 1',
    status: 'pending',
  },
  {
    id: 'donor-006',
    name: 'Meera Krishnan',
    age: 27,
    bloodGroup: 'A-',
    organ: 'Pancreas',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-10',
    smokingStatus: 'Non-smoker',
    medicalConditions: 'None',
    status: 'pending',
  },
  {
    id: 'donor-007',
    name: 'Deepak Joshi',
    age: 38,
    bloodGroup: 'B+',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-09',
    smokingStatus: 'Non-smoker',
    medicalConditions: 'Mild hepatitis (resolved)',
    status: 'pending',
  },

  {
    id: 'vd-001',
    name: 'Aditya Kumar',
    age: 32,
    bloodGroup: 'O+',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-08',
    txHash: '0x4f3a9b9a6b1c...b92c',
    matchStatus: 'matched',
    status: 'verified',
  },
  {
    id: 'vd-002',
    name: 'Neha Singh',
    age: 26,
    bloodGroup: 'A+',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-07',
    txHash: '0x7e1da48f3d1b...a41f',
    matchStatus: 'available',
    status: 'verified',
  },
  {
    id: 'vd-003',
    name: 'Rajan Pillai',
    age: 39,
    bloodGroup: 'B+',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-06',
    txHash: '0x2c9bf83ec9d2...f83e',
    matchStatus: 'available',
    status: 'verified',
  },
  {
    id: 'vd-004',
    name: 'Divya Menon',
    age: 29,
    bloodGroup: 'AB+',
    organ: 'Lung',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-05',
    txHash: '0x8a4cd72be9c6...d72b',
    matchStatus: 'available',
    status: 'verified',
  },
  {
    id: 'vd-005',
    name: 'Mohan Rao',
    age: 47,
    bloodGroup: 'O-',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-04',
    txHash: '0x1e6fc59ab5e4...c59a',
    matchStatus: 'matched',
    status: 'verified',
  },
  {
    id: 'vd-006',
    name: 'Pooja Agarwal',
    age: 33,
    bloodGroup: 'A-',
    organ: 'Pancreas',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-03',
    txHash: '0x9d2eb18cf2a7...b18c',
    matchStatus: 'available',
    status: 'verified',
  },
  {
    id: 'vd-007',
    name: 'Sanjay Gupta',
    age: 41,
    bloodGroup: 'B-',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-02',
    txHash: '0x3f7ae94d04b8...e94d',
    matchStatus: 'available',
    status: 'verified',
  },
  {
    id: 'vd-008',
    name: 'Ananya Bose',
    age: 25,
    bloodGroup: 'O+',
    organ: 'Heart',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-01',
    txHash: '0x6b1ca27ef2a7...a27e',
    matchStatus: 'matched',
    status: 'verified',
  },
];

const mockRecipients = [
  {
    id: 'recip-001',
    name: 'Kavitha Subramaniam',
    bloodGroup: 'O+',
    requiredOrgan: 'Kidney',
    urgency: 'critical',
    waitingTime: '3.2 years',
    medicalCondition: 'End-stage renal disease',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-12',
    status: 'pending',
  },
  {
    id: 'recip-002',
    name: 'Ramesh Iyer',
    bloodGroup: 'A+',
    requiredOrgan: 'Liver',
    urgency: 'high',
    waitingTime: '1.8 years',
    medicalCondition: 'Cirrhosis (Child-Pugh B)',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-12',
    status: 'pending',
  },
  {
    id: 'recip-003',
    name: 'Lakshmi Venkataraman',
    bloodGroup: 'B+',
    requiredOrgan: 'Heart',
    urgency: 'critical',
    waitingTime: '0.5 years',
    medicalCondition: 'Dilated cardiomyopathy',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-11',
    status: 'pending',
  },
  {
    id: 'recip-004',
    name: 'Suresh Babu',
    bloodGroup: 'AB+',
    requiredOrgan: 'Lung',
    urgency: 'medium',
    waitingTime: '2.1 years',
    medicalCondition: 'IPF Stage III',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-11',
    status: 'pending',
  },
  {
    id: 'recip-005',
    name: 'Anitha Chandrasekaran',
    bloodGroup: 'O-',
    requiredOrgan: 'Kidney',
    urgency: 'high',
    waitingTime: '4.0 years',
    medicalCondition: 'Polycystic kidney disease',
    hospital: 'Apollo Hospitals, Chennai',
    registeredAt: '2026-05-10',
    status: 'pending',
  },

  {
    id: 'vr-001',
    name: 'Karthik Sundaram',
    bloodGroup: 'O+',
    requiredOrgan: 'Kidney',
    urgency: 'critical',
    waitingTime: '4.1 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-08',
    txHash: '0xa3f2c61db5e4...c61d',
    matchStatus: 'matched',
    status: 'verified',
  },
  {
    id: 'vr-002',
    name: 'Nalini Krishnamurthy',
    bloodGroup: 'A+',
    requiredOrgan: 'Liver',
    urgency: 'high',
    waitingTime: '2.3 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-07',
    txHash: '0xb5e4d83ad1b3...d83a',
    matchStatus: 'waiting',
    status: 'verified',
  },
  {
    id: 'vr-003',
    name: 'Gopinath Nair',
    bloodGroup: 'B+',
    requiredOrgan: 'Heart',
    urgency: 'critical',
    waitingTime: '0.8 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-06',
    txHash: '0xc7d9e52be9c6...e52b',
    matchStatus: 'waiting',
    status: 'verified',
  },
  {
    id: 'vr-004',
    name: 'Saranya Murugan',
    bloodGroup: 'AB+',
    requiredOrgan: 'Lung',
    urgency: 'medium',
    waitingTime: '1.5 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-05',
    txHash: '0xd1b3f74ce9c6...f74c',
    matchStatus: 'waiting',
    status: 'verified',
  },
  {
    id: 'vr-005',
    name: 'Balasubramanian R.',
    bloodGroup: 'O-',
    requiredOrgan: 'Kidney',
    urgency: 'high',
    waitingTime: '3.7 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-04',
    txHash: '0xe9c6a45ff2a7...a45f',
    matchStatus: 'matched',
    status: 'verified',
  },
  {
    id: 'vr-006',
    name: 'Indira Chandran',
    bloodGroup: 'A-',
    requiredOrgan: 'Pancreas',
    urgency: 'medium',
    waitingTime: '2.9 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-03',
    txHash: '0xf2a7b63e04b8...b63e',
    matchStatus: 'waiting',
    status: 'verified',
  },
  {
    id: 'vr-007',
    name: 'Muthukumar Selvam',
    bloodGroup: 'B-',
    requiredOrgan: 'Kidney',
    urgency: 'low',
    waitingTime: '1.2 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-02',
    txHash: '0x04b8c91d04b8...c91d',
    matchStatus: 'waiting',
    status: 'verified',
  },
];

const mockTransactions = [
  {
    id: 'tx-001',
    hash: '0x4f3a9b9a6b1ca2...b92c',
    type: 'Match Confirmed',
    entity: 'Aditya K. → Karthik S.',
    timestamp: '18:42:11',
    status: 'confirmed',
    blockNumber: 4821093,
  },
  {
    id: 'tx-002',
    hash: '0xe9c6a45ff2a7a4...a45f',
    type: 'Allocation',
    entity: 'Kidney · O- · Apollo',
    timestamp: '17:15:03',
    status: 'confirmed',
    blockNumber: 4821081,
  },
  {
    id: 'tx-003',
    hash: '0xa3f2c61db5e4d8...c61d',
    type: 'Recipient Approval',
    entity: 'Karthik Sundaram',
    timestamp: '14:30:22',
    status: 'confirmed',
    blockNumber: 4821044,
  },
  {
    id: 'tx-004',
    hash: '0x7e1da48f3d1b5e...a41f',
    type: 'Donor Approval',
    entity: 'Neha Singh',
    timestamp: '20:05:47',
    status: 'confirmed',
    blockNumber: 4820997,
  },
  {
    id: 'tx-005',
    hash: '0xb5e4d83ad1b3f7...d83a',
    type: 'Recipient Approval',
    entity: 'Nalini Krishnamurthy',
    timestamp: '11:22:38',
    status: 'confirmed',
    blockNumber: 4820942,
  },
];

// ── MAPPER FUNCTIONS ─────────────────────────────────────────
function getHospitalBase(name: string): string {
  if (!name) return '';
  const match = name.trim().match(/^([a-zA-Z0-9]+)/);
  return match ? match[1].toLowerCase() : name.trim().toLowerCase();
}

function mapDonor(d: any, fallbackHospital?: string) {
  const donorHosp = d.hospital_name || '';
  const loggedInBase = fallbackHospital ? getHospitalBase(fallbackHospital) : '';
  const donorBase = getHospitalBase(donorHosp);

  // If the bases match, align to the fallback/logged-in name strictly for UI equality checks
  const finalHospital =
    loggedInBase && donorBase === loggedInBase
      ? fallbackHospital
      : donorHosp || fallbackHospital || 'Apollo Hospitals, Chennai';

  return {
    id: d.id,
    name: d.name,
    age: d.age,
    bloodGroup: d.blood_group,
    organ: d.organ,
    hospital: finalHospital,
    registeredAt: d.registered_at ? new Date(d.registered_at).toISOString().split('T')[0] : '',
    smokingStatus: d.smoking_status || 'Non-smoker',
    medicalConditions: d.medical_conditions || 'None',
    status: d.status,
    verifiedAt: d.verified_at ? new Date(d.verified_at).toISOString().split('T')[0] : '',
    txHash: d.tx_hash || '',
    matchStatus: d.tx_hash ? ('matched' as const) : ('available' as const),
  };
}

function mapRecipient(r: any, fallbackHospital?: string) {
  const recipientHosp = r.hospital_name || '';
  const loggedInBase = fallbackHospital ? getHospitalBase(fallbackHospital) : '';
  const recipientBase = getHospitalBase(recipientHosp);

  // If the bases match, align to the fallback/logged-in name strictly for UI equality checks
  const finalHospital =
    loggedInBase && recipientBase === loggedInBase
      ? fallbackHospital
      : recipientHosp || fallbackHospital || 'Apollo Hospitals, Chennai';

  return {
    id: r.id,
    name: r.name,
    age: r.age || 45,
    bloodGroup: r.blood_group,
    requiredOrgan: r.required_organ,
    urgency: r.urgency,
    waitingTime: r.waiting_time_days
      ? `${(r.waiting_time_days / 365).toFixed(1)} years`
      : '0.5 years',
    medicalCondition: r.medical_condition || 'None',
    hospital: finalHospital,
    registeredAt: r.registered_at ? new Date(r.registered_at).toISOString().split('T')[0] : '',
    status: r.status,
    verifiedAt: r.verified_at ? new Date(r.verified_at).toISOString().split('T')[0] : '',
    txHash: r.tx_hash || '',
    matchStatus: r.tx_hash ? ('matched' as const) : ('waiting' as const),
  };
}

function mapTransaction(tx: any) {
  const typeMap: Record<
    string,
    'Donor Approval' | 'Recipient Approval' | 'Match Confirmed' | 'Allocation'
  > = {
    donor_verified: 'Donor Approval',
    recipient_verified: 'Recipient Approval',
    match_confirmed: 'Match Confirmed',
    organ_transferred: 'Allocation',
  };

  let entity = 'System Log';
  if (tx.action === 'donor_verified') {
    entity = `Donor Approved`;
  } else if (tx.action === 'recipient_verified') {
    entity = `Recipient Approved`;
  } else if (tx.action === 'match_confirmed') {
    entity = `AI Match Registered`;
  }

  return {
    id: tx.id,
    hash: tx.tx_hash,
    type: typeMap[tx.action as string] || 'Donor Approval',
    entity,
    timestamp: tx.created_at ? new Date(tx.created_at).toLocaleTimeString() : 'Just now',
    status: 'confirmed' as const,
    blockNumber: Number(tx.block_number) || 4821000,
  };
}

interface DashboardContextProps {
  donors: any[];
  recipients: any[];
  transactions: any[];
  loading: boolean;
  demoMode: boolean;
  dataError: string | null;
  blockHeight: number;
  tick: number;
  loadData: (showSpinner?: any) => Promise<void>;
  handleRegisterDonor: (data: {
    name: string;
    age: number;
    bloodGroup: string;
    organ: string;
    smokingStatus: string;
    medicalConditions: string;
  }) => Promise<boolean>;
  handleRegisterRecipient: (data: {
    name: string;
    bloodGroup: string;
    organ: string;
    urgency: string;
    waitingTime: number;
    medicalConditions: string;
  }) => Promise<boolean>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleApproveDonor: (id: string) => Promise<void>;
  handleRejectDonor: (id: string) => Promise<void>;
  handleApproveRecipient: (id: string) => Promise<void>;
  handleRejectRecipient: (id: string) => Promise<void>;
}

const DashboardContext = createContext<DashboardContextProps | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useAuth();
  const [donors, setDonors] = useState<any[]>([]);
  const [recipients, setRecipients] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [blockHeight, setBlockHeight] = useState(4821093);
  const [searchQuery, setSearchQuery] = useState('');
  const [tick, setTick] = useState(0);
  const supabase = createClient();

  const loadData = async (showSpinner: boolean | any = true) => {
    try {
      const shouldShow = typeof showSpinner === 'boolean' ? showSpinner : true;
      if (shouldShow) setLoading(true);
      const [donorsRes, recipientsRes, txRes] = await Promise.all([
        donorService.getAll() as Promise<any>,
        recipientService.getAll() as Promise<any>,
        blockchainService.getTransactions() as Promise<any>,
      ]);

      const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';

      if (donorsRes?.success && recipientsRes?.success) {
        setDonors((donorsRes.data || []).map((d: any) => mapDonor(d, hospitalName)));
        setRecipients((recipientsRes.data || []).map((r: any) => mapRecipient(r, hospitalName)));
        setTransactions((txRes?.data || []).map(mapTransaction));
        setDemoMode(false);
        setDataError(null);
      } else {
        throw new Error('API failure');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Live data could not be loaded';
      console.error('Backend API connection failed:', err);
      setDataError(message);

      if (process.env.NODE_ENV === 'production') {
        // Never present mock patient records or simulated approval actions in production.
        setDemoMode(false);
      } else {
        const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
        setDonors(mockDonors.map((d) => ({ ...d, hospital: hospitalName })));
        setRecipients(mockRecipients.map((r) => ({ ...r, hospital: hospitalName })));
        const cleanHospName = hospitalName.replace(/ Hospitals?,?.*$/i, '');
        const mappedMockTx = mockTransactions.map((tx) => ({
          ...tx,
          entity: tx.entity.replace(/Apollo/g, cleanHospName),
        }));
        setTransactions(mappedMockTx);
        setDemoMode(true);
      }
    } finally {
      const shouldShow = typeof showSpinner === 'boolean' ? showSpinner : true;
      if (shouldShow) setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch with spinner
    loadData(true);

    // Auto-refresh interval (every 30 seconds, silent update)
    const refreshInterval = setInterval(() => {
      loadData(false);
    }, 30000);

    // Simulate live block updates
    const blockInterval = setInterval(() => {
      setBlockHeight((h) => h + 1);
    }, 8000);

    const tickInterval = setInterval(() => {
      setTick((n) => n + 1);
    }, 1000);

    return () => {
      clearInterval(refreshInterval);
      clearInterval(blockInterval);
      clearInterval(tickInterval);
    };
  }, [profile]);

  const handleRegisterDonor = async (data: {
    name: string;
    age: number;
    bloodGroup: string;
    organ: string;
    smokingStatus: string;
    medicalConditions: string;
  }) => {
    try {
      const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
      if (demoMode) {
        const newDonor = {
          id: `donor-${Math.random().toString(36).substr(2, 9)}`,
          name: data.name,
          age: data.age,
          bloodGroup: data.bloodGroup,
          organ: data.organ,
          hospital: hospitalName,
          registeredAt: new Date().toISOString().split('T')[0],
          smokingStatus: data.smokingStatus,
          medicalConditions: data.medicalConditions || 'None',
          status: 'pending',
        };
        setDonors((prev) => [newDonor, ...prev]);
        toast.success('Donor registered successfully (Demo Mode)');
      } else {
        const res = await donorService.create({
          name: data.name,
          age: data.age,
          blood_group: data.bloodGroup,
          organ: data.organ,
          hospital_name: hospitalName,
          smoking_status: data.smokingStatus,
          medical_conditions: data.medicalConditions || 'None',
        });
        if (res?.success) {
          toast.success(res.message || 'Donor registered successfully');
          await loadData();
        } else {
          toast.error(res?.error || 'Failed to register donor');
          return false;
        }
      }
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Registration failed');
      return false;
    }
  };

  const handleRegisterRecipient = async (data: {
    name: string;
    bloodGroup: string;
    organ: string;
    urgency: string;
    waitingTime: number;
    medicalConditions: string;
  }) => {
    try {
      const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
      if (demoMode) {
        const newRecipient = {
          id: `recip-${Math.random().toString(36).substr(2, 9)}`,
          name: data.name,
          bloodGroup: data.bloodGroup,
          requiredOrgan: data.organ,
          urgency: data.urgency as any,
          waitingTime: `${(data.waitingTime / 365).toFixed(1)} years`,
          medicalCondition: data.medicalConditions || 'None',
          hospital: hospitalName,
          registeredAt: new Date().toISOString().split('T')[0],
          status: 'pending',
        };
        setRecipients((prev) => [newRecipient, ...prev]);
        toast.success('Recipient registered successfully (Demo Mode)');
      } else {
        const res = await recipientService.create({
          name: data.name,
          blood_group: data.bloodGroup,
          required_organ: data.organ,
          urgency: data.urgency,
          waiting_time_days: data.waitingTime,
          hospital_name: hospitalName,
          medical_condition: data.medicalConditions || 'None',
        });
        if (res?.success) {
          toast.success(res.message || 'Recipient registered successfully');
          await loadData();
        } else {
          toast.error(res?.error || 'Failed to register recipient');
          return false;
        }
      }
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Registration failed');
      return false;
    }
  };

  const handleApproveDonor = async (id: string) => {
    if (demoMode) {
      setDonors((prev) =>
        prev.map((d) => {
          if (d.id === id) {
            const tx = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`;
            const verifiedTime = new Date().toISOString().split('T')[0];

            const newTx = {
              id: `tx-${Math.random().toString(36).substr(2, 9)}`,
              hash: tx,
              type: 'Donor Approval' as const,
              entity: `Donor Approved`,
              timestamp: new Date().toLocaleTimeString(),
              status: 'confirmed' as const,
              blockNumber: blockHeight + 1,
            };
            setTransactions((t) => [newTx, ...t]);

            return {
              ...d,
              status: 'verified',
              verifiedAt: verifiedTime,
              txHash: tx,
              matchStatus: 'available',
            };
          }
          return d;
        })
      );
    } else {
      await donorService.approve(id);
      await loadData();
    }
  };

  const handleRejectDonor = async (id: string) => {
    if (demoMode) {
      setDonors((prev) => prev.map((d) => (d.id === id ? { ...d, status: 'rejected' } : d)));
    } else {
      await donorService.reject(id);
      await loadData();
    }
  };

  const handleApproveRecipient = async (id: string) => {
    if (demoMode) {
      setRecipients((prev) =>
        prev.map((r) => {
          if (r.id === id) {
            const tx = `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`;
            const verifiedTime = new Date().toISOString().split('T')[0];

            const newTx = {
              id: `tx-${Math.random().toString(36).substr(2, 9)}`,
              hash: tx,
              type: 'Recipient Approval' as const,
              entity: `Recipient Approved`,
              timestamp: new Date().toLocaleTimeString(),
              status: 'confirmed' as const,
              blockNumber: blockHeight + 1,
            };
            setTransactions((t) => [newTx, ...t]);

            return {
              ...r,
              status: 'verified',
              verifiedAt: verifiedTime,
              txHash: tx,
              matchStatus: 'waiting',
            };
          }
          return r;
        })
      );
    } else {
      await recipientService.approve(id);
      await loadData();
    }
  };

  const handleRejectRecipient = async (id: string) => {
    if (demoMode) {
      setRecipients((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)));
    } else {
      await recipientService.reject(id);
      await loadData();
    }
  };

  return (
    <DashboardContext.Provider
      value={{
        donors,
        recipients,
        transactions,
        loading,
        demoMode,
        dataError,
        blockHeight,
        tick,
        loadData,
        searchQuery,
        setSearchQuery,
        handleRegisterDonor,
        handleRegisterRecipient,
        handleApproveDonor,
        handleRejectDonor,
        handleApproveRecipient,
        handleRejectRecipient,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
