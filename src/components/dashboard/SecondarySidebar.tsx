import { useState } from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  Search, 
  Hash, 
  User as UserIcon,
  Video,
  Phone,
  Filter,
  Briefcase,
  Building,
  UserCircle,
  CalendarDays,
  FileText,
  Receipt,
  PieChart,
  Settings as SettingsIcon,
  Bell,
  Palette,
  Lock,
  CheckSquare,
  Clock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { ActiveSection, SecondarySelection } from '@/pages/Dashboard';
import type { User } from '@/lib/localStorage';
import { hasPermission } from '@/types/roles';

interface SecondaryMenuItem {
  id: string;
  label: string;
  icon?: React.ElementType;
  count?: number;
  children?: { id: string; label: string; icon?: React.ElementType }[];
}

const getSectionMenus = (userRole: User['role']): Record<ActiveSection, SecondaryMenuItem[]> => {
  const isClient = userRole === 'client';
  const isParalegal = userRole === 'paralegal';
  
  return {
    home: [
      { id: 'overview', label: 'Overview', icon: PieChart },
      { id: 'recent', label: 'Recent Activity' },
      { id: 'my-tasks', label: 'My Tasks', count: 5, icon: CheckSquare },
    ],
    matters: isClient ? [
      { id: 'my-cases', label: 'My Cases', icon: Briefcase },
      { id: 'updates', label: 'Recent Updates' },
    ] : [
      { id: 'active', label: 'Active Matters', icon: Briefcase, count: 12 },
      { id: 'closed', label: 'Closed Matters' },
      { 
        id: 'practice-area', 
        label: 'By Practice Area',
        children: [
          { id: 'litigation', label: 'Litigation' },
          { id: 'corporate', label: 'Corporate' },
          { id: 'real_estate', label: 'Real Estate' },
          { id: 'family', label: 'Family Law' },
        ]
      },
      {
        id: 'filters',
        label: 'Filters',
        icon: Filter,
        children: [
          { id: 'assigned-to-me', label: 'Assigned to Me' },
          { id: 'high-priority', label: 'High Priority' },
          { id: 'deadline-soon', label: 'Deadline Soon' },
        ]
      },
    ],
    tasks: [
      { id: 'all', label: 'All Tasks', icon: CheckSquare },
      { id: 'my-tasks', label: 'My Tasks', icon: UserCircle },
      { id: 'pending', label: 'Pending', icon: Clock },
      { id: 'in_progress', label: 'In Progress', icon: AlertCircle },
      { id: 'completed', label: 'Completed', icon: CheckCircle2 },
    ],
    clients: isClient ? [] : [
      { id: 'all', label: 'All Clients', icon: UserCircle, count: 24 },
      { id: 'leads', label: 'Leads', count: 3 },
      { id: 'organizations', label: 'Organizations', icon: Building },
      { id: 'individuals', label: 'Individuals', icon: UserIcon },
    ],
    calendar: [
      { id: 'upcoming', label: 'Upcoming', icon: CalendarDays },
      { id: 'hearings', label: 'Hearings' },
      { id: 'meetings', label: 'Meetings' },
      { id: 'deadlines', label: 'Deadlines' },
    ],
    documents: [
      { id: 'all', label: 'All Documents', icon: FileText },
      { id: 'recent', label: 'Recently Added' },
      { id: 'shared', label: 'Shared with Me' },
      { id: 'templates', label: 'Templates' },
    ],
    billing: isClient ? [
      { id: 'my-invoices', label: 'My Invoices', icon: Receipt },
      { id: 'payments', label: 'Payments' },
    ] : [
      { id: 'invoices', label: 'Invoices', icon: Receipt, count: 8 },
      { id: 'time-entries', label: 'Time Entries' },
      { id: 'payments', label: 'Payments' },
      { id: 'reports', label: 'Billing Reports' },
    ],
    reports: [
      { id: 'overview', label: 'Overview', icon: PieChart },
      { id: 'revenue', label: 'Revenue' },
      { id: 'productivity', label: 'Productivity' },
      { id: 'clients', label: 'Client Analytics' },
    ],
    channels: [
      { 
        id: 'channels-group', 
        label: 'Channels',
        icon: Hash,
        children: [
          { id: 'general', label: 'general', icon: Hash },
          { id: 'announcements', label: 'announcements', icon: Hash },
          { id: 'litigation-team', label: 'litigation-team', icon: Hash },
          { id: 'corporate-deals', label: 'corporate-deals', icon: Hash },
        ]
      },
      {
        id: 'direct-messages',
        label: 'Direct Messages',
        icon: UserIcon,
        children: [
          { id: 'sarah-paralegal', label: 'Sarah Paralegal' },
          { id: 'michael-associate', label: 'Michael Associate' },
        ]
      },
      { id: 'video-calls', label: 'Video Calls', icon: Video },
      { id: 'audio-calls', label: 'Audio Calls', icon: Phone },
    ],
    settings: [
      { id: 'profile', label: 'Profile', icon: UserCircle },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'appearance', label: 'Appearance', icon: Palette },
      { id: 'security', label: 'Security', icon: Lock },
    ],
  };
};

