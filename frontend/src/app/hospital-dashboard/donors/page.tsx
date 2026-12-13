'use client';
import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { useAuth } from '@/context/AuthContext';
import PendingDonorsTable from '../components/PendingDonorsTable';
import VerifiedDonorsTable from '../components/VerifiedDonorsTable';
import { Users, RefreshCw } from 'lucide-react';

export default function DonorsPage() {
  const { profile, role } = useAuth();
  const isAdmin = role === 'hospital_admin';
  const { donors, loading, loadData, handleRegisterDonor, handleApproveDonor, handleRejectDonor } =
    useDashboard();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorAge, setDonorAge] = useState('');
  const [donorBloodGroup, setDonorBloodGroup] = useState('O+');
  const [donorOrgan, setDonorOrgan] = useState('Kidney');
  const [donorSmokingStatus, setDonorSmokingStatus] = useState('Non-smoker');
  const [donorMedicalConditions, setDonorMedicalConditions] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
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
      setIsModalOpen(false);
    }
  };

  const hospitalName = profile?.hospital_name || 'Apollo Hospitals, Chennai';
  const { searchQuery } = useDashboard();
  const hospitalDonors = donors.filter((d) => d.hospital === hospitalName);

  const filteredDonors = hospitalDonors.filter(
    (d) =>
      !searchQuery ||
      d.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      d.organ?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      d.bloodGroup?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  const pendingDonors = filteredDonors.filter((d) => d.status === 'pending');
  const verifiedDonors = filteredDonors.filter((d) => d.status === 'verified');

  if (loading && donors.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">Loading donors directory...</p>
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
            style={{ background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)' }}
          >
            <Users size={20} style={{ color: '#0ea5e9' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Organ Donors Registry
            </h1>
            <p className="text-xs text-muted-foreground">
              {hospitalName} — Manage and verify organ listings
            </p>
          </div>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer text-white"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)',
              boxShadow: '0 4px 10px rgba(139,92,246,0.15)',
            }}
          >
            + Register Donor
          </button>
        )}
      </div>

      {/* Main Tables */}
      <div className="space-y-6">
        <PendingDonorsTable
          donors={pendingDonors}
          onApprove={handleApproveDonor}
          onReject={handleRejectDonor}
        />
        <VerifiedDonorsTable donors={verifiedDonors} />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-black/10 shadow-2xl p-6 relative overflow-hidden transition-all transform scale-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold" style={{ color: '#09090b' }}>
                Register New Donor
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Add a new organ donor to the registry. The donor record will be saved in Supabase as
              pending verification.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  onClick={() => setIsModalOpen(false)}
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
    </div>
  );
}
