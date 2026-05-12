'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmModal from '@/components/ui/ConfirmModal';

type RecipientStatus = 'pending' | 'verified' | 'rejected';
type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low';

interface PendingRecipient {
  id: string;
  name: string;
  bloodGroup: string;
  requiredOrgan: string;
  urgency: UrgencyLevel;
  waitingTime: string;
  medicalCondition: string;
  hospital: string;
  registeredAt: string;
  status: RecipientStatus;
}

const initialRecipients: PendingRecipient[] = [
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

export default function PendingRecipientsTable() {
  const [recipients, setRecipients] =
    useState<PendingRecipient[]>(initialRecipients);
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    recipientId: string;
    action: 'approve' | 'reject';
  }>({ open: false, recipientId: '', action: 'approve' });

  const pendingRecipients = recipients.filter((r) => r.status === 'pending');

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setConfirmModal({ open: true, recipientId: id, action });
  };

  const executeAction = () => {
    const { recipientId, action } = confirmModal;
    const recipient = recipients.find((r) => r.id === recipientId);
    setRecipients((prev) =>
      prev.map((r) =>
        r.id === recipientId
          ? { ...r, status: action === 'approve' ? 'verified' : 'rejected' }
          : r
      )
    );
    setConfirmModal({ open: false, recipientId: '', action: 'approve' });
    // Backend: POST /api/recipients/:id/status { status: action }
    toast.success(
      action === 'approve'
        ? `Recipient ${recipient?.name} approved and added to matching queue`
        : `Recipient ${recipient?.name} registration rejected`
    );
  };

  return (
    <>
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Pending Recipient Requests
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {pendingRecipients.length} awaiting approval —{' '}
              {
                pendingRecipients.filter((r) => r.urgency === 'critical')
                  .length
              }{' '}
              critical
            </p>
          </div>
          <span className="badge-critical">
            <span>
              {
                pendingRecipients.filter((r) => r.urgency === 'critical')
                  .length
              }{' '}
              Critical
            </span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                {[
                  'Recipient Name',
                  'Blood Group',
                  'Required Organ',
                  'Urgency',
                  'Waiting Time',
                  'Medical Condition',
                  'Registered',
                  'Actions',
                ].map((col) => (
                  <th
                    key={`th-pend-recip-${col}`}
                    className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pendingRecipients.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-muted-foreground text-sm"
                  >
                    <CheckCircle2
                      size={32}
                      className="mx-auto mb-2 text-success"
                    />
                    All recipient requests have been reviewed
                  </td>
                </tr>
              ) : (
                pendingRecipients.map((r) => (
                  <tr key={r.id} className="table-row-hover">
                    <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                      {r.name}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-navy text-white">
                        {r.bloodGroup}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          organColors[r.requiredOrgan] ||
                          'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-muted text-muted-foreground'
                        }
                      >
                        {r.requiredOrgan}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={r.urgency} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                      {r.waitingTime}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs max-w-[180px] truncate">
                      {r.medicalCondition}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                      {r.registeredAt}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAction(r.id, 'approve')}
                          className="btn-success text-xs px-3 py-1.5"
                        >
                          <CheckCircle2 size={13} /> Approve
                        </button>
                        <button
                          onClick={() => handleAction(r.id, 'reject')}
                          className="btn-danger text-xs px-3 py-1.5"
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
          confirmModal.action === 'approve' ?'Approve Recipient Registration' :'Reject Recipient Registration'
        }
        description={
          confirmModal.action === 'approve' ?'This will verify the recipient and add them to the AI matching queue. The approval will be recorded on the blockchain.' :'This will permanently reject this recipient registration.'
        }
        confirmLabel={
          confirmModal.action === 'approve' ? 'Approve & Enqueue' : 'Reject'
        }
        variant={confirmModal.action === 'approve' ? 'success' : 'danger'}
        onConfirm={executeAction}
        onCancel={() =>
          setConfirmModal({ open: false, recipientId: '', action: 'approve' })
        }
      />
    </>
  );
}