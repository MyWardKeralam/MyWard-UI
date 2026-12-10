import React from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { AuthorityDashboard } from '../authority/AuthorityDashboard';
import { ResidentDashboard } from '../resident/ResidentDashboard';

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const isAuthority = user?.role === 'authority';

  if (isAuthority) {
    return <AuthorityDashboard />;
  }

  return <ResidentDashboard />;
}
