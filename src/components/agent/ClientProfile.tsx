import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Eye, Edit, Download, Lock, Shield } from 'lucide-react';

interface ClientProfileProps {
  clientId: string | null;
}

const mockClientData = {
  CLI001: {
    name: 'ABC Corporation',
    tin: '100234567',
    accessLevel: 'View Only',
    email: 'contact@abc-corp.rw',
    phone: '+250788111222',
    address: 'KN 5 Ave, Kigali',
  },
};

const taxPayments = [
  { month: 'Jan', amount: 2500000 },
  { month: 'Feb', amount: 2800000 },
  { month: 'Mar', amount: 2400000 },
  { month: 'Apr', amount: 3100000 },
  { month: 'May', amount: 2900000 },
  { month: 'Jun', amount: 3200000 },
];

const taxRecords = [
  { id: '1', date: '2024-10-15', type: 'VAT Return', amount: '3,200,000 RWF', status: 'Paid', period: 'Q3 2024' },
  { id: '2', date: '2024-07-15', type: 'Corporate Income Tax', amount: '8,500,000 RWF', status: 'Paid', period: 'H1 2024' },
  { id: '3', date: '2024-09-15', type: 'Import Duty', amount: '1,250,000 RWF', status: 'Paid', period: 'Sep 2024' },
  { id: '4', date: '2024-08-10', type: 'VAT Return', amount: '2,900,000 RWF', status: 'Paid', period: 'Q2 2024' },
];

const accessLogs = [
  { timestamp: '2024-11-07 14:23:45', action: 'Viewed tax records', ip: '196.12.45.67' },
  { timestamp: '2024-11-06 09:15:22', action: 'Downloaded VAT return', ip: '196.12.45.67' },
  { timestamp: '2024-11-05 16:45:10', action: 'Viewed client profile', ip: '196.12.45.67' },
  { timestamp: '2024-11-04 11:30:55', action: 'Exported payment history', ip: '196.12.45.67' },
];

const fines = [
  { id: '1', date: '2024-09-20', description: 'Late VAT Filing', amount: '150,000 RWF', status: 'Paid' },
  { id: '2', date: '2024-06-15', description: 'Incomplete Declaration', amount: '200,000 RWF', status: 'Paid' },
];

export function ClientProfile({ clientId }: ClientProfileProps) {
  if (!clientId) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Select a client to view their profile</p>
      </div>
    );
  }

  const client = mockClientData.CLI001;

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#" className="text-[#005EAA]">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#" className="text-[#005EAA]">Clients</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{client.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Client Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-[#007A4D] mb-2">{client.name}</h1>
              <div className="space-y-1 text-sm text-gray-600">
                <p>TIN: {client.tin}</p>
                <p>Email: {client.email}</p>
                <p>Phone: {client.phone}</p>
                <p>Address: {client.address}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-gray-500 mb-2">
                <Lock className="w-3 h-3 mr-1" />
                {client.accessLevel}
              </Badge>
              <p className="text-xs text-gray-600">Access granted by client</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="records">Tax Records</TabsTrigger>
          <TabsTrigger value="fines">Fines & Penalties</TabsTrigger>
          <TabsTrigger value="logs">Access Logs</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tax Payment History</CardTitle>
              <CardDescription>Payment trends over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={taxPayments}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `${value.toLocaleString()} RWF`} />
                  <Line type="monotone" dataKey="amount" stroke="#007A4D" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600 mb-1">Total Paid (6 months)</p>
                <p className="text-2xl text-[#007A4D]">17,900,000 RWF</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600 mb-1">Average Monthly</p>
                <p className="text-2xl text-[#007A4D]">2,983,333 RWF</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600 mb-1">Compliance Rate</p>
                <p className="text-2xl text-[#007A4D]">100%</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tax Records Tab */}
        <TabsContent value="records">
          <Card>
            <CardHeader>
              <CardTitle>Tax Records & Returns</CardTitle>
              <CardDescription>Complete history of tax filings and payments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {taxRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.type}</TableCell>
                      <TableCell>{record.period}</TableCell>
                      <TableCell>{record.amount}</TableCell>
                      <TableCell>
                        <Badge className="bg-[#007A4D]">{record.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm" disabled>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 p-3 bg-gray-50 rounded-lg flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4" />
                Your access level (View Only) does not permit editing records
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fines Tab */}
        <TabsContent value="fines">
          <Card>
            <CardHeader>
              <CardTitle>Fines & Penalties</CardTitle>
              <CardDescription>History of penalties and their payment status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fines.map((fine) => (
                    <TableRow key={fine.id}>
                      <TableCell>{fine.date}</TableCell>
                      <TableCell>{fine.description}</TableCell>
                      <TableCell>{fine.amount}</TableCell>
                      <TableCell>
                        <Badge className="bg-[#007A4D]">{fine.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Receipt
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Access Logs Tab */}
        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>Access Logs</CardTitle>
              <CardDescription>Your activity history for this client (audit trail)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {accessLogs.map((log, index) => (
                  <div key={index} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm">{log.action}</p>
                      <p className="text-xs text-gray-600 mt-1">{log.timestamp}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {log.ip}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Full Log
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
