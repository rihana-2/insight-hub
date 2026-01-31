import { 
  Home, 
  Briefcase, 
  Users, 
  Calendar, 
  FolderOpen, 
  Receipt, 
  BarChart3, 
  MessageSquare, 
  Settings,
  LogOut,
  CheckSquare,
  Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import type { ActiveSection } from '@/pages/Dashboard';
import type { User } from '@/lib/localStorage';
import { hasPermission, roleLabels } from '@/types/roles';

export interface PrimarySidebarItem {
  id: ActiveSection;
  icon: React.ElementType;
  label: string;
}

const allSidebarItems: PrimarySidebarItem[] = [
  { id: 'home', icon: Home, label: 'Dashboard' },
  { id: 'matters', icon: Briefcase, label: 'Matters' },
  { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
  { id: 'clients', icon: Users, label: 'Clients' },
  { id: 'calendar', icon: Calendar, label: 'Calendar' },
  { id: 'documents', icon: FolderOpen, label: 'Documents' },
  { id: 'billing', icon: Receipt, label: 'Billing' },
  { id: 'reports', icon: BarChart3, label: 'Reports' },
  { id: 'channels', icon: MessageSquare, label: 'Channels' },
];

interface PrimarySidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  user: User;
  onLogout: () => void;
}

export function PrimarySidebar({
  activeSection,
  onSectionChange,
  collapsed,
  onCollapsedChange,
  user,
  onLogout,
}: PrimarySidebarProps) {
  // Filter sidebar items based on user role
  const sidebarItems = allSidebarItems.filter(item => {
    // Clients have limited access
    if (user.role === 'client') {
      return ['home', 'matters', 'documents', 'billing', 'channels'].includes(item.id);
    }
    // Paralegals don't see reports
    if (user.role === 'paralegal') {
      return item.id !== 'reports';
    }
    // Admin and Lawyers see everything
    return true;
  });

  const getRoleBadgeColor = () => {
    switch (user.role) {
      case 'admin': return 'bg-red-500/20 text-red-400';
      case 'lawyer': return 'bg-blue-500/20 text-blue-400';
      case 'paralegal': return 'bg-amber-500/20 text-amber-400';
      case 'client': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <aside 
      className={cn(
        "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-16"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-sidebar-border">
        <div className="w-9 h-9 bg-gradient-emerald rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">L</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2">
        {sidebarItems.map((item) => (
          <Tooltip key={item.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center justify-center p-3 rounded-lg transition-colors",
                  activeSection === item.id
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <item.icon size={20} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" className="font-medium">
              {item.label}
            </TooltipContent>
          </Tooltip>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="p-2 border-t border-sidebar-border space-y-1">
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <button
              onClick={() => onSectionChange('settings')}
              className={cn(
                "w-full flex items-center justify-center p-3 rounded-lg transition-colors",
                activeSection === 'settings'
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <Settings size={20} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            Settings
          </TooltipContent>
        </Tooltip>

        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center p-3 rounded-lg text-sidebar-foreground/70 hover:bg-red-500/20 hover:text-red-400 transition-colors"
            >
              <LogOut size={20} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="font-medium">
            Logout
          </TooltipContent>
        </Tooltip>

        {/* User avatar with role indicator */}
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <div className="flex flex-col items-center justify-center p-2 gap-1">
              <div className="w-9 h-9 bg-sidebar-primary rounded-full flex items-center justify-center text-sidebar-primary-foreground font-medium text-sm relative">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                {user.role === 'admin' && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <Shield size={10} className="text-white" />
                  </div>
                )}
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">
            <div>
              <div className="font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground">{user.email}</div>
              <Badge className={cn("mt-1 text-xs", getRoleBadgeColor())}>
                {roleLabels[user.role]}
              </Badge>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </aside>
  );
}
