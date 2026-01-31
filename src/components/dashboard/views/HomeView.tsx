import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, DollarSign, Calendar, TrendingUp, Clock } from 'lucide-react';
import type { User } from '@/lib/localStorage';
import { useMatters } from '@/hooks/useLocalStorage';
import { useClients } from '@/hooks/useLocalStorage';
import { useInvoices } from '@/hooks/useLocalStorage';
import { useCalendarEvents } from '@/hooks/useLocalStorage';

interface HomeViewProps {
  user: User;
}

export function HomeView({ user }: HomeViewProps) {
  const { data: matters } = useMatters();
  const { data: clients } = useClients();
  const { data: invoices } = useInvoices();
  const { data: events } = useCalendarEvents();

  const activeCases = matters.filter(m => m.status !== 'closed').length;
  const activeClients = clients.filter(c => c.status === 'active').length;
  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date()).length;

  const stats = [
    { 
      label: 'Active Cases', 
      value: activeCases.toString(), 
      icon: Briefcase, 
      change: '+2 this week',
      color: 'text-primary' 
    },
    { 
      label: 'Active Clients', 
      value: activeClients.toString(), 
      icon: Users, 
      change: '+1 this month',
      color: 'text-blue-500' 
    },
    { 
      label: 'Revenue', 
      value: `$${(totalRevenue / 1000).toFixed(1)}K`, 
      icon: DollarSign, 
      change: '+12% vs last month',
      color: 'text-green-500' 
    },
    { 
      label: 'Upcoming Events', 
      value: upcomingEvents.toString(), 
      icon: Calendar, 
      change: 'Next 7 days',
      color: 'text-orange-500' 
    },
  ];

  const recentMatters = matters.slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {user.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your practice today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <TrendingUp size={12} className="text-green-500" />
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Matters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase size={20} />
              Recent Matters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMatters.map((matter) => (
                <div 
                  key={matter.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div>
                    <p className="font-medium text-sm">{matter.title}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {matter.practiceArea.replace('_', ' ')}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    matter.status === 'open' ? 'bg-blue-100 text-blue-700' :
                    matter.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {matter.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {events.slice(0, 5).map((event) => (
                <div 
                  key={event.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className={`p-2 rounded-lg ${
                    event.type === 'hearing' ? 'bg-red-100 text-red-600' :
                    event.type === 'meeting' ? 'bg-blue-100 text-blue-600' :
                    event.type === 'deadline' ? 'bg-amber-100 text-amber-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {event.type === 'hearing' ? <Briefcase size={16} /> :
                     event.type === 'meeting' ? <Users size={16} /> :
                     <Clock size={16} />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                      {event.time && ` at ${event.time}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
