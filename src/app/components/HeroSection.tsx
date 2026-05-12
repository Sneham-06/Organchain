'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Brain, Link2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const floatingStats = [
  { value: '12,847', label: 'Donors', color: '#00d4ff' },
  { value: '98.2%', label: 'Survival Rate', color: '#00ff88' },
  { value: '3,561', label: 'Matches', color: '#a855f7' },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="gradient-hero chain-pattern relative overflow-hidden min-h-screen flex items-center">
      {/* Animated background orbs */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none glow-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'glowPulse 3s ease-in-out infinite 1s',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 255, 136, 0.03) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Floating orbit ring */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border pointer-events-none hidden xl:block orbit-ring"
        style={{ borderColor: 'rgba(0, 212, 255, 0.08)' }}
      />
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border pointer-events-none hidden xl:block"
        style={{
          borderColor: 'rgba(168, 85, 247, 0.06)',
          animation: 'orbitSpin 15s linear infinite reverse',
          margin: 'auto',
          transform: 'translate(calc(50% - 128px), -50%)',
        }}
      />
      <div className="relative max-w-screen-2xl mx-auto px-4 lg:px-8 py-20 lg:py-28 w-full">
        <div className="max-w-3xl">
          {/* Trust badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{
              background: 'rgba(0, 212, 255, 0.08)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.08)',
            }}
          >
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#00ff88' }} />
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#00d4ff' }}>
              Blockchain-Secured · AI-Powered · HIPAA Compliant
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`text-hero-xl font-bold leading-tight mb-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ color: '#e2eaf8' }}
          >
            Blockchain-Based{' '}
            <span className="gradient-text text-glow-cyan">Organ Donation</span>
            <br />
            &{' '}
            <span className="gradient-text-cyan-violet">AI Allocation</span>{' '}
            System
          </h1>

          <p
            className={`text-hero-sm mb-8 max-w-2xl transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ color: 'rgba(107, 138, 173, 0.9)', lineHeight: '1.7' }}
          >
            OrganChain connects verified organ donors with compatible recipients
            through AI-driven compatibility scoring and immutable blockchain
            verification — giving transplant coordinators the confidence to save
            lives faster.
          </p>

          {/* Feature pills */}
          <div
            className={`flex flex-wrap gap-3 mb-10 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {[
              { icon: Brain, label: 'AI Compatibility Matching', color: '#a855f7' },
              { icon: Link2, label: 'Immutable Blockchain Ledger', color: '#00d4ff' },
              { icon: Shield, label: 'End-to-End Audit Trail', color: '#00ff88' },
            ]?.map((item) => {
              const Icon = item?.icon;
              return (
                <div
                  key={`pill-${item?.label}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{
                    background: 'rgba(10, 22, 40, 0.6)',
                    border: `1px solid ${item?.color}30`,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Icon size={14} style={{ color: item?.color }} />
                  <span className="text-sm font-medium" style={{ color: 'rgba(226, 234, 248, 0.85)' }}>
                    {item?.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CTA buttons */}
          <div
            className={`flex flex-wrap gap-3 mb-16 transition-all duration-700 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Link href="/hospital-dashboard" className="btn-primary text-base px-7 py-3.5">
              Hospital Dashboard <ArrowRight size={16} />
            </Link>
            <Link
              href="/ai-matching-dashboard"
              className="btn-outline text-base px-7 py-3.5"
            >
              <Brain size={16} /> View AI Matching
            </Link>
          </div>

          {/* Floating stats */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {floatingStats?.map((stat) => (
              <div
                key={stat?.label}
                className="flex items-center gap-3 px-5 py-3 rounded-xl"
                style={{
                  background: 'rgba(10, 22, 40, 0.7)',
                  border: `1px solid ${stat?.color}20`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ background: stat?.color, boxShadow: `0 0 8px ${stat?.color}` }}
                />
                <div>
                  <p className="text-xl font-bold tabular-nums" style={{ color: stat?.color }}>
                    {stat?.value}
                  </p>
                  <p className="text-xs" style={{ color: 'rgba(107, 138, 173, 0.8)' }}>
                    {stat?.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #050b18)' }}
      />
    </section>
  );
}