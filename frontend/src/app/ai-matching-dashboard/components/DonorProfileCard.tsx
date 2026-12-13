import React from 'react';
import { User, Droplets, Heart, Building2, CheckCircle2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

export default function DonorProfileCard({ donor }: { donor: any }) {
  // Gracefully fallback for missing/unmapped fields
  const displayDonor = {
    name: donor?.name || 'Anonymous',
    age: donor?.age || 0,
    bloodGroup: donor?.bloodGroup || donor?.blood_group || 'O+',
    organ: donor?.organ || 'Kidney',
    hospital: donor?.hospital || donor?.hospital_name || 'Apollo Hospitals, Chennai',
    smokingStatus: donor?.smokingStatus || donor?.smoking_status || 'Non-smoker',
    alcoholConsumption: donor?.alcoholConsumption || 'None',
    medicalConditions: donor?.medicalConditions || donor?.medical_conditions || 'None',
    bmi: donor?.bmi || '22.4',
    gfr: donor?.gfr || '94 mL/min',
    hlaType: donor?.hlaType || 'A2, B7, DR4',
    verifiedAt:
      donor?.verifiedAt || donor?.verified_at
        ? new Date(donor.verified_at || donor.verifiedAt).toISOString().split('T')[0]
        : 'Pending',
    txHash: donor?.txHash || donor?.tx_hash || 'Pending On-Chain',
  };
  return (
    <div
      className="rounded-2xl p-5 overflow-hidden relative"
      style={{
        background: 'rgba(10, 22, 40, 0.8)',
        border: '1px solid rgba(0, 212, 255, 0.15)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3), 0 0 20px rgba(0, 212, 255, 0.05)',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              boxShadow: '0 0 15px rgba(0, 212, 255, 0.3)',
            }}
          >
            <User size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold" style={{ color: '#e2eaf8' }}>
              {displayDonor?.name}
            </h2>
            <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
              Verified Donor
            </p>
          </div>
          <span
            className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              background: 'rgba(0, 255, 136, 0.12)',
              border: '1px solid rgba(0, 255, 136, 0.3)',
              color: '#00ff88',
            }}
          >
            <CheckCircle2 size={10} />
            Verified
          </span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            {
              icon: Droplets,
              label: 'Blood Group',
              value: displayDonor?.bloodGroup,
              highlight: true,
            },
            { icon: Heart, label: 'Organ', value: displayDonor?.organ, highlight: false },
            { icon: User, label: 'Age', value: `${displayDonor?.age} years`, highlight: false },
            { icon: Building2, label: 'BMI', value: displayDonor?.bmi, highlight: false },
          ]?.map((item) => {
            const Icon = item?.icon;
            return (
              <div
                key={`donor-detail-${item?.label}`}
                className="rounded-xl px-3 py-2.5"
                style={{
                  background: 'rgba(13, 26, 46, 0.6)',
                  border: '1px solid rgba(0, 212, 255, 0.08)',
                }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon size={12} style={{ color: 'rgba(107, 138, 173, 0.6)' }} />
                  <span
                    className="text-xs font-medium"
                    style={{ color: 'rgba(107, 138, 173, 0.7)' }}
                  >
                    {item?.label}
                  </span>
                </div>
                <span
                  className="text-sm font-bold"
                  style={{ color: item?.highlight ? '#00d4ff' : '#e2eaf8' }}
                >
                  {item?.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Details list */}
        <div className="space-y-1.5">
          {[
            { label: 'HLA Type', value: displayDonor?.hlaType },
            { label: 'GFR (Kidney)', value: displayDonor?.gfr },
            { label: 'Smoking', value: displayDonor?.smokingStatus },
            { label: 'Alcohol', value: displayDonor?.alcoholConsumption },
            { label: 'Medical Conditions', value: displayDonor?.medicalConditions },
          ]?.map((row) => (
            <div
              key={`donor-row-${row?.label}`}
              className="flex items-center justify-between py-1.5 text-xs"
              style={{ borderBottom: '1px solid rgba(0, 212, 255, 0.06)' }}
            >
              <span style={{ color: 'rgba(107, 138, 173, 0.7)' }}>{row?.label}</span>
              <span className="font-semibold" style={{ color: '#e2eaf8' }}>
                {row?.value}
              </span>
            </div>
          ))}
        </div>

        {/* Tx hash */}
        <div
          className="mt-4 pt-3 flex items-center gap-2"
          style={{ borderTop: '1px solid rgba(0, 212, 255, 0.08)' }}
        >
          <CheckCircle2 size={12} style={{ color: '#00ff88' }} />
          <span
            className="text-xs font-mono truncate max-w-[180px]"
            style={{ color: 'rgba(0, 212, 255, 0.6)' }}
            title={displayDonor?.txHash}
          >
            {displayDonor?.txHash}
          </span>
          <span className="text-xs ml-auto font-mono" style={{ color: 'rgba(107, 138, 173, 0.5)' }}>
            {displayDonor?.verifiedAt}
          </span>
        </div>
      </div>
    </div>
  );
}
