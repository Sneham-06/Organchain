'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  FilePen,
  Settings2,
  Brain,
} from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import { useAuth } from '@/context/AuthContext';

interface VerifiedDonor {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  organ: string;
  hospital: string;
  verifiedAt: string;
  txHash: string;
  matchStatus: 'matched' | 'available';
}

interface VerifiedDonorsTableProps {
  donors: VerifiedDonor[];
}

const organStyle: Record<string, { color: string; bg: string; border: string }> = {
  Kidney: { color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', border: 'rgba(14,165,233,0.2)' },
  Liver: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)' },
  Heart: { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.2)' },
  Lung: { color: '#34d399', bg: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.2)' },
  Pancreas: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.2)' },
};

export default function VerifiedDonorsTable({ donors }: VerifiedDonorsTableProps) {
  const [search, setSearch] = useState('');
  const [sortCol, setSortCol] = useState<'name' | 'age' | 'verifiedAt'>('verifiedAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const { role } = useAuth();
  const isAdmin = role === 'hospital_admin';

  const filtered = donors
    .filter(
      (d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.bloodGroup.toLowerCase().includes(search.toLowerCase()) ||
        d.organ.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      if (sortCol === 'age') return (a.age - b.age) * dir;
      if (sortCol === 'name') return a.name.localeCompare(b.name) * dir;
      return (a.verifiedAt || '').localeCompare(b.verifiedAt || '') * dir;
    });

  const toggleSort = (col: 'name' | 'age' | 'verifiedAt') => {
    if (sortCol === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else {
      setSortCol(col);
      setSortDir('asc');
    }
  };

  const SortIcon = ({ col }: { col: string }) =>
    sortCol === col ? (
      sortDir === 'asc' ? (
        <ChevronUp size={13} style={{ color: '#34d399' }} />
      ) : (
        <ChevronDown size={13} style={{ color: '#34d399' }} />
      )
    ) : (
      <ChevronDown size={13} style={{ color: 'var(--dash-muted)' }} />
    );

  return (
    <div
      className="rounded-xl overflow-hidden dash-card"
      style={{
        border: '1px solid rgba(52,211,153,0.15)',
      }}
    >
      <div
        className="flex items-center justify-between px-5 py-4 gap-4"
        style={{
          borderBottom: '1px solid rgba(52,211,153,0.08)',
          background: 'rgba(52,211,153,0.02)',
        }}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} style={{ color: '#34d399' }} />
          <div>
            <h2 className="text-sm font-semibold" style={{ color: '#09090b' }}>
              Verified Donors
            </h2>
            <p className="text-xs" style={{ color: 'var(--dash-muted)' }}>
              {donors.length} total verified
            </p>
          </div>
        </div>
        <div className="relative w-52">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--dash-muted)' }}
          />
          <input
            type="text"
            placeholder="Search donors…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-8 py-2 text-xs"
            style={{ fontSize: '0.75rem' }}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr
              style={{
                background: 'rgba(0,0,0,0.02)',
                borderBottom: '1px solid rgba(52,211,153,0.06)',
              }}
            >
              {[
                { key: 'th-vd-name', label: 'Donor Name', sortKey: 'name' as const },
                { key: 'th-vd-age', label: 'Age', sortKey: 'age' as const },
                { key: 'th-vd-bg', label: 'Blood Group', sortKey: null },
                { key: 'th-vd-organ', label: 'Organ', sortKey: null },
                { key: 'th-vd-hospital', label: 'Hospital', sortKey: null },
                { key: 'th-vd-verified', label: 'Verified On', sortKey: 'verifiedAt' as const },
                { key: 'th-vd-hash', label: 'Blockchain Tx', sortKey: null },
                { key: 'th-vd-match', label: 'Match Status', sortKey: null },
                { key: 'th-vd-actions', label: 'Actions', sortKey: null },
              ].map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide whitespace-nowrap"
                  style={{ color: '#71717a' }}
                >
                  {col.sortKey ? (
                    <button
                      className="flex items-center gap-1 transition-colors hover:opacity-80"
                      onClick={() => toggleSort(col.sortKey!)}
                    >
                      {col.label} <SortIcon col={col.sortKey} />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-10 text-center text-sm"
                  style={{ color: 'var(--dash-muted)' }}
                >
                  No verified donors match your search
                </td>
              </tr>
            ) : (
              filtered.map((d, i) => {
                const org = organStyle[d.organ] || {
                  color: '#71717a',
                  bg: 'rgba(0,0,0,0.05)',
                  border: 'rgba(0,0,0,0.1)',
                };
                return (
                  <tr
                    key={d.id}
                    className="table-row-hover tx-enter"
                    style={{
                      animationDelay: `${i * 40}ms`,
                      borderBottom: '1px solid rgba(52,211,153,0.04)',
                    }}
                  >
                    <td
                      className="px-4 py-3 font-medium whitespace-nowrap"
                      style={{ color: '#09090b' }}
                    >
                      {d.name}
                    </td>
                    <td className="px-4 py-3 tabular-nums" style={{ color: 'var(--dash-muted)' }}>
                      {d.age}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                        style={{
                          background: 'rgba(14,165,233,0.1)',
                          border: '1px solid rgba(34,211,238,0.2)',
                          color: '#0ea5e9',
                        }}
                      >
                        {d.bloodGroup}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                        style={{
                          background: org.bg,
                          border: `1px solid ${org.border}`,
                          color: org.color,
                        }}
                      >
                        {d.organ}
                      </span>
                    </td>
                    <td
                      className="px-4 py-3 text-xs whitespace-nowrap"
                      style={{ color: 'var(--dash-muted)' }}
                    >
                      {d.hospital}
                    </td>
                    <td
                      className="px-4 py-3 text-xs tabular-nums whitespace-nowrap"
                      style={{ color: '#a1a1aa' }}
                    >
                      {d.verifiedAt}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded max-w-[140px] inline-block truncate align-bottom"
                        title={d.txHash}
                        style={{
                          background: 'rgba(14,165,233,0.08)',
                          border: '1px solid rgba(34,211,238,0.2)',
                          color: '#0ea5e9',
                        }}
                      >
                        {d.txHash}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        variant={d.matchStatus === 'matched' ? 'matched' : 'verified'}
                        label={d.matchStatus === 'matched' ? 'Matched' : 'Available'}
                      />
                    </td>
                    <td className="px-4 py-3">
                      {d.matchStatus === 'matched' ? (
                        <button
                          disabled
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium opacity-65 cursor-not-allowed"
                          style={{
                            background: 'rgba(52,211,153,0.06)',
                            border: '1px solid rgba(52,211,153,0.2)',
                            color: '#34d399',
                          }}
                        >
                          <CheckCircle2 size={11} /> Matched
                        </button>
                      ) : isAdmin ? (
                        <Link
                          href={`/ai-matching-dashboard?donor_id=${d.id}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition-all duration-150 hover:bg-purple-500/10 cursor-pointer"
                          style={{
                            background: 'rgba(168, 85, 247, 0.08)',
                            border: '1px solid rgba(168, 85, 247, 0.2)',
                            color: '#a855f7',
                          }}
                        >
                          <Brain size={11} /> Run AI Match
                        </Link>
                      ) : (
                        <button
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150"
                          style={{
                            background: 'rgba(139,92,246,0.08)',
                            border: '1px solid rgba(139,92,246,0.2)',
                            color: '#8b5cf6',
                          }}
                        >
                          <FilePen size={11} /> Add Note
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
