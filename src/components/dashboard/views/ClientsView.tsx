import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  MoreVertical,
  Users,
  Building,
  User as UserIcon,
  Mail,
  Phone,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import { useClients } from '@/hooks/useLocalStorage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import type { User } from '@/lib/localStorage';
import { hasPermission } from '@/types/roles';

interface ClientsViewProps {
  selection: SecondarySelection;
  user: User;
}

export function ClientsView({ selection, user }: ClientsViewProps) {
  const { data: clients, add: addClient, update: updateClient, remove: removeClient } = useClients();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'individual' as 'individual' | 'organization',
    status: 'active' as 'active' | 'lead' | 'inactive',
  });

  // Filter clients based on selection
  let filteredClients = clients;
  if (selection.item === 'leads') {
    filteredClients = clients.filter(c => c.status === 'lead');
  } else if (selection.item === 'organizations') {
    filteredClients = clients.filter(c => c.type === 'organization');
  } else if (selection.item === 'individuals') {
    filteredClients = clients.filter(c => c.type === 'individual');
  }

  // Apply search filter
  if (searchQuery) {
    filteredClients = filteredClients.filter(c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const handleAddClient = () => {
    addClient({
      ...newClient,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setNewClient({
      name: '',
      email: '',
      phone: '',
      type: 'individual',
      status: 'active',
    });
    setIsDialogOpen(false);
  };

  const statusColors = {
    active: 'bg-green-100 text-green-700',
    lead: 'bg-blue-100 text-blue-700',
    inactive: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Clients</h1>
          <p className="text-muted-foreground">
            Manage your client relationships
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-emerald hover:opacity-90">
              <Plus size={18} className="mr-2" />
              New Client
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Client</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Client name..."
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={newClient.email}
                  onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  placeholder="(555) 123-4567"
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={newClient.type}
                    onValueChange={(v: any) => setNewClient({ ...newClient, type: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="organization">Organization</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={newClient.status}
                    onValueChange={(v: any) => setNewClient({ ...newClient, status: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="lead">Lead</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleAddClient} className="w-full">
                Add Client
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Clients Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map((client) => (
          <Card key={client.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    client.type === 'organization' ? 'bg-blue-100' : 'bg-primary/10'
                  }`}>
                    {client.type === 'organization' ? (
                      <Building className="text-blue-600" size={20} />
                    ) : (
                      <UserIcon className="text-primary" size={20} />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-base">{client.name}</CardTitle>
                    <p className="text-sm text-muted-foreground capitalize">{client.type}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Badge className={statusColors[client.status]}>
                {client.status}
              </Badge>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail size={14} />
                  <span>{client.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} />
                  <span>{client.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <Users className="mx-auto text-muted-foreground mb-4" size={48} />
          <h3 className="font-medium text-lg">No clients found</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Try adjusting your search' : 'Add your first client to get started'}
          </p>
        </div>
      )}
    </div>
  );
}
