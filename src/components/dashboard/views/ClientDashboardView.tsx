import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, FileText, Receipt, Calendar, Clock, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import type { User } from '@/lib/localStorage';
import { useMatters, useDocuments, useInvoices, useCalendarEvents, useTasks } from '@/hooks/useLocalStorage';

interface ClientDashboardViewProps {
  user: User;
}

export function ClientDashboardView({ user }: ClientDashboardViewProps) {
  const { data: matters } = useMatters();
  const { data: documents } = useDocuments();
  const { data: invoices } = useInvoices();
  const { data: events } = useCalendarEvents();
  const { data: tasks } = useTasks();

  // Filter data for this client
  const clientMatters = matters.filter(m => m.clientId === user.clientId);
  const clientDocs = documents.filter(d => clientMatters.some(m => m.id === d.matterId));
  const clientInvoices = invoices.filter(i => i.clientId === user.clientId);
  const clientEvents = events.filter(e => clientMatters.some(m => m.id === e.matterId));
  const clientTasks = tasks.filter(t => clientMatters.some(m => m.id === t.matterId));

  const pendingInvoices = clientInvoices.filter(i => i.status === 'sent' || i.status === 'draft');
  const upcomingEvents = clientEvents.filter(e => new Date(e.date) >= new Date());
  const activeCases = clientMatters.filter(m => m.status !== 'closed');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome, {user.name}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's an overview of your legal matters and updates.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-100">
                <Briefcase className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeCases.length}</p>
                <p className="text-sm text-muted-foreground">Active Cases</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-green-100">
                <FileText className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{clientDocs.length}</p>
                <p className="text-sm text-muted-foreground">Documents</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-100">
                <Receipt className="text-amber-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingInvoices.length}</p>
                <p className="text-sm text-muted-foreground">Pending Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-100">
                <Calendar className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcomingEvents.length}</p>
                <p className="text-sm text-muted-foreground">Upcoming Events</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* My Cases */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase size={20} />
              My Cases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {clientMatters.slice(0, 5).map((matter) => (
                <div 
                  key={matter.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{matter.title}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {matter.practiceArea.replace('_', ' ')}
                    </p>
                  </div>
                  <Badge className={
                    matter.status === 'open' ? 'bg-blue-100 text-blue-700' :
                    matter.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-gray-100 text-gray-700'
                  }>
                    {matter.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
              {clientMatters.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No cases found
                </p>
              )}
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
            <div className="space-y-3">
              {upcomingEvents.slice(0, 5).map((event) => (
                <div 
                  key={event.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                >
                  <div className={`p-2 rounded-lg ${
                    event.type === 'hearing' ? 'bg-red-100 text-red-600' :
                    event.type === 'meeting' ? 'bg-blue-100 text-blue-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    {event.type === 'hearing' ? <Briefcase size={16} /> :
                     event.type === 'meeting' ? <MessageSquare size={16} /> :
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
              {upcomingEvents.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No upcoming events
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              Case Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {clientTasks.slice(0, 5).map((task) => (
                <div 
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                >
                  {task.status === 'completed' ? (
                    <CheckCircle2 className="text-green-500" size={16} />
                  ) : task.status === 'in_progress' ? (
                    <Clock className="text-blue-500" size={16} />
                  ) : (
                    <AlertCircle className="text-gray-400" size={16} />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-sm">{task.title}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {task.status.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              ))}
              {clientTasks.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No tasks found
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Pending Invoices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt size={20} />
              Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {clientInvoices.slice(0, 5).map((invoice) => (
                <div 
                  key={invoice.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium text-sm">
                      ${invoice.amount.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Due: {new Date(invoice.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={
                    invoice.status === 'paid' ? 'bg-green-100 text-green-700' :
                    invoice.status === 'overdue' ? 'bg-red-100 text-red-700' :
                    invoice.status === 'sent' ? 'bg-amber-100 text-amber-700' :
                    'bg-gray-100 text-gray-700'
                  }>
                    {invoice.status}
                  </Badge>
                </div>
              ))}
              {clientInvoices.length === 0 && (
                <p className="text-center text-muted-foreground py-4">
                  No invoices found
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
