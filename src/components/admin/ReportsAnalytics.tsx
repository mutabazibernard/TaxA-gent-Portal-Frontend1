import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText, TrendingUp, Users, BarChart3 } from 'lucide-react';

interface ReportsAnalyticsProps {
  userRole: 'admin' | 'agent';
}

export function ReportsAnalytics({ userRole }: ReportsAnalyticsProps) {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[#007A4D] mb-2">Reports & Analytics</h1>
        <p className="text-gray-600">
          {userRole === 'admin'
            ? 'Comprehensive insights into agent licensing and system impact'
            : 'Your performance metrics and client activity'
          }
        </p>
      </div>

      {/* Filters and Export */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Select defaultValue="6months">
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2 ml-auto">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon for Admin */}
      {userRole === 'admin' && (
        <Card className="border-2 border-dashed border-gray-300">
          <CardContent className="py-16">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl text-gray-700 mb-2">Reports & Analytics Dashboard</h3>
              <p className="text-gray-500 mb-4">
                Advanced analytics and reporting features will be available here.
              </p>
              <p className="text-sm text-gray-400">
                This feature requires backend API implementation for:
              </p>
              <ul className="text-sm text-gray-400 mt-2 space-y-1">
                <li>• Agents by region distribution</li>
                <li>• Scam reduction impact analysis</li>
                <li>• License application trends</li>
                <li>• Real-time metrics and KPIs</li>
                <li>• Custom report generation</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Agent-specific reports */}
      {userRole === 'agent' && (
        <Card>
          <CardHeader>
            <CardTitle>Your Performance Metrics</CardTitle>
            <CardDescription>Activity overview and client statistics (Coming Soon)</CardDescription>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Agent analytics dashboard</p>
              <p className="text-sm">Performance metrics will appear here</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
