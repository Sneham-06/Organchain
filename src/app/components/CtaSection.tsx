import React from 'react';
import Link from 'next/link';
import { Building2, UserCircle, Heart, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const ctaItems = [
  {
    key: 'cta-hospital',
    icon: Building2,
    title: 'Hospital Portal',
    description:
      'Manage donor & recipient approvals, review AI match scores, and access blockchain transaction logs.',
    href: '/hospital-dashboard',
    label: 'Hospital Login',
    color: '#00d4ff',
    glow: 'rgba(0, 212, 255, 0.12)',
    border: 'rgba(0, 212, 255, 0.25)',
    gradient: 'linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, rgba(0, 153, 204, 0.05) 100%)',
  },
  {
    key: 'cta-donor',
    icon: UserCircle,
    title: 'Donor Registration',
    description:
      'Register as an organ donor, provide medical details, and select your hospital partner.',
    href: '/hospital-dashboard',
    label: 'Register as Donor',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.25)',
    gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(124, 58, 237, 0.05) 100%)',
  },
  {
    key: 'cta-recipient',
    icon: Heart,
    title: 'Recipient Registration',
    description:
      'Register as a transplant recipient, specify required organ and urgency level, and get matched.',
    href: '/hospital-dashboard',
    label: 'Register as Recipient',
    color: '#ff4d6d',
    glow: 'rgba(255, 77, 109, 0.12)',
    border: 'rgba(255, 77, 109, 0.25)',
    gradient: 'linear-gradient(135deg, rgba(255, 77, 109, 0.08) 0%, rgba(220, 38, 38, 0.05) 100%)',
  },
];

export default function CtaSection() {
  return (
    <section
      id="about"
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1f 0%, #050b18 100%)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0, 212, 255, 0.04) 0%, transparent 70%)',
        }}
      />
      <div className="relative max-w-screen-2xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Get Started</p>
          <h2
            className="text-4xl font-bold mb-4"
            style={{ color: '#e2eaf8', letterSpacing: '-0.02em' }}
          >
            Access the OrganChain platform
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: 'rgba(107, 138, 173, 0.9)' }}>
            Choose your role to access the platform — hospitals, donors, and
            recipients each have a dedicated portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ctaItems?.map((item) => {
            const Icon = item?.icon;
            return (
              <div
                key={item?.key}
                className="relative rounded-2xl p-8 flex flex-col gap-5 card-hover overflow-hidden"
                style={{
                  background: item?.gradient,
                  border: `1px solid ${item?.border}`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Corner glow */}
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${item?.glow} 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                  }}
                />
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: item?.glow,
                      border: `1px solid ${item?.border}`,
                      boxShadow: `0 0 20px ${item?.glow}`,
                    }}
                  >
                    <Icon size={26} style={{ color: item?.color }} />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#e2eaf8' }}>
                    {item?.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(107, 138, 173, 0.85)' }}>
                    {item?.description}
                  </p>
                  <Link
                    href={item?.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200"
                    style={{
                      background: item?.glow,
                      border: `1px solid ${item?.border}`,
                      color: item?.color,
                    }}
                  >
                    {item?.label} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}