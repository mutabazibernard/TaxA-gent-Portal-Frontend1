import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { AgentDashboard } from './components/AgentDashboard';
import { TaxpayerDashboard } from './components/TaxpayerDashboard';
import { authAPI } from './services/api';

export type UserRole = 'admin' | 'agent' | 'taxpayer' | null;

export interface User {
  role: UserRole;
  name: string;
  id: string;
  licenseId?: string;
  licenseExpiry?: string;
  email?: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = async (role: UserRole, credentials: { email: string; password: string }) => {
    try {
      setLoading(true);
      const response = await authAPI.login({
        email: credentials.email,
        password: credentials.password,
        role: role || 'admin',
        mfaEnabled: false,
      });

      // Store token and user data
      localStorage.setItem('token', response.token);

      const userData: User = {
        role: response.user.role.toLowerCase() as UserRole,
        name: response.user.fullName,
        id: response.user.id.toString(),
        licenseId: response.user.licenseId,
        licenseExpiry: response.user.licenseExpiry,
        email: response.user.email,
      };

      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D9F6C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <>
      {user.role === 'admin' && <AdminDashboard user={user} onLogout={handleLogout} />}
      {user.role === 'agent' && <AgentDashboard user={user} onLogout={handleLogout} />}
      {user.role === 'taxpayer' && <TaxpayerDashboard user={user} onLogout={handleLogout} />}
    </>
  );
}

export default App;
