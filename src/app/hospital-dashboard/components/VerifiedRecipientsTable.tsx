'use client';
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';

interface VerifiedRecipient {
  id: string;
  name: string;
  bloodGroup: string;
  requiredOrgan: string;
  urgency: 'critical' | 'high' | 'medium' | 'low';
  waitingTime: string;
  hospital: string;
  verifiedAt: string;
  txHash: string;
  matchStatus: 'matched' | 'waiting';
}

const verifiedRecipients: VerifiedRecipient[] = [
  {
    id: 'vr-001',
    name: 'Karthik Sundaram',
    bloodGroup: 'O+',
    requiredOrgan: 'Kidney',
    urgency: 'critical',
    waitingTime: '4.1 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-08',
    txHash: '0xa3f2...c61d',
    matchStatus: 'matched',
  },
  {
    id: 'vr-002',
    name: 'Nalini Krishnamurthy',
    bloodGroup: 'A+',
    requiredOrgan: 'Liver',
    urgency: 'high',
    waitingTime: '2.3 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-07',
    txHash: '0xb5e4...d83a',
    matchStatus: 'waiting',
  },
  {
    id: 'vr-003',
    name: 'Gopinath Nair',
    bloodGroup: 'B+',
    requiredOrgan: 'Heart',
    urgency: 'critical',
    waitingTime: '0.8 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-06',
    txHash: '0xc7d9...e52b',
    matchStatus: 'waiting',
  },
  {
    id: 'vr-004',
    name: 'Saranya Murugan',
    bloodGroup: 'AB+',
    requiredOrgan: 'Lung',
    urgency: 'medium',
    waitingTime: '1.5 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-05',
    txHash: '0xd1b3...f74c',
    matchStatus: 'waiting',
  },
  {
    id: 'vr-005',
    name: 'Balasubramanian R.',
    bloodGroup: 'O-',
    requiredOrgan: 'Kidney',
    urgency: 'high',
    waitingTime: '3.7 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-04',
    txHash: '0xe9c6...a45f',
    matchStatus: 'matched',
  },
  {
    id: 'vr-006',
    name: 'Indira Chandran',
    bloodGroup: 'A-',
    requiredOrgan: 'Pancreas',
    urgency: 'medium',
    waitingTime: '2.9 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-03',
    txHash: '0xf2a7...b63e',
    matchStatus: 'waiting',
  },
  {
    id: 'vr-007',
    name: 'Muthukumar Selvam',
    bloodGroup: 'B-',
    requiredOrgan: 'Kidney',
    urgency: 'low',
    waitingTime: '1.2 years',
    hospital: 'Apollo Hospitals, Chennai',
    verifiedAt: '2026-05-02',
    txHash: '0x04b8...c91d',
    matchStatus: 'waiting',
  },
];

const organColors: Record<string, string> = {
  Kidney: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-primary/10 text-primary',
  Liver: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-warning-bg text-warning',
  Heart: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-danger-bg text-danger',
  Lung: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-info-bg text-secondary',
  Pancreas: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-accent/10 text-accent',
};

export default function VerifiedRecipientsTable() {
  const [search, setSearch] = useState('');

  const filtered = verifiedRecipients.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.bloodGroup.toLowerCase().includes(search.toLowerCase()) ||
      r.requiredOrgan.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Verified Recipients
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {verifiedRecipients.length} total verified recipients
          </p>
        </div>
        <div className="relative w-56">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search recipients…"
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
                'Recipient Name',
                'Blood Group',
                'Required Organ',
                'Urgency',
                'Waiting Time',
                'Hospital',
                'Verified On',
                'Blockchain Tx',
                'Match Status',
              ].map((col) => (
                <th
                  key={`th-vr-${col}`}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-10 text-center text-muted-foreground text-sm"
                >
                  No verified recipients match your search
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="table-row-hover">
                  <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                    {r.name}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-navy text-white">
                      {r.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        organColors[r.requiredOrgan] ||
                        'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-muted text-muted-foreground'
                      }
                    >
                      {r.requiredOrgan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={r.urgency} />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums">
                    {r.waitingTime}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {r.hospital}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                    {r.verifiedAt}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {r.txHash}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      variant={r.matchStatus === 'matched' ? 'matched' : 'pending'}
                      label={r.matchStatus === 'matched' ? 'Matched' : 'Waiting'}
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