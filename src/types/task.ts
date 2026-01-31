// Task types for LawFirm task management

export type TaskPriority = 'low' | 'normal' | 'high' | 'urgent';
export type TaskStatus = 'pending' | 'in_progress' | 'in_review' | 'completed';
export type TaskType = 
  | 'drafting' 
  | 'research' 
  | 'court_appearance' 
  | 'client_meeting' 
  | 'filing' 
  | 'review' 
  | 'administrative'
  | 'other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  taskType?: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string;
  timeEstimate?: number; // in minutes
  assignedTo?: string; // user id
  matterId?: string;
  createdBy: string; // user id
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  emailReminder?: boolean;
  popupReminder?: boolean;
  reminderTime?: string; // minutes before due date
  isPrivate?: boolean;
}

export interface TaskFormData {
  title: string;
  description?: string;
  taskType?: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string;
  timeEstimate?: number;
  assignedTo?: string;
  matterId?: string;
  emailReminder?: boolean;
  popupReminder?: boolean;
  reminderTime?: string;
  isPrivate?: boolean;
}

export const taskTypeLabels: Record<TaskType, string> = {
  drafting: 'Drafting',
  research: 'Research',
  court_appearance: 'Court Appearance',
  client_meeting: 'Client Meeting',
  filing: 'Filing',
  review: 'Review',
  administrative: 'Administrative',
  other: 'Other',
};

export const taskPriorityColors: Record<TaskPriority, string> = {
  low: 'bg-gray-100 text-gray-700',
  normal: 'bg-blue-100 text-blue-700',
  high: 'bg-amber-100 text-amber-700',
  urgent: 'bg-red-100 text-red-700',
};

export const taskStatusColors: Record<TaskStatus, string> = {
  pending: 'bg-gray-100 text-gray-700',
  in_progress: 'bg-blue-100 text-blue-700',
  in_review: 'bg-amber-100 text-amber-700',
  completed: 'bg-green-100 text-green-700',
};
