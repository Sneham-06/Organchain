'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { donorService } from '@/services/donors';
import { toast } from 'sonner';
import { Activity, User, Building2, ChevronLeft, Droplets, Heart, Check } from 'lucide-react';

import { getApiUrl } from '@/constants';

export default function DonorRegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [organ, setOrgan] = useState('Kidney');
  const [hospitalName, setHospitalName] = useState('Apollo Hospitals, Chennai');
  const [smokingStatus, setSmokingStatus] = useState('Non-smoker');
  const [medicalConditions, setMedicalConditions] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [hospitals, setHospitals] = useState<string[]>([
    'Apollo Hospitals, Chennai',
    'Fortis Hospital, Bangalore',
    'AIIMS, New Delhi',
    'Lilavati Hospital, Mumbai',
  ]);

  useEffect(() => {
    fetch(`${getApiUrl()}/profiles/hospitals`)
      .then((res) => res.json())
      .then((res) => {
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          const combined = Array.from(new Set([...res.data, ...hospitals]));
          setHospitals(combined);
          if (!combined.includes(hospitalName)) {
            setHospitalName(combined[0]);
          }
        }
      })
      .catch((err) => console.warn('Failed to load registered hospitals:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !age || !bloodGroup || !organ || !hospitalName || !smokingStatus) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Name validation: alphabets, spaces, and periods only
    const nameRegex = /^[a-zA-Z\s.]+$/;
    if (!nameRegex.test(name.trim())) {
      toast.error('Donor Name can only contain letters, spaces, and periods');
      return;
    }

    setLoading(true);
    try {
      const res = await donorService.create({
        name: name.trim(),
        age: parseInt(age),
        blood_group: bloodGroup,
        organ,
        hospital_name: hospitalName,
        smoking_status: smokingStatus,
        medical_conditions: medicalConditions || 'None',
      });

      if (res?.success) {
        toast.success('Registration successful!');
        setIsSuccess(true);
      } else {
        toast.error(res?.error || 'Registration failed');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit registration');
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        className="min-h-screen flex items-center justify-center relative overflow-hidden py-10"
        style={{ background: '#fafafa' }}
      >
        {/* Background orbs */}
        <div
          className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.04) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

        <div className="relative z-10 w-full max-w-md px-4">
          <div
            className="rounded-2xl p-8 text-center animate-fadeIn"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
            }}
          >
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-sm">
              <Check className="text-emerald-500 font-bold" size={28} />
            </div>
            <h2
              className="text-xl font-bold mb-2 text-gray-900"
              style={{ letterSpacing: '-0.02em' }}
            >
              Registration Submitted!
            </h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Thank you, <span className="font-semibold text-gray-700">{name}</span>. Your donor
              profile has been successfully sent to{' '}
              <span className="font-semibold text-gray-700">{hospitalName}</span> for clinical
              review.
            </p>

            <div className="bg-gray-50 border border-black/5 rounded-xl p-4 text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Organ:</span>
                <span className="font-semibold text-gray-800">{organ}</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Blood Group:</span>
                <span className="font-semibold text-gray-800">{bloodGroup}</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Age:</span>
                <span className="font-semibold text-gray-800">{age} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="font-bold text-amber-500 uppercase tracking-wider text-[10px]">
                  Pending Verification
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex w-full items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                boxShadow: '0 4px 15px rgba(16,185,129,0.2)',
              }}
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#f8fafc' }}>
      {/* ── Left Panel ── */}
      <div
        className="hidden lg:flex lg:w-[48%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #064e3b, #0f172a, #065f46)',
        }}
      >
        {/* Background photo */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url(/login-panel-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%',
            opacity: 0.38,
          }}
        />
        {/* Balanced overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(160deg, rgba(4,47,38,0.72) 0%, rgba(15,23,42,0.55) 50%, rgba(6,95,70,0.75) 100%)',
          }}
        />
        {/* Orbs */}
        <div
          className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-[-60px] left-[-60px] w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group transition-opacity hover:opacity-85"
            title="Back to OrganChain Home"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(14,165,233,0.3))',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <Heart size={20} style={{ color: '#34d399' }} />
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#34d399' }}>Chain</span>
            </span>
          </Link>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(16,185,129,0.15)',
                color: '#34d399',
                border: '1px solid rgba(16,185,129,0.25)',
              }}
            >
              <Heart size={11} />
              Donor Hero Program
            </div>
            <h2
              className="text-3xl font-extrabold leading-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Give the gift
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #34d399, #7dd3fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                of a second chance
              </span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '380px' }}
            >
              One organ donor can save up to 8 lives. Registering as a donor ensures your choice is
              securely recorded on the blockchain network.
            </p>
          </div>

          <div className="space-y-3">
            {[
              'Fully encrypted and confidential registration',
              'Verified medical partner hospital matching',
              'Real-time notify to preferred hospital network',
              'Honoring donor consent with immutable blockchain integrity',
            ].map((p) => (
              <div key={p} className="flex items-center gap-3">
                <Check size={15} style={{ color: '#34d399', flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  {p}
                </span>
              </div>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Organs Matched', value: '2,847', color: '#34d399' },
              { label: 'Hospitals', value: '134+', color: '#38bdf8' },
              { label: 'Lives Saved', value: '1,923', color: '#f43f5e' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-3.5 space-y-1"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <p className="text-lg font-bold" style={{ color: '#ffffff' }}>
                  {s.value}
                </p>
                <p className="text-[11px] leading-tight" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="relative z-10">
          <blockquote
            className="text-xs italic mb-2"
            style={{
              color: 'rgba(255,255,255,0.4)',
              borderLeft: '2px solid rgba(52,211,153,0.4)',
              paddingLeft: '12px',
            }}
          >
            &quot;The greatest legacy is the gift of life to someone in need.&quot;
          </blockquote>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Already registered or looking to sign in?{' '}
            <Link
              href="/login"
              className="font-semibold hover:opacity-80"
              style={{ color: '#34d399' }}
            >
              Hospital login →
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right Panel / Form ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 relative overflow-y-auto">
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

        <div className="relative z-10 w-full max-w-xl">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold mb-6 transition-colors hover:opacity-80"
            style={{ color: '#71717a' }}
          >
            <ChevronLeft size={14} /> Back to home
          </Link>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center relative flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(14,165,233,0.12))',
                border: '1px solid rgba(16,185,129,0.2)',
                boxShadow: '0 0 30px rgba(16,185,129,0.1)',
              }}
            >
              <Heart size={24} style={{ color: '#10b981' }} />
            </div>
            <div>
              <h1
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: '#09090b', letterSpacing: '-0.03em' }}
              >
                Donor <span style={{ color: '#10b981' }}>Registration</span>
              </h1>
              <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>
                Register to save lives. Provide your details securely.
              </p>
            </div>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl p-7"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full name */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#3f3f46' }}>
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: '#a1a1aa' }}
                  />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field pl-10"
                    style={{ background: '#fafafa' }}
                  />
                </div>
              </div>

              {/* Age & Blood Group */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Age
                  </label>
                  <input
                    type="number"
                    required
                    min="18"
                    max="100"
                    placeholder="Min. 18"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="input-field"
                    style={{ background: '#fafafa' }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Blood Group
                  </label>
                  <div className="relative">
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className="input-field"
                      style={{ background: '#fafafa' }}
                    >
                      {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Organ to Donate & Hospital Partner */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Organ to Donate
                  </label>
                  <select
                    value={organ}
                    onChange={(e) => setOrgan(e.target.value)}
                    className="input-field"
                    style={{ background: '#fafafa' }}
                  >
                    {['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas'].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Preferred Hospital Partner
                  </label>
                  <select
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    className="input-field"
                    style={{ background: '#fafafa' }}
                  >
                    {hospitals.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Smoking Status */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#3f3f46' }}>
                  Smoking Status
                </label>
                <select
                  value={smokingStatus}
                  onChange={(e) => setSmokingStatus(e.target.value)}
                  className="input-field"
                  style={{ background: '#fafafa' }}
                >
                  {['Non-smoker', 'Former smoker', 'Current smoker'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Medical Conditions */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#3f3f46' }}>
                  Existing Medical Conditions (If any)
                </label>
                <input
                  type="text"
                  placeholder="e.g. None / Mild Hypertension"
                  value={medicalConditions}
                  onChange={(e) => setMedicalConditions(e.target.value)}
                  className="input-field"
                  style={{ background: '#fafafa' }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 active:scale-[0.98] mt-4 cursor-pointer"
                style={{
                  background: loading
                    ? 'rgba(16,185,129,0.5)'
                    : 'linear-gradient(135deg, #10b981, #059669)',
                  color: '#ffffff',
                  boxShadow: loading ? 'none' : '0 4px 15px rgba(16,185,129,0.25)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Registering…
                  </span>
                ) : (
                  'Submit Registration'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
