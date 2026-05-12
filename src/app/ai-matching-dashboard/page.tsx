import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import AIMatchingContent from './components/AIMatchingContent';

export default function AIMatchingDashboardPage() {
  return (
    <DashboardLayout>
      <AIMatchingContent />
    </DashboardLayout>
  );
}