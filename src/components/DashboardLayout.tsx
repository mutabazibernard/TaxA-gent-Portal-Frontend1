import { Bell, LogOut, Search, Users, FileText, Activity, BarChart3, Home, UserCheck, Calendar, HelpCircle, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import rraLogo from 'figma:asset/e686ed0804a4cc454121e4635af36398ddb2058a.png';
import type { User, UserRole } from '../App';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  currentView: string;
  onNavigate: (view: any) => void;
  children: React.ReactNode;
  userRole: UserRole;
}

export function DashboardLayout({ user, onLogout, currentView, onNavigate, children, userRole }: DashboardLayoutProps) {
  const getNavItems = () => {
    if (userRole === 'admin') {
      return [
        { id: 'home', label: 'Dashboard', icon: Home },
        { id: 'agents', label: 'Agent Management', icon: Users },
        { id: 'licenses', label: 'License Applications', icon: FileText },
        { id: 'audits', label: 'Audit & Compliance', icon: Activity },
        { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
      ];
    } else if (userRole === 'agent') {
      return [
        { id: 'home', label: 'Dashboard', icon: Home },
        { id: 'clients', label: 'My Clients', icon: Users },
        { id: 'tasks', label: 'My Tasks', icon: Calendar },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
      ];
    } else {
      return [
        { id: 'home', label: 'Dashboard', icon: Home },
        { id: 'agents', label: 'My Tax Agents', icon: UserCheck },
        { id: 'records', label: 'Tax Records', icon: FileText },
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Top Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <img src={rraLogo} alt="RRA Logo" className="h-12" />
            <div>
              <div className="text-[#2D2D2D]">RRA Tax Agent Portal</div>
              <div className="text-xs text-gray-500">
                {userRole === 'admin' ? 'Administrator Panel' : userRole === 'agent' ? 'Licensed Agent' : 'Taxpayer Portal'}
              </div>
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 hidden md:block">
              Logged in as <span className="text-[#2D2D2D]">{user.name}</span>
            </div>

            <Search className="w-5 h-5 text-gray-400 cursor-pointer" />

            <div className="relative cursor-pointer">
              <Bell className="w-5 h-5 text-gray-400" />
            </div>

            {/* User Dropdown Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <div className="w-9 h-9 rounded-full bg-[#FFB84D] flex items-center justify-center">
                    <span className="text-white text-sm">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>
                    <p className="text-sm">{user.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {userRole === 'admin' ? 'Administrator' : userRole === 'agent' ? 'Tax Agent' : 'Taxpayer'}
                    </p>
                    {user.licenseId && (
                      <p className="text-xs text-gray-500">{user.licenseId}</p>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-[#D32F2F] focus:text-[#D32F2F]">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-48 bg-white min-h-[calc(100vh-73px)]">
          {/* Navigation Items */}
          <nav className="p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm mb-1 ${isActive
                      ? 'bg-[#2D9F6C] text-white'
                      : 'text-[#2D2D2D] hover:bg-gray-50'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Help Section */}
          <div className="absolute bottom-4 left-3 right-3">
            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <HelpCircle className="w-4 h-4" />
              <span>Need Help?</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
