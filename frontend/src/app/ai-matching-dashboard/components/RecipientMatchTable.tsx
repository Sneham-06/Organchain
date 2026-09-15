'use client';
import React from 'react';
import { Brain, Star } from 'lucide-react';
import StatusBadge from '@/components/ui/StatusBadge';
import { Recipient } from './AIMatchingContent';

interface RecipientMatchTableProps {
  recipients: Recipient[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className={['h-full rounded-full score-bar', color].join(' ')}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-bold tabular-nums text-foreground w-8 text-right">
        {value}
      </span>
    </div>
  );
}

const sortedByScore = (rs: Recipient[]) =>
  [...rs].sort((a, b) => b.finalScore - a.finalScore);

export default function RecipientMatchTable({
  recipients,
  selectedId,
  onSelect,
}: RecipientMatchTableProps) {
  const sorted = sortedByScore(recipients);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Recipient Match Rankings
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {recipients.length} compatible recipients — ranked by AI priority score
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-light dark:bg-brand-primary/10">
          <Brain size={13} className="text-primary" />
          <span className="text-xs font-semibold text-primary">AI Scored</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              {[
                'Rank',
                'Recipient',
                'Blood Group',
                'Urgency',
                'Waiting Time',
                'Compatibility Score',
                'Urgency Score',
                'Waiting Score',
                'Final Priority',
                'AI Confidence',
              ].map((col) => (
                <th
                  key={`th-match-${col}`}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.map((r, index) => {
              const isSelected = r.id === selectedId;
              const isTop = index === 0;
              return (
                <tr
                  key={r.id}
                  onClick={() => onSelect(r.id)}
                  className={[
                    'cursor-pointer transition-colors duration-100',
                    isSelected
                      ? 'bg-brand-light/50 dark:bg-brand-primary/5 border-l-2 border-l-primary' :'table-row-hover',
                  ].join(' ')}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {isTop ? (
                        <Star size={14} className="text-warning fill-warning" />
                      ) : (
                        <span className="text-xs font-bold text-muted-foreground w-4 text-center">
                          {index + 1}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-semibold text-foreground whitespace-nowrap">
                        {r.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {r.age} yrs · {r.medicalCondition.substring(0, 28)}
                        {r.medicalCondition.length > 28 ? '…' : ''}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-navy text-white">
                      {r.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={r.urgency} />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs tabular-nums whitespace-nowrap">
                    {r.waitingTime}
                  </td>
                  <td className="px-4 py-3 min-w-[140px]">
                    <ScoreBar value={r.compatibilityScore} color="bg-primary" />
                  </td>
                  <td className="px-4 py-3 min-w-[140px]">
                    <ScoreBar
                      value={r.urgencyScore}
                      color={
                        r.urgencyScore >= 90
                          ? 'bg-danger'
                          : r.urgencyScore >= 70
                          ? 'bg-warning' :'bg-muted-foreground'
                      }
                    />
                  </td>
                  <td className="px-4 py-3 min-w-[140px]">
                    <ScoreBar value={r.waitingScore} color="bg-secondary" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={[
                          'text-lg font-bold tabular-nums',
                          r.finalScore >= 90
                            ? 'text-success'
                            : r.finalScore >= 75
                            ? 'text-warning' :'text-muted-foreground',
                        ].join(' ')}
                      >
                        {r.finalScore.toFixed(1)}
                      </span>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden min-w-[48px]">
                        <div
                          className="h-full rounded-full bg-accent score-bar"
                          style={{ width: `${r.aiConfidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold tabular-nums text-accent">
                        {r.aiConfidence}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 bg-muted/20 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Click a row to select a recipient and view their score breakdown below.
          The AI recommendation is highlighted with ★.
        </p>
      </div>
    </div>
  );
}