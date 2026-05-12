import React from 'react';
import { UserPlus, Brain, Link2, Truck, CheckCircle2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  {
    key: 'step-1',
    number: '01',
    icon: UserPlus,
    title: 'Donor & Recipient Registration',
    description:
      'Donors and recipients register through their hospital portal. Medical details, blood type, organ information, and urgency levels are captured and securely stored.',
    color: '#00d4ff',
    glow: 'rgba(0, 212, 255, 0.15)',
  },
  {
    key: 'step-2',
    number: '02',
    icon: Brain,
    title: 'AI Compatibility Analysis',
    description:
      'The AI engine scores every donor-recipient pair across 6 compatibility dimensions, producing a ranked priority list for the transplant coordinator.',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.15)',
  },
  {
    key: 'step-3',
    number: '03',
    icon: Link2,
    title: 'Blockchain Verification',
    description:
      'Upon coordinator approval, the allocation is recorded as an immutable transaction on the blockchain with a unique hash, timestamp, and hospital signature.',
    color: '#00ff88',
    glow: 'rgba(0, 255, 136, 0.15)',
  },
  {
    key: 'step-4',
    number: '04',
    icon: Truck,
    title: 'Organ Transport & Tracking',
    description:
      'The organ enters the tracked transport lifecycle. Real-time status updates — dispatched, in transit, delivered — are recorded at each checkpoint.',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.15)',
  },
  {
    key: 'step-5',
    number: '05',
    icon: CheckCircle2,
    title: 'Transplant Confirmation',
    description:
      'Post-transplant confirmation closes the case. The full audit trail from registration to transplant is permanently recorded and accessible for review.',
    color: '#00ff88',
    glow: 'rgba(0, 255, 136, 0.15)',
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 relative overflow-hidden"
      style={{ background: '#060d1f' }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-14">
          <p className="section-label mb-3">The Process</p>
          <h2
            className="text-4xl font-bold"
            style={{ color: '#e2eaf8', letterSpacing: '-0.02em' }}
          >
            How OrganChain works
          </h2>
        </div>

        {/* Steps with connecting line */}
        <div className="relative">
          {/* Horizontal connector (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-0 right-0 h-px mx-16 z-0"
            style={{
              background: 'linear-gradient(90deg, rgba(0, 212, 255, 0.1), rgba(0, 212, 255, 0.4), rgba(168, 85, 247, 0.4), rgba(0, 255, 136, 0.4), rgba(0, 255, 136, 0.1))',
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps?.map((step, i) => {
              const Icon = step?.icon;
              return (
                <div key={step?.key} className="flex flex-col items-center text-center group">
                  {/* Icon circle */}
                  <div
                    className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'rgba(10, 22, 40, 0.9)',
                      border: `1px solid ${step?.color}40`,
                      boxShadow: `0 0 20px ${step?.glow}, 0 4px 20px rgba(0,0,0,0.4)`,
                    }}
                  >
                    <Icon size={28} style={{ color: step?.color }} />
                    {/* Number badge */}
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background: step?.color,
                        color: '#050b18',
                        boxShadow: `0 0 10px ${step?.color}80`,
                      }}
                    >
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-sm font-bold mb-2" style={{ color: '#e2eaf8' }}>
                    {step?.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
                    {step?.description}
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