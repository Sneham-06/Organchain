'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle } from 'lucide-react';

import ConfirmModal from '@/components/ui/ConfirmModal';

type DonorStatus = 'pending' | 'verified' | 'rejected';

interface PendingDonor {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  organ: string;
  hospital: string;
  registeredAt: string;
  smokingStatus: string;
  medicalConditions: string;
  status: DonorStatus;
}

const initialDonors: PendingDonor[] = [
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
];

const organColors: Record<string, string> = {
  Kidney:
    'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-primary/10 text-primary',
  Liver:
    'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-warning-bg text-warning',
  Heart:
    'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-danger-bg text-danger',
  Lung: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-info-bg text-secondary',
  Pancreas:
    'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-accent/10 text-accent',
};

export default function PendingDonorsTable() {
  const [donors, setDonors] = useState<PendingDonor[]>(initialDonors);
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    donorId: string;
    action: 'approve' | 'reject';
  }>({ open: false, donorId: '', action: 'approve' });

  const pendingDonors = donors.filter((d) => d.status === 'pending');

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setConfirmModal({ open: true, donorId: id, action });
  };

  const executeAction = () => {
    const { donorId, action } = confirmModal;
    const donor = donors.find((d) => d.id === donorId);
    setDonors((prev) =>
      prev.map((d) =>
        d.id === donorId
          ? { ...d, status: action === 'approve' ? 'verified' : 'rejected' }
          : d
      )
    );
    setConfirmModal({ open: false, donorId: '', action: 'approve' });
    // Backend: POST /api/donors/:id/status { status: action }
    toast.success(
      action === 'approve'
        ? `Donor ${donor?.name} approved and recorded on blockchain`
        : `Donor ${donor?.name} rejected`
    );
  };

  return (
    <>
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Pending Donor Requests
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {pendingDonors.length} awaiting approval
            </p>
          </div>
          <span className="badge-pending">
            <span>{pendingDonors.length} Pending</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                {[
                  'Donor Name',
                  'Age',
                  'Blood Group',
                  'Organ',
                  'Smoking',
                  'Medical Conditions',
                  'Registered',
                  'Actions',
                ].map((col) => (
                  <th
                    key={`th-pend-donor-${col}`}
                    className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pendingDonors.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-muted-foreground text-sm"
                  >
                    <CheckCircle2
                      size={32}
                      className="mx-auto mb-2 text-success"
                    />
                    All donor requests have been reviewed
                  </td>
                </tr>
              ) : (
                pendingDonors.map((donor) => (
                  <tr key={donor.id} className="table-row-hover">
                    <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                      {donor.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground tabular-nums">
                      {donor.age}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-navy text-white">
                        {donor.bloodGroup}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          organColors[donor.organ] ||
                          'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-muted text-muted-foreground'
                        }
                      >
                        {donor.organ}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                      {donor.smokingStatus}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate">
                      {donor.medicalConditions}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                      {donor.registeredAt}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAction(donor.id, 'approve')}
                          className="btn-success text-xs px-3 py-1.5"
                          title="Approve donor and record on blockchain"
                        >
                          <CheckCircle2 size={13} /> Approve
                        </button>
                        <button
                          onClick={() => handleAction(donor.id, 'reject')}
                          className="btn-danger text-xs px-3 py-1.5"
                          title="Reject donor registration"
                        >
                          <XCircle size={13} /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={confirmModal.open}
        title={
          confirmModal.action === 'approve' ?'Approve Donor Registration' :'Reject Donor Registration'
        }
        description={
          confirmModal.action === 'approve' ?'This will verify the donor and record the approval as a blockchain transaction. This action cannot be undone.' :'This will permanently reject this donor registration. They will need to re-register to be reconsidered.'
        }
        confirmLabel={
          confirmModal.action === 'approve' ?'Approve & Record on Blockchain' :'Reject Registration'
        }
        variant={confirmModal.action === 'approve' ? 'success' : 'danger'}
        onConfirm={executeAction}
        onCancel={() =>
          setConfirmModal({ open: false, donorId: '', action: 'approve' })
        }
      />
    </>
  );
}