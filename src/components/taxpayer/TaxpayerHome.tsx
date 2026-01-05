import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { GrantAccessDialog } from './GrantAccessDialog';
import { UserCheck, Shield, AlertTriangle, Eye, XCircle } from 'lucide-react';
import type { User } from '../../App';

interface TaxpayerHomeProps {
  user: User;
}

const mockAgents = [
  {
    id: 'AGT1247',
    name: 'Jean Uwimana',
    license: 'RRA-TAL-2024-1247',
    phone: '+250788123456',
    email: 'j.uwimana@taxagent.rw',
    privileges: ['View Records', 'Edit Imports'],
    grantedDate: '2024-10-15',
    status: 'Active',
  },
  {
    id: 'AGT1246',
    name: 'Marie Mukamana',
    license: 'RRA-TAL-2024-1246',
    phone: '+250788234567',
    email: 'm.mukamana@taxagent.rw',
    privileges: ['View Records'],
    grantedDate: '2024-09-20',
    status: 'Active',
  },
];

const recentActivity = [
  { agent: 'Jean Uwimana', action: 'Viewed VAT return', timestamp: '2024-11-07 14:23' },
  { agent: 'Jean Uwimana', action: 'Updated import declaration', timestamp: '2024-11-06 09:15' },
  { agent: 'Marie Mukamana', action: 'Viewed tax records', timestamp: '2024-11-05 16:45' },
];

export function TaxpayerHome({ user }: TaxpayerHomeProps) {
  const [isGrantDialogOpen, setIsGrantDialogOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<typeof mockAgents[0] | null>(null);

  const handleRevoke = (agentId: string) => {
    if (confirm('Are you sure you want to revoke access for this agent? They will no longer be able to view or manage your tax records.')) {
      alert('Access revoked successfully');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[#007A4D] mb-2">My Tax Agents</h1>
          <p className="text-gray-600">Manage who can access and help with your tax records</p>
        </div>
        <Button
          onClick={() => setIsGrantDialogOpen(true)}
          className="bg-[#007A4D] hover:bg-[#006640]"
        >
          <UserCheck className="w-4 h-4 mr-2" />
          Grant Access to Agent
        </Button>
      </div>

      {/* Security Notice */}
      <Alert>
        <Shield className="w-4 h-4" />
        <AlertDescription>
          Only grant access to licensed RRA tax agents. You can control what they can view and edit, 
          and revoke access at any time. All agent activities are logged for your security.
        </AlertDescription>
      </Alert>

      {/* Current Agents */}
      <Card>
        <CardHeader>
          <CardTitle>Authorized Tax Agents ({mockAgents.length})</CardTitle>
          <CardDescription>Agents who currently have access to your tax records</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent Name</TableHead>
                <TableHead>License ID</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Access Privileges</TableHead>
                <TableHead>Granted Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAgents.map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#007A4D] rounded-full flex items-center justify-center text-white text-xs">
                        {agent.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      {agent.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">{agent.license}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{agent.email}</p>
                      <p className="text-gray-500">{agent.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {agent.privileges.map((priv) => (
                        <Badge
                          key={priv}
                          variant="outline"
                          className={priv === 'Edit Imports' ? 'border-[#005EAA] text-[#005EAA]' : ''}
                        >
                          {priv}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{agent.grantedDate}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedAgent(agent);
                          setIsGrantDialogOpen(true);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#D32F2F] hover:text-[#D32F2F]"
                        onClick={() => handleRevoke(agent.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Revoke
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Agent Activity</CardTitle>
          <CardDescription>Track what your tax agents are doing with your records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#007A4D] rounded-full mt-2" />
                  <div>
                    <p className="text-sm">
                      <span className="text-[#007A4D]">{activity.agent}</span> {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warning Card */}
      <Card className="border-yellow-600 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="text-yellow-900 mb-1">Important Security Notice</h3>
              <p className="text-sm text-yellow-800">
                Never share your eTax password with tax agents. Licensed agents should only access 
                your records through this portal with the specific permissions you grant. 
                If you notice unauthorized activity, revoke access immediately and contact RRA support.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grant Access Dialog */}
      <GrantAccessDialog
        open={isGrantDialogOpen}
        onOpenChange={setIsGrantDialogOpen}
        existingAgent={selectedAgent}
        onClose={() => {
          setIsGrantDialogOpen(false);
          setSelectedAgent(null);
        }}
      />
    </div>
  );
}
