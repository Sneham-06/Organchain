'use client';
import React from 'react';
import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="p-4 md:p-6 lg:p-8 min-h-[96vh] flex flex-col bg-[#f8f9fa]">
      {/* The big rounded card */}
      <div className="relative flex-1 w-full rounded-[2.5rem] overflow-hidden flex flex-col">
        {/* Background Image - two hands, one giving to another — warm medical feel */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero-bg.jpg')",
          }}
        />

        {/* Layered overlays — keep warmth of the photo, darken just enough for text */}
        <div className="absolute inset-0 bg-slate-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />

        {/* Content container */}
        <div className="relative z-10 flex flex-col justify-between flex-1 p-8 md:p-12 lg:p-14">
          {/* Top Logo */}
          <div className="flex items-center gap-2">
            <Leaf className="text-white" size={20} />
            <span className="font-semibold text-base text-white tracking-wide">OrganChain</span>
          </div>

          {/* Bottom Content Area */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-auto">
            {/* Headlines */}
            <div className="max-w-2xl">
              <h1
                className="font-bold text-white leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', letterSpacing: '-0.02em' }}
              >
                Care that connects
                <br />
                lives
              </h1>
              <p className="text-sm md:text-base text-white/80 max-w-md font-normal leading-relaxed">
                Helping hospitals and donors find meaningful matches and giving patients a second
                chance at life through AI precision.
              </p>
            </div>

            {/* CTA Button */}
            <div className="shrink-0 pb-1">
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-9 py-4 rounded-full font-semibold text-[#0f172a] text-base transition-all hover:scale-105 active:scale-95 shadow-lg"
                style={{ background: '#93c5fd' }}
              >
                Hospital Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
