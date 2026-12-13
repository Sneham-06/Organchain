'use client';
import React from 'react';
import { UserPlus, Brain, Link2, Truck, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    key: 'step-1',
    icon: UserPlus,
    title: 'Registration',
    description:
      'Hospitals register donors and recipients. Medical details, blood type, and urgency are securely captured.',
    gradient: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
    glow: 'rgba(14,165,233,0.3)',
  },
  {
    key: 'step-2',
    icon: Brain,
    title: 'AI Analysis',
    description:
      'The AI engine scores every donor-recipient pair across 6 dimensions, producing a priority list.',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
    glow: 'rgba(139,92,246,0.3)',
  },
  {
    key: 'step-3',
    icon: Link2,
    title: 'Blockchain Auth',
    description:
      'Upon approval, the allocation is recorded as an immutable transaction with a unique hospital signature.',
    gradient: 'linear-gradient(135deg, #10b981, #34d399)',
    glow: 'rgba(16,185,129,0.3)',
  },
  {
    key: 'step-4',
    icon: Truck,
    title: 'Organ Tracking',
    description:
      'Real-time status updates — dispatched, in transit, delivered — are recorded at each checkpoint.',
    gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    glow: 'rgba(245,158,11,0.3)',
  },
  {
    key: 'step-5',
    icon: CheckCircle2,
    title: 'Confirmation',
    description:
      'Post-transplant confirmation closes the case. The full audit trail is permanently accessible.',
    gradient: 'linear-gradient(135deg, #ec4899, #f472b6)',
    glow: 'rgba(236,72,153,0.3)',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-24 relative overflow-hidden"
      style={{ background: '#09090b' }}
    >
      {/* Blobs */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative max-w-screen-xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: '#a1a1aa' }}
          >
            The Process
          </p>
          <h2
            className="text-4xl font-extrabold mb-4 text-[#fafafa]"
            style={{ letterSpacing: '-0.03em' }}
          >
            How OrganChain works
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#a1a1aa', lineHeight: '1.6' }}>
            A seamless, secure 5-step pipeline from donor registration to transplant confirmation.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div
            className="hidden lg:block absolute top-10 left-0 right-0 h-px mx-16 z-0"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(161,161,170,0.2) 30%, rgba(161,161,170,0.2) 70%, transparent)',
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.key} className="flex flex-col items-center text-center group">
                  <div
                    className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:-translate-y-2"
                    style={{ background: step.gradient, boxShadow: `0 8px 24px ${step.glow}` }}
                  >
                    <Icon size={28} color="#fff" />
                    <div
                      className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2"
                      style={{
                        background: '#09090b',
                        borderColor: 'rgba(255,255,255,0.2)',
                        color: '#fafafa',
                      }}
                    >
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-3 text-[#fafafa]">{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#a1a1aa' }}>
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
