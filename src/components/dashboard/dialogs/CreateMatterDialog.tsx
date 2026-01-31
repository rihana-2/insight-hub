import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
import { CalendarIcon, Save } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Matter, Client, User } from '@/lib/localStorage';

interface CreateMatterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (matter: Partial<Matter>) => void;
  editingMatter?: Matter | null;
  clients: Client[];
  teamMembers: User[];
}

const practiceAreas = [
  { value: 'litigation', label: 'Litigation' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'family', label: 'Family Law' },
  { value: 'criminal', label: 'Criminal Defense' },
  { value: 'immigration', label: 'Immigration' },
  { value: 'intellectual_property', label: 'Intellectual Property' },
  { value: 'employment', label: 'Employment Law' },
  { value: 'bankruptcy', label: 'Bankruptcy' },
  { value: 'other', label: 'Other' },
];

const statuses = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' },
];

const priorities = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export function CreateMatterDialog({ 
  open, 
  onOpenChange, 
  onSubmit,
  editingMatter,
  clients,
  teamMembers,
}: CreateMatterDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [clientId, setClientId] = useState('');
  const [practiceArea, setPracticeArea] = useState<Matter['practiceArea']>('litigation');
  const [status, setStatus] = useState<Matter['status']>('open');
  const [priority, setPriority] = useState<Matter['priority']>('medium');
  const [deadline, setDeadline] = useState<Date | undefined>();
  const [assignedTo, setAssignedTo] = useState<string[]>([]);

  useEffect(() => {
    if (editingMatter) {
      setTitle(editingMatter.title || '');
      setDescription(editingMatter.description || '');
      setClientId(editingMatter.clientId || '');
      setPracticeArea(editingMatter.practiceArea || 'litigation');
      setStatus(editingMatter.status || 'open');
      setPriority(editingMatter.priority || 'medium');
      setDeadline(editingMatter.deadline ? new Date(editingMatter.deadline) : undefined);
      setAssignedTo(editingMatter.assignedTo || []);
    } else {
      resetForm();
    }
  }, [editingMatter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date().toISOString().split('T')[0];
    onSubmit({
      id: editingMatter?.id,
      title,
      description,
      clientId,
      practiceArea,
      status,
      priority,
      deadline: deadline?.toISOString().split('T')[0],
      assignedTo: assignedTo.length > 0 ? assignedTo : ['user1'],
      createdAt: editingMatter?.createdAt || now,
      updatedAt: now,
    });

    if (!editingMatter) {
      resetForm();
    }
    onOpenChange(false);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setClientId('');
    setPracticeArea('litigation');
    setStatus('open');
    setPriority('medium');
    setDeadline(undefined);
    setAssignedTo([]);
  };

  const lawyers = teamMembers.filter(m => m.role === 'lawyer' || m.role === 'admin');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingMatter ? 'Edit Matter' : 'Create New Matter'}</DialogTitle>
          <DialogDescription>
            {editingMatter 
              ? 'Update the matter details below.' 
              : 'Enter the details for this new case/matter.'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="title">Case Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Smith vs. Johnson Corp"
                required
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the case details..."
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Client *</Label>
              <Select value={clientId} onValueChange={setClientId} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Practice Area *</Label>
              <Select value={practiceArea} onValueChange={(v) => setPracticeArea(v as Matter['practiceArea'])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {practiceAreas.map((area) => (
                    <SelectItem key={area.value} value={area.value}>
                      {area.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as Matter['status'])}>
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
              <Label>Priority</Label>
              <Select value={priority} onValueChange={(v) => setPriority(v as Matter['priority'])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Assigned Lawyer</Label>
              <Select 
                value={assignedTo[0] || ''} 
                onValueChange={(v) => setAssignedTo([v])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select lawyer" />
                </SelectTrigger>
                <SelectContent>
                  {lawyers.map((lawyer) => (
                    <SelectItem key={lawyer.id} value={lawyer.id}>
                      {lawyer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Deadline</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !deadline && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {deadline ? format(deadline, "PPP") : "Select deadline"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={deadline}
                    onSelect={setDeadline}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              {editingMatter ? 'Update Matter' : 'Create Matter'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
