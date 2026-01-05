import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { Clock, Eye, AlertTriangle, Download, FileText, CheckCircle, Flag, Shield } from 'lucide-react';

export function AuditCompliance() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[#007A4D] mb-2">Audit & Compliance</h1>
        <p className="text-gray-600">Monitor agent activities and compliance violations</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Input placeholder="Search by agent or client..." className="flex-1" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon Message */}
      <Card className="border-2 border-dashed border-gray-300">
        <CardContent className="py-16">
          <div className="text-center">
            <Shield className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl text-gray-700 mb-2">Audit & Compliance Dashboard</h3>
            <p className="text-gray-500 mb-4">
              Real-time audit logging and compliance monitoring will be available here.
            </p>
            <p className="text-sm text-gray-400">
              This feature requires backend API implementation for:
            </p>
            <ul className="text-sm text-gray-400 mt-2 space-y-1">
              <li>• Activity audit logs</li>
              <li>• Agent compliance scores</li>
              <li>• Violation tracking</li>
              <li>• Automated compliance reports</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Info Alert */}
      <Alert className="border-[#005EAA] bg-blue-50">
        <AlertTriangle className="w-4 h-4 text-[#005EAA]" />
        <AlertDescription>
          Audit logging is currently being tracked in the database. This dashboard will display real-time compliance data once the backend APIs are implemented.
        </AlertDescription>
      </Alert>
    </div>
  );
}
