'use client';
import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { useAuth } from '@/context/AuthContext';
import PendingRecipientsTable from '../components/PendingRecipientsTable';
import VerifiedRecipientsTable from '../components/VerifiedRecipientsTable';
import { Activity, RefreshCw } from 'lucide-react';

export default function RecipientsPage() {
  const { profile, role } = useAuth();
  const isAdmin = role === 'hospital_admin';
  const {
    recipients,
    loading,
    loadData,
    handleRegisterRecipient,
    handleApproveRecipient,
    handleRejectRecipient,
  } = useDashboard();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [recipientBloodGroup, setRecipientBloodGroup] = useState('O+');
  const [recipientOrgan, setRecipientOrgan] = useState('Kidney');
  const [recipientUrgency, setRecipientUrgency] = useState<'critical' | 'high' | 'medium' | 'low'>(
    'medium'
  );
  const [recipientWaitingTime, setRecipientWaitingTime] = useState('');
  const [recipientMedicalConditions, setRecipientMedicalConditions] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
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
      setIsModalOpen(false);
    }
  };

  const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
  const { searchQuery } = useDashboard();
  const hospitalRecipients = recipients.filter((r) => r.hospital === hospitalName);

  const filteredRecipients = hospitalRecipients.filter(
    (r) =>
      !searchQuery ||
      r.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      r.requiredOrgan?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      r.bloodGroup?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  const pendingRecipients = filteredRecipients.filter((r) => r.status === 'pending');
  const verifiedRecipients = filteredRecipients.filter((r) => r.status === 'verified');

  if (loading && recipients.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">
          Loading recipients directory...
        </p>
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
            style={{
              background: 'rgba(251,113,133,0.1)',
              border: '1px solid rgba(251,113,133,0.2)',
            }}
          >
            <Activity size={20} style={{ color: '#fb7185' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Transplant Recipients Queue
            </h1>
            <p className="text-xs text-muted-foreground">
              {hospitalName} — Manage and prioritize recipient candidates
            </p>
          </div>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer text-white"
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)',
              boxShadow: '0 4px 10px rgba(139,92,246,0.15)',
            }}
          >
            + Register Recipient
          </button>
        )}
      </div>

      {/* Main Tables */}
      <div className="space-y-6">
        <PendingRecipientsTable
          recipients={pendingRecipients}
          onApprove={handleApproveRecipient}
          onReject={handleRejectRecipient}
        />
        <VerifiedRecipientsTable recipients={verifiedRecipients} />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-black/10 shadow-2xl p-6 relative overflow-hidden transition-all transform scale-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{ color: '#09090b' }}>
                Register New Recipient
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Add a new transplant recipient candidate. The recipient record will be saved in
              Supabase as pending verification.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  onClick={() => setIsModalOpen(false)}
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
