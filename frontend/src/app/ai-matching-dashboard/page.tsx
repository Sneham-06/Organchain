import React, { Suspense } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import AIMatchingContent from './components/AIMatchingContent';
import { RefreshCw } from 'lucide-react';
import { DashboardProvider } from '@/context/DashboardContext';

export default function AIMatchingDashboardPage() {
  return (
    <DashboardProvider>
      <DashboardLayout>
        <Suspense
          fallback={
            <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
              <RefreshCw className="animate-spin text-primary" size={32} />
              <p className="text-sm text-muted-foreground animate-pulse">
                Running AI matching diagnostics...
              </p>
            </div>
          }
        >
          <AIMatchingContent />
        </Suspense>
      </DashboardLayout>
    </DashboardProvider>
  );
}
