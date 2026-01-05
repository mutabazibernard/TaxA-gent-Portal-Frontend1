import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Users, CheckCircle, Clock, AlertTriangle, TrendingUp, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import type { AdminView } from '../AdminDashboard';
import { adminAPI } from '../../services/api';

interface AdminDashboardHomeProps {
  onNavigate: (view: AdminView) => void;
}

interface DashboardStats {
  totalAgents: number;
  activeAgents: number;
  pendingApplications: number;
  complianceIssues: number;
}

interface Agent {
  id: number;
  fullName: string;
  licenseId: string;
  email: string;
  licenseStatus: string;
  region?: string;
  phone?: string;
}

export function AdminDashboardHome({ onNavigate }: AdminDashboardHomeProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch dashboard stats
      const statsData = await adminAPI.getDashboardStats();
      setStats(statsData);

      // Fetch all agents and take the first 4 for recent agents
      const agentsData = await adminAPI.getAllAgents();
      setAgents(agentsData.slice(0, 4));
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D9F6C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">{error}</p>
          <Button onClick={fetchDashboardData} className="mt-4 bg-[#2D9F6C] hover:bg-[#268C5F]">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const totalAgents = stats?.totalAgents || 0;
  const activeAgents = stats?.activeAgents || 0;
  const pendingApplications = stats?.pendingApplications || 0;
  const complianceIssues = stats?.complianceIssues || 0;

  // Calculate percentages for license status distribution
  const activePercentage = totalAgents > 0 ? Math.round((activeAgents / totalAgents) * 100) : 0;
  const pendingPercentage = totalAgents > 0 ? Math.round((pendingApplications / totalAgents) * 100) : 0;
  const revokedCount = totalAgents - activeAgents - pendingApplications;
  const revokedPercentage = totalAgents > 0 ? Math.round((revokedCount / totalAgents) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl text-[#2D2D2D] mb-1">Administrator Dashboard</h1>
        <p className="text-sm text-gray-500">Overview of tax agent licensing and management</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="border-none shadow-sm">
          <CardContent className="pt-6">
            <div className="text-sm text-gray-600 mb-2">Active Agents</div>
            <div className="text-3xl text-[#2D2D2D] mb-1">{activeAgents}</div>
            <p className="text-xs text-[#2D9F6C]">Currently licensed</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="pt-6">
            <div className="text-sm text-gray-600 mb-2">Pending Applications</div>
            <div className="text-3xl text-[#2D2D2D] mb-1">{pendingApplications}</div>
            <p className="text-xs text-gray-500">Awaiting review</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="pt-6">
            <div className="text-sm text-gray-600 mb-2">Total Agents</div>
            <div className="text-3xl text-[#2D2D2D] mb-1">{totalAgents}</div>
            <p className="text-xs text-gray-500">All registered</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardContent className="pt-6">
            <div className="text-sm text-gray-600 mb-2">Compliance Issues</div>
            <div className="text-3xl text-[#2D2D2D] mb-1">{complianceIssues}</div>
            <p className="text-xs text-gray-500">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* License Status Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-[#2D2D2D]">License Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-gray-600">Active</span>
                  <span className="text-[#2D2D2D]">{activeAgents} ({activePercentage}%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2D9F6C]" style={{ width: `${activePercentage}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-gray-600">Pending</span>
                  <span className="text-[#2D2D2D]">{pendingApplications} ({pendingPercentage}%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-400" style={{ width: `${pendingPercentage}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-gray-600">Revoked</span>
                  <span className="text-[#2D2D2D]">{revokedCount} ({revokedPercentage}%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-300" style={{ width: `${revokedPercentage}%` }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-[#2D2D2D]">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              onClick={() => onNavigate('licenses')}
              className="w-full justify-start bg-[#2D9F6C] hover:bg-[#268C5F] h-10"
            >
              Review Pending Applications
            </Button>
            <Button
              onClick={() => onNavigate('agents')}
              variant="outline"
              className="w-full justify-start h-10"
            >
              Manage Agents
            </Button>
            <Button
              onClick={() => onNavigate('reports')}
              variant="outline"
              className="w-full justify-start h-10"
            >
              Generate Reports
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Agents Table */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-[#2D2D2D]">Recently Active Agents</CardTitle>
        </CardHeader>
        <CardContent>
          {agents.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p>No agents registered yet</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200">
                  <TableHead className="text-gray-600">Agent Name</TableHead>
                  <TableHead className="text-gray-600">License ID</TableHead>
                  <TableHead className="text-gray-600">Region</TableHead>
                  <TableHead className="text-gray-600">Status</TableHead>
                  <TableHead className="text-right text-gray-600">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id} className="border-gray-100">
                    <TableCell className="text-[#2D2D2D]">{agent.fullName}</TableCell>
                    <TableCell className="text-gray-500 text-sm">{agent.licenseId}</TableCell>
                    <TableCell className="text-[#2D2D2D]">{agent.region || 'N/A'}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={agent.licenseStatus === 'active' ? 'border-[#2D9F6C] text-[#2D9F6C]' : 'border-gray-400 text-gray-600'}
                      >
                        {agent.licenseStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => onNavigate('agents')} className="text-[#2D9F6C] hover:text-[#268C5F]">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
