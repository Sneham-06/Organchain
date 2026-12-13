'use client';
import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import BlockchainTransactionLog from '../components/BlockchainTransactionLog';
import { Link2, RefreshCw } from 'lucide-react';

export default function BlockchainLedgerPage() {
  const { transactions, blockHeight, loading, loadData, searchQuery } = useDashboard();

  const filteredTransactions = transactions.filter(
    (tx) =>
      !searchQuery ||
      tx.entity?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      tx.type?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      tx.hash?.toLowerCase()?.includes(searchQuery.toLowerCase())
  );

  if (loading && transactions.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm text-muted-foreground animate-pulse">
          Synchronizing ledger blocks...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}
          >
            <Link2 size={20} style={{ color: '#34d399' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#09090b' }}>
              Blockchain Transaction Ledger
            </h1>
            <p className="text-xs text-muted-foreground">
              Cryptographically verified audit trail for all organ verification and allocation
              events
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(52,211,153,0.05)',
              border: '1px solid rgba(52,211,153,0.15)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full pulse-dot"
              style={{ background: '#34d399' }}
            />
            <span className="text-xs font-semibold" style={{ color: '#34d399' }}>
              Active Block #{blockHeight.toLocaleString()}
            </span>
          </div>
          <button
            onClick={loadData}
            className="p-2 rounded-xl border border-black/10 hover:bg-black/5 transition-colors"
            title="Refresh ledger state"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Transaction log */}
      <div className="grid grid-cols-1 gap-6">
        <BlockchainTransactionLog transactions={filteredTransactions} blockHeight={blockHeight} />
      </div>
    </div>
  );
}
