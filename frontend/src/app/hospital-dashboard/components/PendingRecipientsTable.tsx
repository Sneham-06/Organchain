'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle, Heart, Eye } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import ConfirmModal from '@/components/ui/ConfirmModal';
import { useAuth } from '@/context/AuthContext';
import { formatErrorMessage } from '@/lib/formatError';

interface PendingRecipient {
  id: string;
  name: string;
  bloodGroup: string;
  requiredOrgan: string;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  waitingTime: string;
  medicalCondition: string;
  hospital: string;
  registeredAt: string;
  status: string;
}

interface PendingRecipientsTableProps {
  recipients: PendingRecipient[];
  onApprove: (id: string) => Promise<void>;
  onReject: (id: string) => Promise<void>;
}

const organStyle: Record<string, { color: string; bg: string; border: string }> = {
  Kidney: { color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', border: 'rgba(14,165,233,0.2)' },
  Liver: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)' },
  Heart: { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.2)' },
  Lung: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)' },
};

export default function PendingRecipientsTable({
  recipients,
  onApprove,
  onReject,
}: PendingRecipientsTableProps) {
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    recipientId: string;
    action: 'approve' | 'reject';
  }>({ open: false, recipientId: '', action: 'approve' });
  const { role } = useAuth();
  const isAdmin = role === 'hospital_admin';

  const handleAction = (id: string, action: 'approve' | 'reject') =>
    setConfirmModal({ open: true, recipientId: id, action });

  const executeAction = async () => {
    const { recipientId, action } = confirmModal;
    const recipient = recipients.find((r) => r.id === recipientId);
    setConfirmModal({ open: false, recipientId: '', action: 'approve' });
    try {
      if (action === 'approve') {
        await onApprove(recipientId);
        toast.success(`✓ ${recipient?.name} approved — added to AI matching queue`);
      } else {
        await onReject(recipientId);
        toast.success(`✗ ${recipient?.name} registration rejected`);
      }
    } catch (err: any) {
      toast.error(formatErrorMessage(err, 'Operation failed'));
    }
  };

  const criticalCount = recipients.filter((r) => r.urgency === 'critical').length;

  return (
    <>
      <div
        className="rounded-xl overflow-hidden dash-card"
        style={{
          border: '1px solid rgba(251,113,133,0.15)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{
            borderBottom: '1px solid rgba(251,113,133,0.1)',
            background: 'rgba(251,113,133,0.03)',
          }}
        >
          <div className="flex items-center gap-2">
            <Heart size={15} style={{ color: '#fb7185' }} />
            <div>
              <h2 className="text-sm font-semibold" style={{ color: '#09090b' }}>
                Pending Recipient Requests
              </h2>
              <p className="text-xs" style={{ color: 'var(--dash-muted)' }}>
                {recipients.length} awaiting — {criticalCount} critical
              </p>
            </div>
          </div>
          <span className="badge-critical">{criticalCount} Critical</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                style={{
                  background: 'rgba(0,0,0,0.02)',
                  borderBottom: '1px solid rgba(251,113,133,0.07)',
                }}
              >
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
              {recipients.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-12 text-center text-sm"
                    style={{ color: 'var(--dash-muted)' }}
                  >
                    <CheckCircle2 size={32} className="mx-auto mb-2" style={{ color: '#34d399' }} />
                    All recipient requests have been reviewed
                  </td>
                </tr>
              ) : (
                recipients.map((r, i) => {
                  const org = organStyle[r.requiredOrgan] || {
                    color: '#71717a',
                    bg: 'rgba(0,0,0,0.05)',
                    border: 'rgba(0,0,0,0.1)',
                  };
                  const isCritical = r.urgency === 'critical';
                  return (
                    <tr
                      key={r.id}
                      className="table-row-hover tx-enter"
                      style={{
                        animationDelay: `${i * 60}ms`,
                        borderBottom: '1px solid rgba(251,113,133,0.05)',
                        background: isCritical ? 'rgba(251,113,133,0.02)' : 'transparent',
                      }}
                    >
                      <td
                        className="px-4 py-3 font-medium whitespace-nowrap"
                        style={{ color: '#09090b' }}
                      >
                        {isCritical && (
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 pulse-dot-red"
                            style={{ background: '#fb7185' }}
                          />
                        )}
                        {r.name}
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
                          {r.bloodGroup}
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
                          {r.requiredOrgan}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge variant={r.urgency} />
                      </td>
                      <td
                        className="px-4 py-3 text-xs tabular-nums whitespace-nowrap"
                        style={{ color: 'var(--dash-muted)' }}
                      >
                        {r.waitingTime}
                      </td>
                      <td
                        className="px-4 py-3 text-xs max-w-[160px] truncate"
                        style={{ color: 'var(--dash-muted)' }}
                      >
                        {r.medicalCondition}
                      </td>
                      <td
                        className="px-4 py-3 text-xs tabular-nums whitespace-nowrap"
                        style={{ color: '#a1a1aa' }}
                      >
                        {r.registeredAt}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {isAdmin ? (
                            <>
                              <button
                                onClick={() => handleAction(r.id, 'approve')}
                                className="btn-success"
                              >
                                <CheckCircle2 size={12} /> Approve
                              </button>
                              <button
                                onClick={() => handleAction(r.id, 'reject')}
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
            ? 'Approve Recipient Registration'
            : 'Reject Recipient Registration'
        }
        description={
          confirmModal.action === 'approve'
            ? 'This will verify the recipient and add them to the AI matching queue. The approval will be recorded on the blockchain.'
            : 'This will permanently reject this recipient registration.'
        }
        confirmLabel={confirmModal.action === 'approve' ? 'Approve & Enqueue' : 'Reject'}
        variant={confirmModal.action === 'approve' ? 'success' : 'danger'}
        onConfirm={executeAction}
        onCancel={() => setConfirmModal({ open: false, recipientId: '', action: 'approve' })}
      />
    </>
  );
}
