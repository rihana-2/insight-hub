import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Briefcase,
  Calendar,
  User as UserIcon,
  AlertCircle,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import { useMatters, useClients } from '@/hooks/useLocalStorage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import type { User } from '@/lib/localStorage';
import { hasPermission } from '@/types/roles';
import { useTeamMembers } from '@/hooks/useLocalStorage';
import { CreateMatterDialog } from '@/components/dashboard/dialogs/CreateMatterDialog';

interface MattersViewProps {
  selection: SecondarySelection;
  user: User;
}

export function MattersView({ selection, user }: MattersViewProps) {
  const { data: matters, add: addMatter, update: updateMatter, remove: removeMatter } = useMatters();
  const { data: clients } = useClients();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newMatter, setNewMatter] = useState({
    title: '',
    description: '',
    clientId: '',
    practiceArea: 'litigation' as const,
    priority: 'medium' as const,
  });

  // Filter matters based on selection
  let filteredMatters = matters;
  if (selection.item === 'active') {
    filteredMatters = matters.filter(m => m.status !== 'closed');
  } else if (selection.item === 'closed') {
    filteredMatters = matters.filter(m => m.status === 'closed');
  } else if (selection.subItem) {
    if (['litigation', 'corporate', 'real_estate', 'family'].includes(selection.subItem)) {
      filteredMatters = matters.filter(m => m.practiceArea === selection.subItem);
    } else if (selection.subItem === 'high-priority') {
      filteredMatters = matters.filter(m => m.priority === 'high');
    } else if (selection.subItem === 'deadline-soon') {
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      filteredMatters = matters.filter(m => m.deadline && new Date(m.deadline) <= nextWeek);
    }
  }

  // Apply search filter
  if (searchQuery) {
    filteredMatters = filteredMatters.filter(m =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const handleAddMatter = () => {
    addMatter({
      ...newMatter,
      status: 'open',
      assignedTo: ['user1'],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    });
    setNewMatter({
      title: '',
      description: '',
      clientId: '',
      practiceArea: 'litigation',
      priority: 'medium',
    });
    setIsDialogOpen(false);
  };

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client?.name || 'Unknown Client';
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-700',
    medium: 'bg-amber-100 text-amber-700',
    high: 'bg-red-100 text-red-700',
  };

  const statusColors = {
    open: 'bg-blue-100 text-blue-700',
    in_progress: 'bg-amber-100 text-amber-700',
    closed: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Matters</h1>
          <p className="text-muted-foreground">
            Manage your cases and legal matters
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-emerald hover:opacity-90">
              <Plus size={18} className="mr-2" />
              New Matter
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Matter</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Matter title..."
                  value={newMatter.title}
                  onChange={(e) => setNewMatter({ ...newMatter, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description..."
                  value={newMatter.description}
                  onChange={(e) => setNewMatter({ ...newMatter, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Client</Label>
                  <Select
                    value={newMatter.clientId}
                    onValueChange={(v) => setNewMatter({ ...newMatter, clientId: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select client" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map(c => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Practice Area</Label>
                  <Select
                    value={newMatter.practiceArea}
                    onValueChange={(v: any) => setNewMatter({ ...newMatter, practiceArea: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="litigation">Litigation</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                      <SelectItem value="real_estate">Real Estate</SelectItem>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="criminal">Criminal</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select
                  value={newMatter.priority}
                  onValueChange={(v: any) => setNewMatter({ ...newMatter, priority: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddMatter} className="w-full">
                Create Matter
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search matters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter size={18} />
        </Button>
      </div>

      {/* Matters Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredMatters.map((matter) => (
          <Card key={matter.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-base line-clamp-1">{matter.title}</CardTitle>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {matter.description}
                  </p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge className={priorityColors[matter.priority]}>
                  {matter.priority}
                </Badge>
                <Badge className={statusColors[matter.status]}>
                  {matter.status.replace('_', ' ')}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {matter.practiceArea.replace('_', ' ')}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <UserIcon size={14} />
                  <span>{getClientName(matter.clientId)}</span>
                </div>
              </div>
              {matter.deadline && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar size={14} />
                  <span>Due: {new Date(matter.deadline).toLocaleDateString()}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMatters.length === 0 && (
        <div className="text-center py-12">
          <Briefcase className="mx-auto text-muted-foreground mb-4" size={48} />
          <h3 className="font-medium text-lg">No matters found</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Try adjusting your search' : 'Create your first matter to get started'}
          </p>
        </div>
      )}
    </div>
  );
}
