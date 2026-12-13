'use client';
import React from 'react';
import Link from 'next/link';
import { Building2, UserCircle, Heart, ArrowRight } from 'lucide-react';

const ctaItems = [
  {
    key: 'cta-hospital',
    icon: Building2,
    title: 'Hospital Portal',
    description:
      'Manage donor & recipient approvals, review AI match scores, and access blockchain transaction logs.',
    href: '/login',
    label: 'Hospital Login',
    iconBg: 'rgba(14,165,233,0.1)',
    iconColor: '#0ea5e9',
    accentBar: '#0ea5e9',
  },
  {
    key: 'cta-donor',
    icon: UserCircle,
    title: 'Donor Registration',
    description:
      'Register as an organ donor, provide medical details, and select your hospital partner.',
    href: '/register/donor',
    label: 'Register as Donor',
    iconBg: 'rgba(16,185,129,0.1)',
    iconColor: '#10b981',
    accentBar: '#10b981',
  },
  {
    key: 'cta-recipient',
    icon: Heart,
    title: 'Recipient Registration',
    description:
      'Register as a transplant recipient, specify required organ and urgency level, and get matched.',
    href: '/register/recipient',
    label: 'Register as Recipient',
    iconBg: 'rgba(239,68,68,0.1)',
    iconColor: '#ef4444',
    accentBar: '#ef4444',
  },
];

export default function CtaSection() {
  return (
    <section id="about" className="py-24" style={{ background: '#fafafa' }}>
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: '#71717a' }}
          >
            Get Started
          </p>
          <h2
            className="text-4xl font-extrabold mb-4"
            style={{ color: '#09090b', letterSpacing: '-0.03em' }}
          >
            Access the OrganChain platform
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: '#52525b', lineHeight: '1.6' }}>
            Choose your role to access the platform — hospitals, donors, and recipients each have a
            dedicated portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ctaItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                className="group relative bg-white border border-[#e4e4e7] p-8 flex flex-col gap-6 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    `0 12px 40px ${item.iconColor}15, 0 4px 12px rgba(0,0,0,0.05)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${item.iconColor}30`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.02)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#e4e4e7';
                }}
              >
                {/* Accent top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: item.accentBar }}
                />

                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: item.iconBg, border: `1px solid ${item.iconColor}20` }}
                >
                  <Icon size={24} style={{ color: item.iconColor }} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#09090b' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#52525b' }}>
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{ background: '#09090b', color: '#fafafa' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = '#27272a';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = '#09090b';
                  }}
                >
                  {item.label} <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
