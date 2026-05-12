import React from 'react';
import { User, Droplets, Heart, Building2, CheckCircle2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const donor = {
  name: 'Arjun Mehta',
  age: 34,
  bloodGroup: 'O+',
  organ: 'Kidney',
  hospital: 'Apollo Hospitals, Chennai',
  smokingStatus: 'Non-smoker',
  alcoholConsumption: 'None',
  medicalConditions: 'None',
  bmi: '22.4',
  gfr: '94 mL/min',
  hlaType: 'A2, B7, DR4',
  verifiedAt: '2026-05-08',
  txHash: '0x4f3a9b...b92c',
};

export default function DonorProfileCard() {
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
            <h2 className="text-base font-bold" style={{ color: '#e2eaf8' }}>{donor?.name}</h2>
            <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>Verified Donor</p>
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
            { icon: Droplets, label: 'Blood Group', value: donor?.bloodGroup, highlight: true },
            { icon: Heart, label: 'Organ', value: donor?.organ, highlight: false },
            { icon: User, label: 'Age', value: `${donor?.age} years`, highlight: false },
            { icon: Building2, label: 'BMI', value: donor?.bmi, highlight: false },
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
                  <span className="text-xs font-medium" style={{ color: 'rgba(107, 138, 173, 0.7)' }}>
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
            { label: 'HLA Type', value: donor?.hlaType },
            { label: 'GFR (Kidney)', value: donor?.gfr },
            { label: 'Smoking', value: donor?.smokingStatus },
            { label: 'Alcohol', value: donor?.alcoholConsumption },
            { label: 'Medical Conditions', value: donor?.medicalConditions },
          ]?.map((row) => (
            <div
              key={`donor-row-${row?.label}`}
              className="flex items-center justify-between py-1.5 text-xs"
              style={{ borderBottom: '1px solid rgba(0, 212, 255, 0.06)' }}
            >
              <span style={{ color: 'rgba(107, 138, 173, 0.7)' }}>{row?.label}</span>
              <span className="font-semibold" style={{ color: '#e2eaf8' }}>{row?.value}</span>
            </div>
          ))}
        </div>

        {/* Tx hash */}
        <div
          className="mt-4 pt-3 flex items-center gap-2"
          style={{ borderTop: '1px solid rgba(0, 212, 255, 0.08)' }}
        >
          <CheckCircle2 size={12} style={{ color: '#00ff88' }} />
          <span className="text-xs font-mono" style={{ color: 'rgba(0, 212, 255, 0.6)' }}>
            {donor?.txHash}
          </span>
          <span className="text-xs ml-auto" style={{ color: 'rgba(107, 138, 173, 0.5)' }}>
            {donor?.verifiedAt}
          </span>
        </div>
      </div>
    </div>
  );
}