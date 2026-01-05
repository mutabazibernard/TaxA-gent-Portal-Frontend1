import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Calendar, Eye, Edit, Clock, AlertCircle, Users, TrendingUp } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import type { User } from '../../App';

interface AgentDashboardHomeProps {
  onClientSelect: (clientId: string) => void;
  user: User;
}

const mockClients = [
  {
    id: 'CLI001',
    name: 'ABC Corporation',
    tin: '100234567',
    accessLevel: 'View Only',
    lastAccess: '2024-11-06',
    status: 'Active',
    avatar: 'AC',
  },
  {
    id: 'CLI002',
    name: 'XYZ Limited',
    tin: '100345678',
    accessLevel: 'Edit Imports',
    lastAccess: '2024-11-05',
    status: 'Active',
    avatar: 'XL',
  },
  {
    id: 'CLI003',
    name: 'DEF Industries',
    tin: '100456789',
    accessLevel: 'View Only',
    lastAccess: '2024-11-07',
    status: 'Active',
    avatar: 'DI',
  },
  {
    id: 'CLI004',
    name: 'GHI Enterprises',
    tin: '100567890',
    accessLevel: 'Full Access',
    lastAccess: '2024-11-04',
    status: 'Pending',
    avatar: 'GE',
  },
];

const upcomingDeadlines = [
  { client: 'ABC Corporation', task: 'VAT Return Submission', date: '2024-11-15', daysLeft: 8 },
  { client: 'XYZ Limited', task: 'Income Tax Declaration', date: '2024-11-20', daysLeft: 13 },
  { client: 'DEF Industries', task: 'Quarterly Report', date: '2024-11-12', daysLeft: 5 },
];

const recentActivity = [
  { timestamp: '2 hours ago', action: 'Granted edit access', client: 'ABC Corporation' },
  { timestamp: 'Yesterday', action: 'Viewed tax records', client: 'XYZ Limited' },
  { timestamp: '2 days ago', action: 'Updated import declaration', client: 'DEF Industries' },
];

export function AgentDashboardHome({ onClientSelect, user }: AgentDashboardHomeProps) {
  const getAccessBadgeColor = (level: string) => {
    switch (level) {
      case 'View Only':
        return 'bg-gray-500';
      case 'Edit Imports':
        return 'bg-[#005EAA]';
      case 'Full Access':
        return 'bg-[#007A4D]';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[#007A4D] mb-2">Welcome, {user.name}</h1>
        <p className="text-gray-600">Manage your clients and track important deadlines</p>
      </div>

      {/* License Expiry Alert */}
      {user.licenseExpiry && (
        <Alert className="border-yellow-600 bg-yellow-50">
          <AlertCircle className="w-4 h-4 text-yellow-600" />
          <AlertDescription>
            Your tax agent license expires on <strong>{user.licenseExpiry}</strong>. 
            <Button variant="link" className="p-0 ml-1 h-auto text-yellow-700 underline">
              Renew now
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#007A4D]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-2xl text-[#007A4D]">{mockClients.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-[#005EAA]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Upcoming Deadlines</p>
                <p className="text-2xl text-[#005EAA]">{upcomingDeadlines.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#007A4D]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Compliance Rate</p>
                <p className="text-2xl text-[#007A4D]">98%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Clients</CardTitle>
              <CardDescription>Clients who have granted you access to their tax records</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockClients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:border-[#007A4D] transition-colors cursor-pointer"
                  onClick={() => onClientSelect(client.id)}
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-[#007A4D] text-white">
                        {client.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p>{client.name}</p>
                      <p className="text-sm text-gray-600">TIN: {client.tin}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getAccessBadgeColor(client.accessLevel)}>
                      {client.accessLevel}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent actions and client interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <div className="w-2 h-2 bg-[#007A4D] rounded-full mt-2" />
                    <div>
                      <p className="text-sm">{activity.action} for <span className="text-[#007A4D]">{activity.client}</span></p>
                      <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: Upcoming Deadlines */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>Important dates from eTax integration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDeadlines.map((deadline, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${
                    deadline.daysLeft <= 7 ? 'bg-red-50 border border-red-200' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {deadline.daysLeft <= 7 ? (
                      <AlertCircle className="w-4 h-4 text-[#D32F2F] mt-0.5" />
                    ) : (
                      <Clock className="w-4 h-4 text-[#005EAA] mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm">{deadline.task}</p>
                      <p className="text-xs text-gray-600 mt-1">{deadline.client}</p>
                    </div>
                  </div>
                  <div className="text-xs">
                    <span className={deadline.daysLeft <= 7 ? 'text-[#D32F2F]' : 'text-gray-600'}>
                      Due: {deadline.date} ({deadline.daysLeft} days)
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#007A4D] to-[#005EAA] text-white">
            <CardContent className="pt-6">
              <h3 className="mb-2">Need Help?</h3>
              <p className="text-sm mb-4 text-white/90">
                Access training materials and documentation for tax agents
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                View Resources
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
