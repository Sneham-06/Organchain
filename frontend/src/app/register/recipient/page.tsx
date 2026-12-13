'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { recipientService } from '@/services/recipients';
import { toast } from 'sonner';
import {
  Activity,
  User,
  Building2,
  ChevronLeft,
  Droplets,
  Heart,
  AlertCircle,
  Check,
} from 'lucide-react';

import { getApiUrl } from '@/constants';

export default function RecipientRegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [requiredOrgan, setRequiredOrgan] = useState('Kidney');
  const [urgency, setUrgency] = useState<'critical' | 'high' | 'medium' | 'low'>('medium');
  const [waitingTimeDays, setWaitingTimeDays] = useState('');
  const [hospitalName, setHospitalName] = useState('Apollo Hospitals, Chennai');
  const [medicalCondition, setMedicalCondition] = useState('');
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

    if (
      !name ||
      !age ||
      !bloodGroup ||
      !requiredOrgan ||
      !urgency ||
      !waitingTimeDays ||
      !hospitalName
    ) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Name validation: alphabets, spaces, and periods only
    const nameRegex = /^[a-zA-Z\s.]+$/;
    if (!nameRegex.test(name.trim())) {
      toast.error('Recipient Name can only contain letters, spaces, and periods');
      return;
    }

    setLoading(true);
    try {
      const res = await recipientService.create({
        name: name.trim(),
        age: parseInt(age),
        blood_group: bloodGroup,
        required_organ: requiredOrgan,
        urgency,
        waiting_time_days: parseInt(waitingTimeDays),
        hospital_name: hospitalName,
        medical_condition: medicalCondition || 'None',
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
            background: 'radial-gradient(circle, rgba(239,68,68,0.06) 0%, transparent 70%)',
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
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-rose-100 shadow-sm">
              <Check className="text-rose-500 font-bold" size={28} />
            </div>
            <h2
              className="text-xl font-bold mb-2 text-gray-900"
              style={{ letterSpacing: '-0.02em' }}
            >
              Registration Submitted!
            </h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Thank you, <span className="font-semibold text-gray-700">{name}</span>. Your recipient
              profile has been successfully sent to{' '}
              <span className="font-semibold text-gray-700">{hospitalName}</span> to join the AI
              transplant queue.
            </p>

            <div className="bg-gray-50 border border-black/5 rounded-xl p-4 text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Organ Required:</span>
                <span className="font-semibold text-gray-800">{requiredOrgan}</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Blood Group:</span>
                <span className="font-semibold text-gray-800">{bloodGroup}</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Age:</span>
                <span className="font-semibold text-gray-800">{age} years</span>
              </div>
              <div className="flex justify-between border-b border-black/5 pb-1.5">
                <span className="text-gray-400">Urgency:</span>
                <span className="font-semibold text-rose-500 uppercase tracking-wider text-[10px]">
                  {urgency}
                </span>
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
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                boxShadow: '0 4px 15px rgba(239,68,68,0.2)',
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
          background: 'linear-gradient(145deg, #4c0519, #0f172a, #881337)',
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
              'linear-gradient(160deg, rgba(76,5,25,0.72) 0%, rgba(15,23,42,0.55) 50%, rgba(136,19,55,0.75) 100%)',
          }}
        />
        {/* Orbs */}
        <div
          className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(244,63,94,0.25) 0%, transparent 70%)',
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
                background: 'linear-gradient(135deg, rgba(244,63,94,0.3), rgba(14,165,233,0.3))',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <Activity size={20} style={{ color: '#fb7185' }} />
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Organ<span style={{ color: '#fb7185' }}>Chain</span>
            </span>
          </Link>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(244,63,94,0.15)',
                color: '#fb7185',
                border: '1px solid rgba(244,63,94,0.25)',
              }}
            >
              <Activity size={11} />
              Recipient Care Program
            </div>
            <h2
              className="text-3xl font-extrabold leading-tight"
              style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
            >
              Fast-track your search
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #fb7185, #7dd3fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                with AI organ matching
              </span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '380px' }}
            >
              Registering on OrganChain places your case on a nationwide AI-matched waiting list
              based on clinical urgency and blood compatibility.
            </p>
          </div>

          <div className="space-y-3">
            {[
              'AI-driven urgency & blood group compatibility scoring',
              'Direct connection with 134+ accredited hospital partners',
              'Real-time cold-chain tracking notification',
              'HIPAA & GDPR privacy protections for medical records',
            ].map((p) => (
              <div key={p} className="flex items-center gap-3">
                <Check size={15} style={{ color: '#fb7185', flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  {p}
                </span>
              </div>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Organs Matched', value: '2,847', color: '#fb7185' },
              { label: 'Hospitals', value: '134+', color: '#38bdf8' },
              { label: 'Lives Saved', value: '1,923', color: '#34d399' },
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
              borderLeft: '2px solid rgba(251,113,133,0.4)',
              paddingLeft: '12px',
            }}
          >
            &quot;Hope is the pillar of the world. Science makes hope reality.&quot;
          </blockquote>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Already registered or looking to sign in?{' '}
            <Link
              href="/login"
              className="font-semibold hover:opacity-80"
              style={{ color: '#fb7185' }}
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
                background: 'linear-gradient(135deg, rgba(239,68,68,0.12), rgba(14,165,233,0.12))',
                border: '1px solid rgba(239,68,68,0.2)',
                boxShadow: '0 0 30px rgba(239,68,68,0.1)',
              }}
            >
              <Activity size={24} style={{ color: '#ef4444' }} />
            </div>
            <div>
              <h1
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: '#09090b', letterSpacing: '-0.03em' }}
              >
                Recipient <span style={{ color: '#ef4444' }}>Registration</span>
              </h1>
              <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>
                Register to join the transplant waiting list.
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
                    placeholder="e.g. Kavitha Subramaniam"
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
                    min="1"
                    max="100"
                    placeholder="e.g. 45"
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

              {/* Required Organ & Hospital Partner */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Required Organ
                  </label>
                  <select
                    value={requiredOrgan}
                    onChange={(e) => setRequiredOrgan(e.target.value)}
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

              {/* Urgency & Waiting Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Urgency Level
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as any)}
                    className="input-field"
                    style={{ background: '#fafafa' }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: '#3f3f46' }}
                  >
                    Time on Waiting List (Days)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="e.g. 180"
                    value={waitingTimeDays}
                    onChange={(e) => setWaitingTimeDays(e.target.value)}
                    className="input-field"
                    style={{ background: '#fafafa' }}
                  />
                </div>
              </div>

              {/* Medical Condition */}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#3f3f46' }}>
                  Primary Diagnosis / Medical Condition
                </label>
                <input
                  type="text"
                  placeholder="e.g. End-stage renal disease"
                  value={medicalCondition}
                  onChange={(e) => setMedicalCondition(e.target.value)}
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
                    ? 'rgba(239,68,68,0.5)'
                    : 'linear-gradient(135deg, #ef4444, #dc2626)',
                  color: '#ffffff',
                  boxShadow: loading ? 'none' : '0 4px 15px rgba(239,68,68,0.25)',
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
