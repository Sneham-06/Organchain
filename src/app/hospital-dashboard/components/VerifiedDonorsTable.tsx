'use client';
import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';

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

const verifiedDonors: VerifiedDonor[] = [
  {
    id: 'vd-001',
    name: 'Aditya Kumar',
    age: 32,
    bloodGroup: 'O+',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-08',
    txHash: '0x4f3a...b92c',
    matchStatus: 'matched',
  },
  {
    id: 'vd-002',
    name: 'Neha Singh',
    age: 26,
    bloodGroup: 'A+',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-07',
    txHash: '0x7e1d...a41f',
    matchStatus: 'available',
  },
  {
    id: 'vd-003',
    name: 'Rajan Pillai',
    age: 39,
    bloodGroup: 'B+',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-06',
    txHash: '0x2c9b...f83e',
    matchStatus: 'available',
  },
  {
    id: 'vd-004',
    name: 'Divya Menon',
    age: 29,
    bloodGroup: 'AB+',
    organ: 'Lung',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-05',
    txHash: '0x8a4c...d72b',
    matchStatus: 'available',
  },
  {
    id: 'vd-005',
    name: 'Mohan Rao',
    age: 47,
    bloodGroup: 'O-',
    organ: 'Liver',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-04',
    txHash: '0x1e6f...c59a',
    matchStatus: 'matched',
  },
  {
    id: 'vd-006',
    name: 'Pooja Agarwal',
    age: 33,
    bloodGroup: 'A-',
    organ: 'Pancreas',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-03',
    txHash: '0x9d2e...b18c',
    matchStatus: 'available',
  },
  {
    id: 'vd-007',
    name: 'Sanjay Gupta',
    age: 41,
    bloodGroup: 'B-',
    organ: 'Kidney',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-02',
    txHash: '0x3f7a...e94d',
    matchStatus: 'available',
  },
  {
    id: 'vd-008',
    name: 'Ananya Bose',
    age: 25,
    bloodGroup: 'O+',
    organ: 'Heart',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-01',
    txHash: '0x6b1c...a27e',
    matchStatus: 'matched',
  },
];

const organColors: Record<string, string> = {
  Kidney: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-primary/10 text-primary',
  Liver: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-warning-bg text-warning',
  Heart: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-danger-bg text-danger',
  Lung: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-info-bg text-secondary',
  Pancreas: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-accent/10 text-accent',
};

export default function VerifiedDonorsTable() {
  const [search, setSearch] = useState('');
  const [sortCol, setSortCol] = useState<'name' | 'age' | 'verifiedAt'>('verifiedAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = verifiedDonors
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
      return a.verifiedAt.localeCompare(b.verifiedAt) * dir;
    });

  const toggleSort = (col: 'name' | 'age' | 'verifiedAt') => {
    if (sortCol === col) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  };

  const SortIcon = ({ col }: { col: string }) =>
    sortCol === col ? (
      sortDir === 'asc' ? (
        <ChevronUp size={13} className="text-primary" />
      ) : (
        <ChevronDown size={13} className="text-primary" />
      )
    ) : (
      <ChevronDown size={13} className="text-muted-foreground/40" />
    );

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Verified Donors
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {verifiedDonors.length} total verified donors
          </p>
        </div>
        <div className="relative w-56">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search donors…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-8 py-2 text-xs"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              {[
                { key: 'th-vd-name', label: 'Donor Name', sortKey: 'name' as const },
                { key: 'th-vd-age', label: 'Age', sortKey: 'age' as const },
                { key: 'th-vd-bg', label: 'Blood Group', sortKey: null },
                { key: 'th-vd-organ', label: 'Organ', sortKey: null },
                { key: 'th-vd-hospital', label: 'Hospital', sortKey: null },
                { key: 'th-vd-verified', label: 'Verified On', sortKey: 'verifiedAt' as const },
                { key: 'th-vd-hash', label: 'Blockchain Tx', sortKey: null },
                { key: 'th-vd-match', label: 'Match Status', sortKey: null },
              ].map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                >
                  {col.sortKey ? (
                    <button
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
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
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-10 text-center text-muted-foreground text-sm"
                >
                  No verified donors match your search
                </td>
              </tr>
            ) : (
              filtered.map((d) => (
                <tr key={d.id} className="table-row-hover">
                  <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                    {d.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {d.age}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-navy text-white">
                      {d.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        organColors[d.organ] ||
                        'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-muted text-muted-foreground'
                      }
                    >
                      {d.organ}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {d.hospital}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                    {d.verifiedAt}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {d.txHash}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      variant={d.matchStatus === 'matched' ? 'matched' : 'verified'}
                      label={d.matchStatus === 'matched' ? 'Matched' : 'Available'}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}