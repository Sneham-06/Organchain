'use client';
import React, { useState } from 'react';
import { Search, FilePen, Settings2 } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import { useAuth } from '@/context/AuthContext';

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

interface VerifiedRecipientsTableProps {
  recipients: VerifiedRecipient[];
}

const organColors: Record<string, string> = {
  Kidney: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-primary/10 text-primary',
  Liver: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-warning-bg text-warning',
  Heart: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-danger-bg text-danger',
  Lung: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-info-bg text-secondary',
  Pancreas: 'inline-flex px-2 py-0.5 rounded text-xs font-semibold bg-accent/10 text-accent',
};

export default function VerifiedRecipientsTable({ recipients }: VerifiedRecipientsTableProps) {
  const [search, setSearch] = useState('');
  const { role } = useAuth();
  const isAdmin = role === 'hospital_admin';

  const filtered = recipients.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.bloodGroup.toLowerCase().includes(search.toLowerCase()) ||
      r.requiredOrgan.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Verified Recipients</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {recipients.length} total verified recipients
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
                'Actions',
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
                <td colSpan={10} className="px-4 py-10 text-center text-muted-foreground text-sm">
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
                    <span
                      className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded max-w-[140px] inline-block truncate align-bottom"
                      title={r.txHash}
                    >
                      {r.txHash}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      variant={r.matchStatus === 'matched' ? 'matched' : 'pending'}
                      label={r.matchStatus === 'matched' ? 'Matched' : 'Waiting'}
                    />
                  </td>
                  <td className="px-4 py-3">
                    {isAdmin ? (
                      <button
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-150"
                        style={{
                          background: 'rgba(14,165,233,0.08)',
                          border: '1px solid rgba(14,165,233,0.2)',
                          color: '#0ea5e9',
                        }}
                      >
                        <Settings2 size={11} /> Manage
                      </button>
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
