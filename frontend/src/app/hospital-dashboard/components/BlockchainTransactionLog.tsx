'use client';
import React, { useState } from 'react';
import { Copy, CheckCircle2, Link2 } from 'lucide-react';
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

interface BlockchainTransactionLogProps {
  transactions: TxEntry[];
  blockHeight: number;
}

const typeConfig: Record<string, { color: string; bg: string; border: string }> = {
  'Match Confirmed': {
    color: '#34d399',
    bg: 'rgba(52,211,153,0.1)',
    border: 'rgba(52,211,153,0.2)',
  },
  Allocation: { color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', border: 'rgba(14,165,233,0.2)' },
  'Donor Approval': {
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.1)',
    border: 'rgba(139,92,246,0.2)',
  },
  'Recipient Approval': {
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.1)',
    border: 'rgba(251,191,36,0.2)',
  },
};

export default function BlockchainTransactionLog({
  transactions,
  blockHeight,
}: BlockchainTransactionLogProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyHash = (id: string, hash: string) => {
    navigator.clipboard.writeText(hash).catch(() => {});
    setCopiedId(id);
    toast.success('Transaction hash copied');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden dash-card flex flex-col h-full">
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between flex-shrink-0"
        style={{ borderBottom: '1px solid var(--dash-border)', background: 'rgba(0,0,0,0.02)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-md flex items-center justify-center"
            style={{ background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(34,211,238,0.2)' }}
          >
            <Link2 size={16} style={{ color: '#0ea5e9' }} />
          </div>
          <div>
            <h2 className="text-base font-semibold" style={{ color: '#09090b' }}>
              Blockchain Ledger
            </h2>
            <p className="text-xs" style={{ color: 'var(--dash-muted)' }}>
              Real-time cryptographic audit trail
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div
            className="flex items-center gap-2 px-2.5 py-1 rounded-full mb-1"
            style={{
              background: 'rgba(52,211,153,0.05)',
              border: '1px solid rgba(52,211,153,0.15)',
            }}
          >
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#34d399' }} />
            <span className="text-xs font-medium" style={{ color: '#34d399' }}>
              Network Syncing
            </span>
          </div>
          <span className="text-[10px] font-mono" style={{ color: 'var(--dash-muted)' }}>
            Last Block: {blockHeight.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Block height ticker */}
      <div
        className="px-4 py-2 flex items-center gap-2"
        style={{ borderBottom: '1px solid var(--dash-border)', background: 'rgba(0,0,0,0.02)' }}
      >
        <span className="text-xs" style={{ color: 'var(--dash-muted)' }}>
          Current Block:
        </span>
        <span className="font-mono text-xs font-semibold" style={{ color: '#0ea5e9' }}>
          #{blockHeight.toLocaleString()}
        </span>
        <div
          className="flex-1 mx-2 h-px"
          style={{ background: 'linear-gradient(90deg, rgba(34,211,238,0.3), transparent)' }}
        />
        <span className="text-xs" style={{ color: 'var(--dash-muted)' }}>
          Network: Mainnet
        </span>
      </div>

      {/* Transaction list */}
      <div
        className="divide-y overflow-y-auto max-h-[350px]"
        style={{ borderColor: 'var(--dash-border)' }}
      >
        {transactions.length === 0 ? (
          <div className="px-4 py-8 text-center text-xs text-muted-foreground">
            No transactions verified yet.
          </div>
        ) : (
          transactions.map((tx, i) => {
            const cfg = typeConfig[tx.type] || {
              color: '#71717a',
              bg: 'rgba(0,0,0,0.05)',
              border: 'rgba(0,0,0,0.1)',
            };
            return (
              <div
                key={tx.id}
                className="px-4 py-3 group transition-colors duration-150 tx-enter"
                style={{ animationDelay: `${i * 60}ms`, background: 'transparent' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.02)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span
                    className="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                    style={{
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.color,
                    }}
                  >
                    {tx.type}
                  </span>
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{ color: 'var(--dash-muted)' }}
                  >
                    {tx.timestamp}
                  </span>
                </div>
                <p className="text-xs font-medium mb-1.5 truncate" style={{ color: '#09090b' }}>
                  {tx.entity}
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono text-[11px] select-all overflow-hidden text-ellipsis"
                    style={{ color: 'var(--dash-muted)', maxWidth: '140px' }}
                  >
                    {tx.hash}
                  </span>
                  <button
                    onClick={() => copyHash(tx.id, tx.hash)}
                    className="p-0.5 rounded transition-colors duration-150 hover:bg-black/10"
                    title="Copy hash"
                  >
                    {copiedId === tx.id ? (
                      <CheckCircle2 size={11} style={{ color: '#34d399' }} />
                    ) : (
                      <Copy size={11} style={{ color: 'var(--dash-muted)' }} />
                    )}
                  </button>
                  <span className="font-mono text-xs" style={{ color: 'rgba(14,165,233,0.6)' }}>
                    #{tx.blockNumber.toLocaleString()}
                  </span>
                  {/* Confirm dot */}
                  <span
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: '#34d399', boxShadow: '0 0 4px #34d399' }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div
        className="px-4 py-2.5 flex items-center justify-between mt-auto"
        style={{ borderTop: '1px solid var(--dash-border)', background: 'rgba(0,0,0,0.02)' }}
      >
        <span className="text-xs" style={{ color: 'var(--dash-muted)' }}>
          All transactions cryptographically verified
        </span>
        <span className="text-xs font-mono" style={{ color: 'rgba(14,165,233,0.5)' }}>
          SHA-256
        </span>
      </div>
    </div>
  );
}
