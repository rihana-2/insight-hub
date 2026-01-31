import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Task, TaskPriority, TaskStatus, TaskType } from '@/types/task';
import { taskTypeLabels } from '@/types/task';
import type { User, Matter } from '@/lib/localStorage';

interface CreateTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (task: Partial<Task>) => void;
  editingTask?: Task | null;
  teamMembers: User[];
  matters: Matter[];
  currentUserId: string;
}

const taskTypes: { value: TaskType; label: string }[] = [
  { value: 'drafting', label: 'Drafting' },
  { value: 'research', label: 'Research' },
  { value: 'court_appearance', label: 'Court Appearance' },
  { value: 'client_meeting', label: 'Client Meeting' },
  { value: 'filing', label: 'Filing' },
  { value: 'review', label: 'Review' },
  { value: 'administrative', label: 'Administrative' },
  { value: 'other', label: 'Other' },
];

const priorities: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-gray-500' },
  { value: 'normal', label: 'Normal', color: 'bg-blue-500' },
  { value: 'high', label: 'High', color: 'bg-amber-500' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-500' },
];

const statuses: { value: TaskStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'in_review', label: 'In Review' },
  { value: 'completed', label: 'Completed' },
];

export function CreateTaskDialog({ 
  open, 
  onOpenChange, 
  onSubmit,
  editingTask,
  teamMembers,
  matters,
  currentUserId,
}: CreateTaskDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [taskType, setTaskType] = useState<TaskType | undefined>();
  const [priority, setPriority] = useState<TaskPriority>('normal');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [timeEstimate, setTimeEstimate] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [matterId, setMatterId] = useState('');
  const [emailReminder, setEmailReminder] = useState(false);
  const [popupReminder, setPopupReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  // Reset form when editingTask changes
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setTaskType(editingTask.taskType);
      setPriority(editingTask.priority || 'normal');
      setStatus(editingTask.status || 'pending');
      setDueDate(editingTask.dueDate ? new Date(editingTask.dueDate) : undefined);
      setTimeEstimate(editingTask.timeEstimate ? String(editingTask.timeEstimate) : '');
      setAssignedTo(editingTask.assignedTo || '');
      setMatterId(editingTask.matterId || '');
      setEmailReminder(editingTask.emailReminder || false);
      setPopupReminder(editingTask.popupReminder || false);
      setReminderTime(editingTask.reminderTime || '');
      setIsPrivate(editingTask.isPrivate || false);
    } else {
      resetForm();
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date().toISOString();
    onSubmit({
      id: editingTask?.id,
      title,
      description,
      taskType,
      priority,
      status,
      dueDate: dueDate?.toISOString().split('T')[0],
      timeEstimate: timeEstimate ? parseInt(timeEstimate) : undefined,
      assignedTo: assignedTo || undefined,
      matterId: matterId || undefined,
      emailReminder,
      popupReminder,
      reminderTime: reminderTime || undefined,
      isPrivate,
      createdBy: editingTask?.createdBy || currentUserId,
      createdAt: editingTask?.createdAt || now,
      updatedAt: now,
    });

    if (!editingTask) {
      resetForm();
    }
    onOpenChange(false);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setTaskType(undefined);
    setPriority('normal');
    setStatus('pending');
    setDueDate(undefined);
    setTimeEstimate('');
    setAssignedTo('');
    setMatterId('');
    setEmailReminder(false);
    setPopupReminder(false);
    setReminderTime('');
    setIsPrivate(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</DialogTitle>
          <DialogDescription>
            {editingTask 
              ? 'Update the task details below.' 
              : 'Add a new task with all the details.'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Task Name */}
          <div className="space-y-2">
            <Label htmlFor="title">Task Name *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task name..."
              className="text-lg"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter task description..."
                  rows={4}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Assign to</Label>
                <Select value={assignedTo} onValueChange={setAssignedTo}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    {teamMembers.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                            {member.name.charAt(0)}
                          </div>
                          <span>{member.name}</span>
                          <span className="text-muted-foreground text-xs">({member.role})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Matter</Label>
                <Select value={matterId} onValueChange={setMatterId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select matter" />
                  </SelectTrigger>
                  <SelectContent>
                    {matters.map((matter) => (
                      <SelectItem key={matter.id} value={matter.id}>
                        {matter.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={priority} onValueChange={(v) => setPriority(v as TaskPriority)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        <div className="flex items-center gap-2">
                          <div className={`h-3 w-3 rounded-full ${p.color}`} />
                          <span>{p.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Task Type</Label>
                <Select value={taskType} onValueChange={(v) => setTaskType(v as TaskType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {taskTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={(v) => setStatus(v as TaskStatus)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Time Estimate (minutes)</Label>
                <Input
                  type="number"
                  value={timeEstimate}
                  onChange={(e) => setTimeEstimate(e.target.value)}
                  placeholder="e.g., 60"
                  min="0"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !dueDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dueDate ? format(dueDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dueDate}
                      onSelect={setDueDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          
          {/* Reminders Section */}
          <div className="space-y-4 pt-4 border-t">
            <Label className="text-base">Reminders</Label>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-reminder" className="text-sm font-medium">
                  Via Email
                </Label>
                <p className="text-sm text-muted-foreground">
                  Send email reminder before due date
                </p>
              </div>
              <Switch
                id="email-reminder"
                checked={emailReminder}
                onCheckedChange={setEmailReminder}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="popup-reminder" className="text-sm font-medium">
                  Via Popup
                </Label>
                <p className="text-sm text-muted-foreground">
                  Show popup notification before due date
                </p>
              </div>
              <Switch
                id="popup-reminder"
                checked={popupReminder}
                onCheckedChange={setPopupReminder}
              />
            </div>
            
            {(emailReminder || popupReminder) && (
              <div className="space-y-2 pl-4">
                <Label className="text-sm">Reminder Time</Label>
                <Select value={reminderTime} onValueChange={setReminderTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reminder time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes before</SelectItem>
                    <SelectItem value="30">30 minutes before</SelectItem>
                    <SelectItem value="60">1 hour before</SelectItem>
                    <SelectItem value="1440">1 day before</SelectItem>
                    <SelectItem value="2880">2 days before</SelectItem>
                    <SelectItem value="10080">1 week before</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          
          {/* Private Task Toggle */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="space-y-0.5">
              <Label htmlFor="private-task" className="text-base font-medium">
                Private Task
              </Label>
              <p className="text-sm text-muted-foreground">
                Only you and assigned person can see this task
              </p>
            </div>
            <Switch
              id="private-task"
              checked={isPrivate}
              onCheckedChange={setIsPrivate}
            />
          </div>
          
          <DialogFooter className="pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingTask ? 'Update Task' : 'Create Task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
