'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle, Users, Eye } from 'lucide-react';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { useAuth } from '@/context/AuthContext';
import { formatErrorMessage } from '@/lib/formatError';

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
  status: string;
}

interface PendingDonorsTableProps {
  donors: PendingDonor[];
  onApprove: (id: string) => Promise<void>;
  onReject: (id: string) => Promise<void>;
}

const organStyle: Record<string, { color: string; bg: string; border: string }> = {
  Kidney: { color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', border: 'rgba(14,165,233,0.2)' },
  Liver: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)' },
  Heart: { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.2)' },
  Lung: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)' },
  Pancreas: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.2)' },
};

export default function PendingDonorsTable({
  donors,
  onApprove,
  onReject,
}: PendingDonorsTableProps) {
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    donorId: string;
    action: 'approve' | 'reject';
  }>({ open: false, donorId: '', action: 'approve' });
  const { role } = useAuth();
  const isAdmin = role === 'hospital_admin';

  const handleAction = (id: string, action: 'approve' | 'reject') =>
    setConfirmModal({ open: true, donorId: id, action });

  const executeAction = async () => {
    const { donorId, action } = confirmModal;
    const donor = donors.find((d) => d.id === donorId);
    setConfirmModal({ open: false, donorId: '', action: 'approve' });
    try {
      if (action === 'approve') {
        await onApprove(donorId);
        toast.success(`✓ Donor ${donor?.name} approved — recorded on blockchain`);
      } else {
        await onReject(donorId);
        toast.success(`✗ Donor ${donor?.name} rejected`);
      }
    } catch (err: any) {
      toast.error(formatErrorMessage(err, 'Operation failed'));
    }
  };

  return (
    <>
      <div
        className="rounded-xl overflow-hidden dash-card"
        style={{
          border: '1px solid rgba(34,211,238,0.15)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{
            borderBottom: '1px solid rgba(34,211,238,0.1)',
            background: 'rgba(14,165,233,0.02)',
          }}
        >
          <div className="flex items-center gap-2">
            <Users size={15} style={{ color: '#0ea5e9' }} />
            <div>
              <h2 className="text-sm font-semibold" style={{ color: '#09090b' }}>
                Pending Donor Requests
              </h2>
              <p className="text-xs" style={{ color: 'var(--dash-muted)' }}>
                {donors.length} awaiting approval
              </p>
            </div>
          </div>
          <span className="badge-pending">{donors.length} Pending</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                style={{
                  background: 'rgba(0,0,0,0.02)',
                  borderBottom: '1px solid rgba(34,211,238,0.07)',
                }}
              >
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
                    key={col}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide whitespace-nowrap"
                    style={{ color: '#71717a' }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {donors.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-sm"
                    style={{ color: 'var(--dash-muted)' }}
                  >
                    <CheckCircle2 size={32} className="mx-auto mb-2" style={{ color: '#34d399' }} />
                    All donor requests have been reviewed
                  </td>
                </tr>
              ) : (
                donors.map((donor, i) => {
                  const org = organStyle[donor.organ] || {
                    color: '#71717a',
                    bg: 'rgba(0,0,0,0.05)',
                    border: 'rgba(0,0,0,0.1)',
                  };
                  return (
                    <tr
                      key={donor.id}
                      className="table-row-hover tx-enter"
                      style={{
                        animationDelay: `${i * 50}ms`,
                        borderBottom: '1px solid rgba(34,211,238,0.05)',
                      }}
                    >
                      <td
                        className="px-4 py-3 font-medium whitespace-nowrap"
                        style={{ color: '#09090b' }}
                      >
                        {donor.name}
                      </td>
                      <td className="px-4 py-3 tabular-nums" style={{ color: 'var(--dash-muted)' }}>
                        {donor.age}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                          style={{
                            background: 'rgba(14,165,233,0.1)',
                            border: '1px solid rgba(34,211,238,0.2)',
                            color: '#0ea5e9',
                          }}
                        >
                          {donor.bloodGroup}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                          style={{
                            background: org.bg,
                            border: `1px solid ${org.border}`,
                            color: org.color,
                          }}
                        >
                          {donor.organ}
                        </span>
                      </td>
                      <td
                        className="px-4 py-3 text-xs whitespace-nowrap"
                        style={{ color: 'var(--dash-muted)' }}
                      >
                        {donor.smokingStatus}
                      </td>
                      <td
                        className="px-4 py-3 text-xs max-w-[160px] truncate"
                        style={{ color: 'var(--dash-muted)' }}
                      >
                        {donor.medicalConditions}
                      </td>
                      <td
                        className="px-4 py-3 text-xs tabular-nums whitespace-nowrap"
                        style={{ color: '#a1a1aa' }}
                      >
                        {donor.registeredAt}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {isAdmin ? (
                            <>
                              <button
                                onClick={() => handleAction(donor.id, 'approve')}
                                className="btn-success"
                              >
                                <CheckCircle2 size={12} /> Approve
                              </button>
                              <button
                                onClick={() => handleAction(donor.id, 'reject')}
                                className="btn-danger"
                              >
                                <XCircle size={12} /> Reject
                              </button>
                            </>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium"
                              style={{
                                background: 'rgba(139,92,246,0.08)',
                                border: '1px solid rgba(139,92,246,0.15)',
                                color: '#8b5cf6',
                              }}
                            >
                              <Eye size={11} /> View Only
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={confirmModal.open}
        title={
          confirmModal.action === 'approve'
            ? 'Approve Donor Registration'
            : 'Reject Donor Registration'
        }
        description={
          confirmModal.action === 'approve'
            ? 'This will verify the donor and record the approval as a blockchain transaction. This action cannot be undone.'
            : 'This will permanently reject this donor registration.'
        }
        confirmLabel={
          confirmModal.action === 'approve'
            ? 'Approve & Record on Blockchain'
            : 'Reject Registration'
        }
        variant={confirmModal.action === 'approve' ? 'success' : 'danger'}
        onConfirm={executeAction}
        onCancel={() => setConfirmModal({ open: false, donorId: '', action: 'approve' })}
      />
    </>
  );
}
