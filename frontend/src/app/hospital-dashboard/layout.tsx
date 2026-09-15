import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { DashboardProvider } from '@/context/DashboardContext';

export default function HospitalLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardLayout>
        {children}
      </DashboardLayout>
    </DashboardProvider>
  );
}
