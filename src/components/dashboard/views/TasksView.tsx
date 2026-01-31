import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  Calendar,
  User as UserIcon,
  Briefcase,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { SecondarySelection } from '@/pages/Dashboard';
import type { User } from '@/lib/localStorage';
import { useTasks, useMatters, useTeamMembers } from '@/hooks/useLocalStorage';
import { CreateTaskDialog } from '@/components/dashboard/dialogs/CreateTaskDialog';
import { taskPriorityColors, taskStatusColors, taskTypeLabels } from '@/types/task';
import type { Task } from '@/types/task';
import { hasPermission } from '@/types/roles';

interface TasksViewProps {
  selection: SecondarySelection;
  user: User;
}

export function TasksView({ selection, user }: TasksViewProps) {
  const { data: tasks, add: addTask, update: updateTask, remove: removeTask } = useTasks();
  const { data: matters } = useMatters();
  const { data: teamMembers } = useTeamMembers();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const canViewAllTasks = hasPermission(user.role, 'canViewAllTasks');
  const canCreateTasks = hasPermission(user.role, 'canCreateTasks');

  // Filter tasks based on user role
  let visibleTasks = tasks;
  if (!canViewAllTasks) {
    // Show only tasks assigned to user or created by user
    visibleTasks = tasks.filter(t => 
      t.assignedTo === user.id || 
      t.createdBy === user.id ||
      (user.role === 'client' && user.clientId && 
        matters.find(m => m.id === t.matterId && m.clientId === user.clientId))
    );
  }

  // Filter based on selection
  let filteredTasks = visibleTasks;
  if (selection.item === 'pending') {
    filteredTasks = visibleTasks.filter(t => t.status === 'pending');
  } else if (selection.item === 'in_progress') {
    filteredTasks = visibleTasks.filter(t => t.status === 'in_progress');
  } else if (selection.item === 'completed') {
    filteredTasks = visibleTasks.filter(t => t.status === 'completed');
  } else if (selection.item === 'my-tasks') {
    filteredTasks = visibleTasks.filter(t => t.assignedTo === user.id);
  }

  // Apply search filter
  if (searchQuery) {
    filteredTasks = filteredTasks.filter(t =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  const handleAddTask = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask({
        ...taskData,
        createdBy: user.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Omit<Task, 'id'>);
    }
    setEditingTask(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  const handleStatusChange = (taskId: string, status: Task['status']) => {
    updateTask(taskId, { 
      status, 
      updatedAt: new Date().toISOString(),
      completedAt: status === 'completed' ? new Date().toISOString() : undefined,
    });
  };

  const getMatterTitle = (matterId?: string) => {
    if (!matterId) return null;
    return matters.find(m => m.id === matterId)?.title;
  };

  const getAssigneeName = (userId?: string) => {
    if (!userId) return null;
    return teamMembers.find(m => m.id === userId)?.name;
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="text-green-500" size={16} />;
      case 'in_progress': return <Clock className="text-blue-500" size={16} />;
      case 'in_review': return <AlertCircle className="text-amber-500" size={16} />;
      default: return <Clock className="text-gray-400" size={16} />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground">
            {canViewAllTasks ? 'Manage all tasks' : 'View your assigned tasks'}
          </p>
        </div>
        {canCreateTasks && (
          <Button 
            className="bg-gradient-emerald hover:opacity-90"
            onClick={() => {
              setEditingTask(null);
              setIsDialogOpen(true);
            }}
          >
            <Plus size={18} className="mr-2" />
            New Task
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Task Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-100">
                <Clock size={20} className="text-gray-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{visibleTasks.filter(t => t.status === 'pending').length}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Clock size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{visibleTasks.filter(t => t.status === 'in_progress').length}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <AlertCircle size={20} className="text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{visibleTasks.filter(t => t.status === 'in_review').length}</p>
                <p className="text-sm text-muted-foreground">In Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <CheckCircle2 size={20} className="text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{visibleTasks.filter(t => t.status === 'completed').length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <Card key={task.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  {getStatusIcon(task.status)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-foreground">{task.title}</h3>
                      <Badge className={taskPriorityColors[task.priority]}>
                        {task.priority}
                      </Badge>
                      <Badge className={taskStatusColors[task.status]}>
                        {task.status.replace('_', ' ')}
                      </Badge>
                      {task.taskType && (
                        <Badge variant="outline">
                          {taskTypeLabels[task.taskType]}
                        </Badge>
                      )}
                    </div>
                    {task.description && (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {task.description}
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      {getMatterTitle(task.matterId) && (
                        <span className="flex items-center gap-1">
                          <Briefcase size={12} />
                          {getMatterTitle(task.matterId)}
                        </span>
                      )}
                      {getAssigneeName(task.assignedTo) && (
                        <span className="flex items-center gap-1">
                          <UserIcon size={12} />
                          {getAssigneeName(task.assignedTo)}
                        </span>
                      )}
                      {task.dueDate && (
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical size={16} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEditTask(task)}>
                      Edit Task
                    </DropdownMenuItem>
                    {task.status !== 'in_progress' && (
                      <DropdownMenuItem onClick={() => handleStatusChange(task.id, 'in_progress')}>
                        Mark In Progress
                      </DropdownMenuItem>
                    )}
                    {task.status !== 'completed' && (
                      <DropdownMenuItem onClick={() => handleStatusChange(task.id, 'completed')}>
                        Mark Complete
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem 
                      onClick={() => removeTask(task.id)}
                      className="text-destructive"
                    >
                      Delete Task
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle2 className="mx-auto text-muted-foreground mb-4" size={48} />
          <h3 className="font-medium text-lg">No tasks found</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Try adjusting your search' : 'Create your first task to get started'}
          </p>
        </div>
      )}

      <CreateTaskDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleAddTask}
        editingTask={editingTask}
        teamMembers={teamMembers}
        matters={matters}
        currentUserId={user.id}
      />
    </div>
  );
}
