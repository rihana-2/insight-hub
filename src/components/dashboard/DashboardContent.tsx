import type { ActiveSection, SecondarySelection } from '@/pages/Dashboard';
import type { User } from '@/lib/localStorage';
import { HomeView } from '@/components/dashboard/views/HomeView';
import { MattersView } from '@/components/dashboard/views/MattersView';
import { ClientsView } from '@/components/dashboard/views/ClientsView';
import { CalendarView } from '@/components/dashboard/views/CalendarView';
import { DocumentsView } from '@/components/dashboard/views/DocumentsView';
import { BillingView } from '@/components/dashboard/views/BillingView';
import { ReportsView } from '@/components/dashboard/views/ReportsView';
import { ChannelsView } from '@/components/dashboard/views/ChannelsView';
import { SettingsView } from '@/components/dashboard/views/SettingsView';
import { TasksView } from '@/components/dashboard/views/TasksView';
import { ClientDashboardView } from '@/components/dashboard/views/ClientDashboardView';
import { hasPermission } from '@/types/roles';

interface DashboardContentProps {
  activeSection: ActiveSection;
  selection: SecondarySelection;
  user: User;
}

export function DashboardContent({ activeSection, selection, user }: DashboardContentProps) {
  const renderContent = () => {
    // Client-specific dashboard
    if (user.role === 'client' && activeSection === 'home') {
      return <ClientDashboardView user={user} />;
    }

    switch (activeSection) {
      case 'home':
        return <HomeView user={user} />;
      case 'matters':
        return <MattersView selection={selection} user={user} />;
      case 'tasks':
        return <TasksView selection={selection} user={user} />;
      case 'clients':
        // Clients don't see clients list
        if (user.role === 'client') {
          return <HomeView user={user} />;
        }
        return <ClientsView selection={selection} user={user} />;
      case 'calendar':
        return <CalendarView selection={selection} user={user} />;
      case 'documents':
        return <DocumentsView selection={selection} user={user} />;
      case 'billing':
        return <BillingView selection={selection} user={user} />;
      case 'reports':
        // Only admins and lawyers can see reports
        if (!hasPermission(user.role, 'canViewReports')) {
          return <HomeView user={user} />;
        }
        return <ReportsView selection={selection} user={user} />;
      case 'channels':
        return <ChannelsView selection={selection} user={user} />;
      case 'settings':
        return <SettingsView selection={selection} user={user} />;
      default:
        return <HomeView user={user} />;
    }
  };

  return (
    <main className="flex-1 overflow-hidden">
      <div className="h-full overflow-y-auto">
        {renderContent()}
      </div>
    </main>
  );
}
