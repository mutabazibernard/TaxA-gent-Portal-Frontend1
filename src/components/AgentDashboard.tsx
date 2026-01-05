import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { AgentDashboardHome } from './agent/AgentDashboardHome';
import { ClientProfile } from './agent/ClientProfile';
import { ReportsAnalytics } from './admin/ReportsAnalytics';
import type { User } from '../App';

interface AgentDashboardProps {
  user: User;
  onLogout: () => void;
}

export type AgentView = 'home' | 'clients' | 'tasks' | 'reports';

export function AgentDashboard({ user, onLogout }: AgentDashboardProps) {
  const [currentView, setCurrentView] = useState<AgentView>('home');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  const handleClientSelect = (clientId: string) => {
    setSelectedClient(clientId);
    setCurrentView('clients');
  };

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentView={currentView}
      onNavigate={setCurrentView}
      userRole="agent"
    >
      {currentView === 'home' && <AgentDashboardHome onClientSelect={handleClientSelect} user={user} />}
      {currentView === 'clients' && <ClientProfile clientId={selectedClient} />}
      {currentView === 'reports' && <ReportsAnalytics userRole="agent" />}
    </DashboardLayout>
  );
}
