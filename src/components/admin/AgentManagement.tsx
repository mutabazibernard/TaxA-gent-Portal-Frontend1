import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Search, Filter, Download, AlertTriangle, CheckCircle, XCircle, Edit } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { adminAPI } from '../../services/api';

interface Agent {
  id: number;
  fullName: string;
  licenseId: string;
  email: string;
  licenseStatus: string;
  region?: string;
  phone?: string;
  violations?: number;
}

export function AgentManagement() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminAPI.getAllAgents();
      setAgents(data);
    } catch (err) {
      console.error('Failed to fetch agents:', err);
      setError('Failed to load agents. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (agentId: number, action: 'suspend' | 'activate' | 'revoke') => {
    try {
      setActionLoading(true);

      if (action === 'suspend') {
        await adminAPI.suspendAgent(agentId);
      } else if (action === 'activate') {
        await adminAPI.activateAgent(agentId);
      } else if (action === 'revoke') {
        await adminAPI.revokeAgent(agentId);
      }

      // Refresh agents list
      await fetchAgents();
      setSelectedAgent(null);

      alert(`Agent ${action}d successfully`);
    } catch (err) {
      console.error(`Failed to ${action} agent:`, err);
      alert(`Failed to ${action} agent. Please try again.`);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.licenseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || agent.licenseStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-[#007A4D]';
      case 'suspended':
        return 'bg-yellow-500';
      case 'revoked':
        return 'bg-[#D32F2F]';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl text-[#2D2D2D] mb-1">Agent Management</h1>
        <p className="text-sm text-gray-500">Manage and monitor registered tax agents</p>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48 bg-white">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
            <SelectItem value="revoked">Revoked</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name/email/licenseID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white"
          />
          <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
            <Search className="w-4 h-4" />
          </Button>
        </div>

        <Button variant="outline" className="bg-white">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Agents Table */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-[#2D2D2D]">Registered Tax Agents ({filteredAgents.length})</CardTitle>
          <CardDescription className="text-sm">Click on an agent to view details and manage their license</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-200">
                <TableHead className="text-gray-600">Agent Name</TableHead>
                <TableHead className="text-gray-600">License ID</TableHead>
                <TableHead className="text-gray-600">Region</TableHead>
                <TableHead className="text-gray-600">Email</TableHead>
                <TableHead className="text-gray-600">Violations</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-right text-gray-600">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAgents.map((agent) => (
                <TableRow key={agent.id} className="border-gray-100">
                  <TableCell className="text-[#2D2D2D]">{agent.fullName}</TableCell>
                  <TableCell className="text-gray-500 text-sm">{agent.licenseId}</TableCell>
                  <TableCell className="text-[#2D2D2D]">{agent.region || 'N/A'}</TableCell>
                  <TableCell className="text-gray-500 text-sm">{agent.email}</TableCell>
                  <TableCell>
                    {agent.violations && agent.violations > 0 ? (
                      <span className="text-red-600">{agent.violations}</span>
                    ) : (
                      <span className="text-[#2D9F6C]">0</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={agent.licenseStatus === 'active' ? 'border-[#2D9F6C] text-[#2D9F6C]' : 'border-gray-400 text-gray-600'}
                    >
                      {agent.licenseStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedAgent(agent)}
                          className="text-[#2D9F6C] hover:text-[#268C5F]"
                        >
                          Manage
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Manage Agent: {agent.name}</DialogTitle>
                          <DialogDescription>
                            View and update agent information and license status
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Full Name</Label>
                              <Input value={agent.fullName} className="mt-1" />
                            </div>
                            <div>
                              <Label>License ID</Label>
                              <Input value={agent.licenseId} disabled className="mt-1" />
                            </div>
                            <div>
                              <Label>Phone Number</Label>
                              <Input value={agent.phone} className="mt-1" />
                            </div>
                            <div>
                              <Label>Region</Label>
                              <Select defaultValue={agent.region}>
                                <SelectTrigger className="mt-1">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Kigali">Kigali</SelectItem>
                                  <SelectItem value="Eastern">Eastern</SelectItem>
                                  <SelectItem value="Western">Western</SelectItem>
                                  <SelectItem value="Northern">Northern</SelectItem>
                                  <SelectItem value="Southern">Southern</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="pt-4 border-t">
                            <Label className="mb-3 block">License Status</Label>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="bg-[#007A4D] hover:bg-[#006640]"
                                disabled={agent.status === 'active'}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Activate
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={agent.status === 'suspended'}
                              >
                                Suspend
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                disabled={agent.status === 'revoked'}
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Revoke License
                              </Button>
                            </div>
                          </div>

                          {agent.violations > 0 && (
                            <Alert className="border-[#D32F2F] bg-red-50">
                              <AlertTriangle className="w-4 h-4 text-[#D32F2F]" />
                              <AlertDescription>
                                This agent has {agent.violations} compliance violation(s). Review audit logs before taking action.
                              </AlertDescription>
                            </Alert>
                          )}

                          <div className="flex justify-end gap-2 pt-4">
                            <Button variant="outline">Cancel</Button>
                            <Button className="bg-[#007A4D] hover:bg-[#006640]">
                              Save Changes
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
