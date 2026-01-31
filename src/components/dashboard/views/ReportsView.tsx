import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Briefcase,
  DollarSign,
  Clock,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import { useMatters, useClients, useInvoices } from '@/hooks/useLocalStorage';

import type { User } from '@/lib/localStorage';

interface ReportsViewProps {
  selection: SecondarySelection;
  user: User;
}

export function ReportsView({ selection, user }: ReportsViewProps) {
  const { data: matters } = useMatters();
  const { data: clients } = useClients();
  const { data: invoices } = useInvoices();

  const totalCases = matters.length;
  const activeCases = matters.filter(m => m.status !== 'closed').length;
  const closedCases = matters.filter(m => m.status === 'closed').length;
  const totalClients = clients.length;
  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);

  const practiceAreaStats = [
    { area: 'Litigation', count: matters.filter(m => m.practiceArea === 'litigation').length, color: 'bg-blue-500' },
    { area: 'Corporate', count: matters.filter(m => m.practiceArea === 'corporate').length, color: 'bg-green-500' },
    { area: 'Real Estate', count: matters.filter(m => m.practiceArea === 'real_estate').length, color: 'bg-amber-500' },
    { area: 'Family', count: matters.filter(m => m.practiceArea === 'family').length, color: 'bg-purple-500' },
    { area: 'Other', count: matters.filter(m => !['litigation', 'corporate', 'real_estate', 'family'].includes(m.practiceArea)).length, color: 'bg-gray-500' },
  ];

  const revenueByMonth = [
    { month: 'Jan', amount: 12000 },
    { month: 'Feb', amount: 18000 },
    { month: 'Mar', amount: 15000 },
    { month: 'Apr', amount: 22000 },
    { month: 'May', amount: 19000 },
    { month: 'Jun', amount: 25000 },
  ];

  const maxRevenue = Math.max(...revenueByMonth.map(r => r.amount));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Insights into your practice performance
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cases</p>
                <p className="text-3xl font-bold mt-1">{totalCases}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activeCases} active, {closedCases} closed
                </p>
              </div>
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <Briefcase size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Clients</p>
                <p className="text-3xl font-bold mt-1">{totalClients}</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                <Users size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-3xl font-bold mt-1">${(totalRevenue / 1000).toFixed(1)}K</p>
              </div>
              <div className="p-3 rounded-xl bg-green-100 text-green-600">
                <DollarSign size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Case Duration</p>
                <p className="text-3xl font-bold mt-1">45d</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-100 text-amber-600">
                <Clock size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp size={20} />
              Revenue Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-around gap-4">
              {revenueByMonth.map((item) => (
                <div key={item.month} className="flex flex-col items-center gap-2">
                  <div 
                    className="w-12 bg-gradient-to-t from-primary to-primary/60 rounded-t-md transition-all hover:opacity-80"
                    style={{ height: `${(item.amount / maxRevenue) * 180}px` }}
                  />
                  <span className="text-sm text-muted-foreground">{item.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Practice Area Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 size={20} />
              Cases by Practice Area
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {practiceAreaStats.map((stat) => (
                <div key={stat.area} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{stat.area}</span>
                    <span className="text-sm text-muted-foreground">{stat.count} cases</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${stat.color} rounded-full transition-all`}
                      style={{ width: `${(stat.count / totalCases) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <p className="text-4xl font-bold text-primary">92%</p>
              <p className="text-sm text-muted-foreground mt-2">Case Success Rate</p>
            </div>
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <p className="text-4xl font-bold text-primary">4.8</p>
              <p className="text-sm text-muted-foreground mt-2">Client Satisfaction</p>
            </div>
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <p className="text-4xl font-bold text-primary">127</p>
              <p className="text-sm text-muted-foreground mt-2">Billable Hours (This Month)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
