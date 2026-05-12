import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import HospitalDashboardContent from './components/HospitalDashboardContent';

export default function HospitalDashboardPage() {
  return (
    <DashboardLayout>
      <HospitalDashboardContent />
    </DashboardLayout>
  );
}