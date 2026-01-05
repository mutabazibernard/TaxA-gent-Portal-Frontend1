import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { AdminDashboardHome } from './admin/AdminDashboardHome';
import { AgentManagement } from './admin/AgentManagement';
import { LicenseApplication } from './admin/LicenseApplication';
import { AuditCompliance } from './admin/AuditCompliance';
import { ReportsAnalytics } from './admin/ReportsAnalytics';
import type { User } from '../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export type AdminView = 'home' | 'agents' | 'licenses' | 'audits' | 'reports';

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<AdminView>('home');

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentView={currentView}
      onNavigate={setCurrentView}
      userRole="admin"
    >
      {currentView === 'home' && <AdminDashboardHome onNavigate={setCurrentView} />}
      {currentView === 'agents' && <AgentManagement />}
      {currentView === 'licenses' && <LicenseApplication />}
      {currentView === 'audits' && <AuditCompliance />}
      {currentView === 'reports' && <ReportsAnalytics userRole="admin" />}
    </DashboardLayout>
  );
}
