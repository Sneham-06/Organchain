'use client';
import React, { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface TxEntry {
  id: string;
  hash: string;
  type: 'Donor Approval' | 'Recipient Approval' | 'Match Confirmed' | 'Allocation';
  entity: string;
  timestamp: string;
  status: 'confirmed' | 'pending';
  blockNumber: number;
}

const transactions: TxEntry[] = [
  {
    id: 'tx-001',
    hash: '0x4f3a9b...b92c',
    type: 'Match Confirmed',
    entity: 'Aditya K. → Karthik S.',
    timestamp: '2026-05-12 18:42:11',
    status: 'confirmed',
    blockNumber: 4821093,
  },
  {
    id: 'tx-002',
    hash: '0xe9c6a4...a45f',
    type: 'Allocation',
    entity: 'Kidney · O- · Apollo',
    timestamp: '2026-05-12 17:15:03',
    status: 'confirmed',
    blockNumber: 4821081,
  },
  {
    id: 'tx-003',
    hash: '0xa3f2c6...c61d',
    type: 'Recipient Approval',
    entity: 'Karthik Sundaram',
    timestamp: '2026-05-12 14:30:22',
    status: 'confirmed',
    blockNumber: 4821044,
  },
  {
    id: 'tx-004',
    hash: '0x7e1da4...a41f',
    type: 'Donor Approval',
    entity: 'Neha Singh',
    timestamp: '2026-05-11 20:05:47',
    status: 'confirmed',
    blockNumber: 4820997,
  },
  {
    id: 'tx-005',
    hash: '0xb5e4d8...d83a',
    type: 'Recipient Approval',
    entity: 'Nalini Krishnamurthy',
    timestamp: '2026-05-11 11:22:38',
    status: 'confirmed',
    blockNumber: 4820942,
  },
  {
    id: 'tx-006',
    hash: '0xf2a7b6...b63e',
    type: 'Donor Approval',
    entity: 'Pooja Agarwal',
    timestamp: '2026-05-10 09:14:55',
    status: 'confirmed',
    blockNumber: 4820891,
  },
];

const typeColors: Record<string, string> = {
  'Match Confirmed': 'bg-success-bg text-success',
  Allocation: 'bg-primary/10 text-primary',
  'Donor Approval': 'bg-info-bg text-secondary',
  'Recipient Approval': 'bg-accent/10 text-accent',
};

export default function BlockchainTransactionLog() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyHash = (id: string, hash: string) => {
    // Backend: read from blockchain explorer API
    navigator.clipboard.writeText(hash).catch(() => {});
    setCopiedId(id);
    toast.success('Transaction hash copied');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Blockchain Transaction Log
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Last 6 on-chain events
          </p>
        </div>
        <span className="badge-verified">
          <span>All Verified</span>
        </span>
      </div>

      <div className="divide-y divide-border">
        {transactions.map((tx) => (
          <div key={tx.id} className="px-4 py-3 hover:bg-muted/30 transition-colors">
            <div className="flex items-start justify-between gap-2 mb-1">
              <span
                className={[
                  'inline-flex px-2 py-0.5 rounded text-xs font-semibold',
                  typeColors[tx.type] || 'bg-muted text-muted-foreground',
                ].join(' ')}
              >
                {tx.type}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                {tx.timestamp.split(' ')[1]}
              </span>
            </div>
            <p className="text-xs font-medium text-foreground truncate mb-1">
              {tx.entity}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {tx.hash}
              </span>
              <button
                onClick={() => copyHash(tx.id, tx.hash)}
                className="p-0.5 rounded hover:bg-muted transition-colors"
                title="Copy transaction hash"
              >
                {copiedId === tx.id ? (
                  <CheckCircle2 size={12} className="text-success" />
                ) : (
                  <Copy size={12} className="text-muted-foreground" />
                )}
              </button>
              <span className="text-xs text-muted-foreground">
                #{tx.blockNumber.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}