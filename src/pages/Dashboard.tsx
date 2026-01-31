import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { PrimarySidebar } from '@/components/dashboard/PrimarySidebar';
import { SecondarySidebar } from '@/components/dashboard/SecondarySidebar';
import { DashboardContent } from '@/components/dashboard/DashboardContent';
import { hasPermission } from '@/types/roles';

export type ActiveSection = 
  | 'home' 
  | 'matters' 
  | 'clients' 
  | 'calendar' 
  | 'documents' 
  | 'billing' 
  | 'reports' 
  | 'channels' 
  | 'settings'
  | 'tasks';

export type SecondarySelection = {
  section: ActiveSection;
  item: string;
  subItem?: string;
};

export default function Dashboard() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [secondarySelection, setSecondarySelection] = useState<SecondarySelection>({
    section: 'home',
    item: 'overview',
  });
  const [primaryCollapsed, setPrimaryCollapsed] = useState(false);
  const [secondaryCollapsed, setSecondaryCollapsed] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isLoading, isAuthenticated, navigate]);

  // Set default section based on user role
  useEffect(() => {
    if (user) {
      if (user.role === 'client') {
        setActiveSection('matters');
        setSecondarySelection({ section: 'matters', item: 'my-cases' });
      }
    }
  }, [user]);

  const handleSectionChange = (section: ActiveSection) => {
    // Check if user has permission to access this section
    if (user) {
      if (section === 'reports' && !hasPermission(user.role, 'canViewReports')) {
        return;
      }
      if (section === 'billing' && !hasPermission(user.role, 'canViewBilling') && user.role === 'paralegal') {
        // Paralegals can view but not manage billing
      }
    }
    
    setActiveSection(section);
    // Set default secondary selection for each section
    const defaults: Record<ActiveSection, string> = {
      home: 'overview',
      matters: 'active',
      clients: 'all',
      calendar: 'upcoming',
      documents: 'all',
      billing: 'invoices',
      reports: 'overview',
      channels: 'general',
      settings: 'profile',
      tasks: 'all',
    };
    setSecondarySelection({ section, item: defaults[section] });
  };

  const handleSecondarySelect = (item: string, subItem?: string) => {
    setSecondarySelection({ section: activeSection, item, subItem });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Primary Sidebar */}
      <PrimarySidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        collapsed={primaryCollapsed}
        onCollapsedChange={setPrimaryCollapsed}
        user={user}
        onLogout={logout}
      />

      {/* Secondary Sidebar */}
      <SecondarySidebar
        activeSection={activeSection}
        selection={secondarySelection}
        onSelect={handleSecondarySelect}
        collapsed={secondaryCollapsed}
        onCollapsedChange={setSecondaryCollapsed}
        user={user}
      />

      {/* Main Content */}
      <DashboardContent
        activeSection={activeSection}
        selection={secondarySelection}
        user={user}
      />
    </div>
  );
}
