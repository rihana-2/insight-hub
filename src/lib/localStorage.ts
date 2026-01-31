// LocalStorage utilities and data types for LawFirm
import type { UserRole } from '@/types/roles';
import type { Task, TaskPriority, TaskStatus, TaskType } from '@/types/task';

export type { Task, TaskPriority, TaskStatus, TaskType };

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  assignedMatters?: string[]; // for lawyers/paralegals
  clientId?: string; // for client users, links to their Client record
}

export interface Matter {
  id: string;
  title: string;
  description: string;
  clientId: string;
  status: 'open' | 'in_progress' | 'closed';
  priority: 'low' | 'medium' | 'high';
  practiceArea: 'litigation' | 'corporate' | 'real_estate' | 'family' | 'criminal' | 'other';
  assignedTo: string[];
  createdAt: string;
  updatedAt: string;
  deadline?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'individual' | 'organization';
  status: 'active' | 'lead' | 'inactive';
  address?: string;
  notes?: string;
  createdAt: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'public' | 'private' | 'direct';
  members: string[];
  createdAt: string;
}

export interface Message {
  id: string;
  channelId: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
  attachments?: { name: string; type: string; url: string }[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;
  time?: string;
  type: 'hearing' | 'meeting' | 'deadline' | 'reminder';
  matterId?: string;
  clientId?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  matterId?: string;
  folderId?: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Invoice {
  id: string;
  clientId: string;
  matterId: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: string;
  createdAt: string;
}

export interface TimeEntry {
  id: string;
  matterId: string;
  userId: string;
  description: string;
  hours: number;
  rate: number;
  date: string;
  billable: boolean;
}

// Storage keys
const STORAGE_KEYS = {
  USER: 'lawfirm_user',
  USERS: 'lawfirm_users', // All users for team member lookup
  MATTERS: 'lawfirm_matters',
  CLIENTS: 'lawfirm_clients',
  CHANNELS: 'lawfirm_channels',
  MESSAGES: 'lawfirm_messages',
  EVENTS: 'lawfirm_events',
  DOCUMENTS: 'lawfirm_documents',
  INVOICES: 'lawfirm_invoices',
  TIME_ENTRIES: 'lawfirm_time_entries',
  TASKS: 'lawfirm_tasks',
} as const;

// Generic storage functions
export function getStorageItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

// User functions
export function getUser(): User | null {
  return getStorageItem<User | null>(STORAGE_KEYS.USER, null);
}

export function setUser(user: User): void {
  setStorageItem(STORAGE_KEYS.USER, user);
}

export function clearUser(): void {
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// Matters functions
export function getMatters(): Matter[] {
  return getStorageItem<Matter[]>(STORAGE_KEYS.MATTERS, getDefaultMatters());
}

export function setMatters(matters: Matter[]): void {
  setStorageItem(STORAGE_KEYS.MATTERS, matters);
}

// Clients functions
export function getClients(): Client[] {
  return getStorageItem<Client[]>(STORAGE_KEYS.CLIENTS, getDefaultClients());
}

export function setClients(clients: Client[]): void {
  setStorageItem(STORAGE_KEYS.CLIENTS, clients);
}

// Channels functions
export function getChannels(): Channel[] {
  return getStorageItem<Channel[]>(STORAGE_KEYS.CHANNELS, getDefaultChannels());
}

export function setChannels(channels: Channel[]): void {
  setStorageItem(STORAGE_KEYS.CHANNELS, channels);
}

// Messages functions
export function getMessages(): Message[] {
  return getStorageItem<Message[]>(STORAGE_KEYS.MESSAGES, getDefaultMessages());
}

export function setMessages(messages: Message[]): void {
  setStorageItem(STORAGE_KEYS.MESSAGES, messages);
}

// Events functions
export function getEvents(): CalendarEvent[] {
  return getStorageItem<CalendarEvent[]>(STORAGE_KEYS.EVENTS, getDefaultEvents());
}

export function setEvents(events: CalendarEvent[]): void {
  setStorageItem(STORAGE_KEYS.EVENTS, events);
}

// Documents functions
export function getDocuments(): Document[] {
  return getStorageItem<Document[]>(STORAGE_KEYS.DOCUMENTS, getDefaultDocuments());
}

export function setDocuments(documents: Document[]): void {
  setStorageItem(STORAGE_KEYS.DOCUMENTS, documents);
}

// Invoices functions
export function getInvoices(): Invoice[] {
  return getStorageItem<Invoice[]>(STORAGE_KEYS.INVOICES, getDefaultInvoices());
}

export function setInvoices(invoices: Invoice[]): void {
  setStorageItem(STORAGE_KEYS.INVOICES, invoices);
}

// Time entries functions
export function getTimeEntries(): TimeEntry[] {
  return getStorageItem<TimeEntry[]>(STORAGE_KEYS.TIME_ENTRIES, []);
}

export function setTimeEntries(entries: TimeEntry[]): void {
  setStorageItem(STORAGE_KEYS.TIME_ENTRIES, entries);
}

// Tasks functions
export function getTasks(): Task[] {
  return getStorageItem<Task[]>(STORAGE_KEYS.TASKS, getDefaultTasks());
}

export function setTasks(tasks: Task[]): void {
  setStorageItem(STORAGE_KEYS.TASKS, tasks);
}

// Users list functions (for team member lookup)
export function getUsers(): User[] {
  return getStorageItem<User[]>(STORAGE_KEYS.USERS, getDefaultUsers());
}

export function setUsers(users: User[]): void {
  setStorageItem(STORAGE_KEYS.USERS, users);
}

export function addUserToList(user: User): void {
  const users = getUsers();
  const existing = users.find(u => u.id === user.id);
  if (!existing) {
    setUsers([...users, user]);
  } else {
    setUsers(users.map(u => u.id === user.id ? user : u));
  }
}

// Default data
function getDefaultMatters(): Matter[] {
  return [
    {
      id: '1',
      title: 'Smith vs. Johnson - Personal Injury',
      description: 'Auto accident case, client seeking damages for injuries sustained.',
      clientId: '1',
      status: 'in_progress',
      priority: 'high',
      practiceArea: 'litigation',
      assignedTo: ['user1'],
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      deadline: '2024-03-15',
    },
    {
      id: '2',
      title: 'TechCorp Merger Agreement',
      description: 'Handling merger documentation and due diligence.',
      clientId: '2',
      status: 'open',
      priority: 'medium',
      practiceArea: 'corporate',
      assignedTo: ['user1', 'user2'],
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18',
    },
    {
      id: '3',
      title: 'Downtown Property Acquisition',
      description: 'Commercial real estate purchase for investment group.',
      clientId: '3',
      status: 'in_progress',
      priority: 'medium',
      practiceArea: 'real_estate',
      assignedTo: ['user2'],
      createdAt: '2024-01-05',
      updatedAt: '2024-01-22',
      deadline: '2024-02-28',
    },
    {
      id: '4',
      title: 'Estate Planning - Williams Family',
      description: 'Complete estate plan including trust and will.',
      clientId: '4',
      status: 'closed',
      priority: 'low',
      practiceArea: 'family',
      assignedTo: ['user1'],
      createdAt: '2023-12-01',
      updatedAt: '2024-01-10',
    },
  ];
}

function getDefaultClients(): Client[] {
  return [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      type: 'individual',
      status: 'active',
      address: '123 Main St, New York, NY 10001',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      name: 'TechCorp Industries',
      email: 'legal@techcorp.com',
      phone: '(555) 987-6543',
      type: 'organization',
      status: 'active',
      address: '500 Tech Blvd, San Francisco, CA 94105',
      createdAt: '2024-01-10',
    },
    {
      id: '3',
      name: 'Investment Group LLC',
      email: 'contact@investgroup.com',
      phone: '(555) 456-7890',
      type: 'organization',
      status: 'active',
      createdAt: '2024-01-05',
    },
    {
      id: '4',
      name: 'Sarah Williams',
      email: 'sarah.w@email.com',
      phone: '(555) 234-5678',
      type: 'individual',
      status: 'active',
      createdAt: '2023-12-01',
    },
    {
      id: '5',
      name: 'Potential Client Corp',
      email: 'info@potential.com',
      phone: '(555) 345-6789',
      type: 'organization',
      status: 'lead',
      createdAt: '2024-01-20',
    },
  ];
}

function getDefaultChannels(): Channel[] {
  return [
    { id: '1', name: 'general', type: 'public', members: ['user1', 'user2'], createdAt: '2024-01-01' },
    { id: '2', name: 'announcements', type: 'public', members: ['user1', 'user2'], createdAt: '2024-01-01' },
    { id: '3', name: 'litigation-team', type: 'private', members: ['user1'], createdAt: '2024-01-05' },
    { id: '4', name: 'corporate-deals', type: 'private', members: ['user1', 'user2'], createdAt: '2024-01-10' },
  ];
}

function getDefaultMessages(): Message[] {
  return [
    {
      id: '1',
      channelId: '1',
      userId: 'user1',
      userName: 'John Attorney',
      content: 'Welcome to the LawFirm team channel! 👋',
      timestamp: '2024-01-20T09:00:00Z',
    },
    {
      id: '2',
      channelId: '1',
      userId: 'user2',
      userName: 'Sarah Paralegal',
      content: 'Thanks! Excited to be here. The new case management system looks great.',
      timestamp: '2024-01-20T09:15:00Z',
    },
    {
      id: '3',
      channelId: '1',
      userId: 'user1',
      userName: 'John Attorney',
      content: 'Remember we have a team meeting at 3pm today to discuss the Smith case.',
      timestamp: '2024-01-20T10:30:00Z',
    },
    {
      id: '4',
      channelId: '2',
      userId: 'user1',
      userName: 'John Attorney',
      content: '📢 New office policy: All case files must be uploaded to the document system within 24 hours.',
      timestamp: '2024-01-19T14:00:00Z',
    },
  ];
}

function getDefaultEvents(): CalendarEvent[] {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return [
    {
      id: '1',
      title: 'Smith vs. Johnson Hearing',
      description: 'Motion hearing at downtown courthouse',
      date: tomorrow.toISOString().split('T')[0],
      time: '09:00',
      type: 'hearing',
      matterId: '1',
    },
    {
      id: '2',
      title: 'TechCorp Board Meeting',
      description: 'Discuss merger terms with board members',
      date: nextWeek.toISOString().split('T')[0],
      time: '14:00',
      type: 'meeting',
      matterId: '2',
      clientId: '2',
    },
    {
      id: '3',
      title: 'Filing Deadline - Property Documents',
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type: 'deadline',
      matterId: '3',
    },
  ];
}

function getDefaultDocuments(): Document[] {
  return [
    {
      id: '1',
      name: 'Complaint.pdf',
      type: 'pdf',
      size: '2.4 MB',
      matterId: '1',
      uploadedAt: '2024-01-15',
      uploadedBy: 'user1',
    },
    {
      id: '2',
      name: 'Medical Records.pdf',
      type: 'pdf',
      size: '15.2 MB',
      matterId: '1',
      uploadedAt: '2024-01-16',
      uploadedBy: 'user1',
    },
    {
      id: '3',
      name: 'Merger Agreement Draft.docx',
      type: 'docx',
      size: '1.1 MB',
      matterId: '2',
      uploadedAt: '2024-01-12',
      uploadedBy: 'user2',
    },
    {
      id: '4',
      name: 'Due Diligence Checklist.xlsx',
      type: 'xlsx',
      size: '520 KB',
      matterId: '2',
      uploadedAt: '2024-01-14',
      uploadedBy: 'user1',
    },
    {
      id: '5',
      name: 'Property Survey.pdf',
      type: 'pdf',
      size: '8.7 MB',
      matterId: '3',
      uploadedAt: '2024-01-08',
      uploadedBy: 'user2',
    },
  ];
}

function getDefaultInvoices(): Invoice[] {
  return [
    {
      id: '1',
      clientId: '1',
      matterId: '1',
      amount: 5000,
      status: 'sent',
      dueDate: '2024-02-15',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      clientId: '2',
      matterId: '2',
      amount: 15000,
      status: 'paid',
      dueDate: '2024-01-30',
      createdAt: '2024-01-10',
    },
    {
      id: '3',
      clientId: '3',
      matterId: '3',
      amount: 7500,
      status: 'draft',
      dueDate: '2024-02-28',
      createdAt: '2024-01-20',
    },
    {
      id: '4',
      clientId: '4',
      matterId: '4',
      amount: 3000,
      status: 'paid',
      dueDate: '2024-01-15',
      createdAt: '2024-01-01',
    },
  ];
}

// Default users (team members)
function getDefaultUsers(): User[] {
  return [
    {
      id: 'admin1',
      email: 'admin@lawfirm.com',
      name: 'Admin Manager',
      role: 'admin',
    },
    {
      id: 'lawyer1',
      email: 'john.attorney@lawfirm.com',
      name: 'John Attorney',
      role: 'lawyer',
      assignedMatters: ['1', '2', '4'],
    },
    {
      id: 'lawyer2',
      email: 'sarah.counsel@lawfirm.com',
      name: 'Sarah Counsel',
      role: 'lawyer',
      assignedMatters: ['2', '3'],
    },
    {
      id: 'paralegal1',
      email: 'mike.paralegal@lawfirm.com',
      name: 'Mike Paralegal',
      role: 'paralegal',
      assignedMatters: ['1', '2'],
    },
    {
      id: 'client1',
      email: 'john.smith@email.com',
      name: 'John Smith',
      role: 'client',
      clientId: '1',
    },
  ];
}

// Default tasks
function getDefaultTasks(): Task[] {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  return [
    {
      id: 'task1',
      title: 'Draft Motion for Summary Judgment',
      description: 'Prepare initial draft of motion for the Smith case',
      taskType: 'drafting',
      priority: 'high',
      status: 'in_progress',
      dueDate: tomorrow.toISOString().split('T')[0],
      timeEstimate: 240,
      assignedTo: 'lawyer1',
      matterId: '1',
      createdBy: 'admin1',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
    {
      id: 'task2',
      title: 'Research Case Precedents',
      description: 'Research similar personal injury cases in NY jurisdiction',
      taskType: 'research',
      priority: 'normal',
      status: 'pending',
      dueDate: nextWeek.toISOString().split('T')[0],
      timeEstimate: 180,
      assignedTo: 'paralegal1',
      matterId: '1',
      createdBy: 'lawyer1',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
    {
      id: 'task3',
      title: 'Review Merger Documents',
      description: 'Review due diligence documents for TechCorp merger',
      taskType: 'review',
      priority: 'high',
      status: 'in_review',
      dueDate: tomorrow.toISOString().split('T')[0],
      timeEstimate: 120,
      assignedTo: 'lawyer2',
      matterId: '2',
      createdBy: 'admin1',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
    {
      id: 'task4',
      title: 'Client Meeting Preparation',
      description: 'Prepare documents for upcoming client meeting',
      taskType: 'client_meeting',
      priority: 'urgent',
      status: 'pending',
      dueDate: today.toISOString().split('T')[0],
      timeEstimate: 60,
      assignedTo: 'lawyer1',
      matterId: '2',
      createdBy: 'lawyer1',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
    {
      id: 'task5',
      title: 'File Property Documents',
      description: 'Submit property acquisition documents to county clerk',
      taskType: 'filing',
      priority: 'high',
      status: 'pending',
      dueDate: nextWeek.toISOString().split('T')[0],
      timeEstimate: 90,
      assignedTo: 'paralegal1',
      matterId: '3',
      createdBy: 'lawyer2',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
  ];
}

// Generate unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
