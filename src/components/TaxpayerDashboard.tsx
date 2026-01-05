import { DashboardLayout } from './DashboardLayout';
import { TaxpayerHome } from './taxpayer/TaxpayerHome';
import type { User } from '../App';

interface TaxpayerDashboardProps {
  user: User;
  onLogout: () => void;
}

export function TaxpayerDashboard({ user, onLogout }: TaxpayerDashboardProps) {
  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      currentView="home"
      onNavigate={() => {}}
      userRole="taxpayer"
    >
      <TaxpayerHome user={user} />
    </DashboardLayout>
  );
}
