// User roles and permissions for LawFirm

export type UserRole = 'admin' | 'lawyer' | 'paralegal' | 'client';

export interface RolePermissions {
  canViewAllMatters: boolean;
  canCreateMatters: boolean;
  canEditMatters: boolean;
  canDeleteMatters: boolean;
  canViewAllClients: boolean;
  canCreateClients: boolean;
  canEditClients: boolean;
  canDeleteClients: boolean;
  canViewAllTasks: boolean;
  canCreateTasks: boolean;
  canAssignTasks: boolean;
  canViewBilling: boolean;
  canManageBilling: boolean;
  canViewReports: boolean;
  canAccessSettings: boolean;
  canManageUsers: boolean;
  canViewChannels: boolean;
  canCreateChannels: boolean;
}

export const rolePermissions: Record<UserRole, RolePermissions> = {
  admin: {
    canViewAllMatters: true,
    canCreateMatters: true,
    canEditMatters: true,
    canDeleteMatters: true,
    canViewAllClients: true,
    canCreateClients: true,
    canEditClients: true,
    canDeleteClients: true,
    canViewAllTasks: true,
    canCreateTasks: true,
    canAssignTasks: true,
    canViewBilling: true,
    canManageBilling: true,
    canViewReports: true,
    canAccessSettings: true,
    canManageUsers: true,
    canViewChannels: true,
    canCreateChannels: true,
  },
  lawyer: {
    canViewAllMatters: false, // Only assigned matters
    canCreateMatters: true,
    canEditMatters: true,
    canDeleteMatters: false,
    canViewAllClients: false, // Only their clients
    canCreateClients: true,
    canEditClients: true,
    canDeleteClients: false,
    canViewAllTasks: false, // Only their tasks
    canCreateTasks: true,
    canAssignTasks: true, // Can assign to paralegals
    canViewBilling: true, // Their matters only
    canManageBilling: true,
    canViewReports: true, // Own analytics
    canAccessSettings: true,
    canManageUsers: false,
    canViewChannels: true,
    canCreateChannels: true,
  },
  paralegal: {
    canViewAllMatters: false, // Only assigned matters
    canCreateMatters: false,
    canEditMatters: true, // Can update assigned matters
    canDeleteMatters: false,
    canViewAllClients: false,
    canCreateClients: false,
    canEditClients: true, // Can update client info
    canDeleteClients: false,
    canViewAllTasks: false, // Only assigned tasks
    canCreateTasks: true, // Can create tasks on assigned matters
    canAssignTasks: false,
    canViewBilling: true, // View only
    canManageBilling: false,
    canViewReports: false,
    canAccessSettings: true,
    canManageUsers: false,
    canViewChannels: true,
    canCreateChannels: false,
  },
  client: {
    canViewAllMatters: false, // Only their own matters
    canCreateMatters: false,
    canEditMatters: false,
    canDeleteMatters: false,
    canViewAllClients: false,
    canCreateClients: false,
    canEditClients: false,
    canDeleteClients: false,
    canViewAllTasks: false, // Only their matter tasks
    canCreateTasks: false,
    canAssignTasks: false,
    canViewBilling: true, // Their invoices only
    canManageBilling: false,
    canViewReports: false,
    canAccessSettings: true, // Own profile only
    canManageUsers: false,
    canViewChannels: true, // Direct messages only
    canCreateChannels: false,
  },
};

export function getPermissions(role: UserRole): RolePermissions {
  return rolePermissions[role];
}

export function hasPermission(role: UserRole, permission: keyof RolePermissions): boolean {
  return rolePermissions[role][permission];
}

export const roleLabels: Record<UserRole, string> = {
  admin: 'Administrator',
  lawyer: 'Lawyer/Attorney',
  paralegal: 'Paralegal',
  client: 'Client',
};

export const roleDescriptions: Record<UserRole, string> = {
  admin: 'Full access to all features and settings',
  lawyer: 'Manage cases, clients, and billing for assigned matters',
  paralegal: 'Support lawyers with case management and documentation',
  client: 'View case progress and communicate with legal team',
};