interface SecondarySidebarProps {
  activeSection: ActiveSection;
  selection: SecondarySelection;
  onSelect: (item: string, subItem?: string) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  user: User;
}

export function SecondarySidebar({
  activeSection,
  selection,
  onSelect,
  collapsed,
  onCollapsedChange,
  user,
}: SecondarySidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['channels-group', 'practice-area']);
  const [searchQuery, setSearchQuery] = useState('');

  const sectionMenus = getSectionMenus(user.role);
  const menuItems = sectionMenus[activeSection] || [];

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const sectionTitles: Record<ActiveSection, string> = {
    home: 'Dashboard',
    matters: user.role === 'client' ? 'My Cases' : 'Matters',
    tasks: 'Tasks',
    clients: 'Clients',
    calendar: 'Calendar',
    documents: 'Documents',
    billing: user.role === 'client' ? 'My Billing' : 'Billing',
    reports: 'Reports',
    channels: 'Channels',
    settings: 'Settings',
  };

  if (collapsed) return null;

  const canCreate = hasPermission(user.role, 'canCreateMatters') || 
                   hasPermission(user.role, 'canCreateClients') ||
                   hasPermission(user.role, 'canCreateChannels');

  return (
    <aside className="w-64 bg-secondary/30 border-r flex flex-col">
      {/* Header */}
      <div className="h-16 px-4 flex items-center border-b">
        <h2 className="font-semibold text-lg text-foreground">
          {sectionTitles[activeSection]}
        </h2>
      </div>

      {/* Search (for some sections) */}
      {['matters', 'clients', 'channels', 'documents', 'tasks'].includes(activeSection) && (
        <div className="p-3 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-background"
            />
          </div>
        </div>
      )}

      {/* Add button for certain sections */}
      {canCreate && ['matters', 'clients', 'channels', 'tasks'].includes(activeSection) && (
        <div className="px-3 py-2">
          <Button variant="outline" size="sm" className="w-full justify-start gap-2">
            <Plus size={16} />
            Add {activeSection === 'channels' ? 'Channel' : 
                 activeSection === 'tasks' ? 'Task' :
                 activeSection.slice(0, -1)}
          </Button>
        </div>
      )}

      {/* Menu items */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        {menuItems.map((item) => (
          <div key={item.id}>
            {item.children ? (
              <Collapsible
                open={expandedGroups.includes(item.id)}
                onOpenChange={() => toggleGroup(item.id)}
              >
                <CollapsibleTrigger className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  {expandedGroups.includes(item.id) ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                  {item.icon && <item.icon size={16} />}
                  <span className="flex-1 text-left">{item.label}</span>
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-4 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => onSelect(item.id, child.id)}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                        selection.subItem === child.id
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                    >
                      {child.icon && <child.icon size={14} />}
                      <span>{child.label}</span>
                    </button>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <button
                onClick={() => onSelect(item.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  selection.item === item.id && !selection.subItem
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                {item.icon && <item.icon size={16} />}
                <span className="flex-1 text-left">{item.label}</span>
                {item.count !== undefined && (
                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                    {item.count}
                  </span>
                )}
              </button>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
