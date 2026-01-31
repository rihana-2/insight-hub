import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  DollarSign,
  Receipt,
  TrendingUp,
  Clock,
  MoreVertical,
  Send,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import { useInvoices, useClients, useMatters } from '@/hooks/useLocalStorage';

import type { User } from '@/lib/localStorage';
import { hasPermission } from '@/types/roles';

interface BillingViewProps {
  selection: SecondarySelection;
  user: User;
}

export function BillingView({ selection, user }: BillingViewProps) {
  const { data: invoices } = useInvoices();
  const { data: clients } = useClients();
  const { data: matters } = useMatters();

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client?.name || 'Unknown';
  };

  const getMatterTitle = (matterId: string) => {
    const matter = matters.find(m => m.id === matterId);
    return matter?.title || 'Unknown';
  };

  const totalRevenue = invoices.reduce((sum, i) => sum + i.amount, 0);
  const paidAmount = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);
  const pendingAmount = invoices.filter(i => i.status === 'sent').reduce((sum, i) => sum + i.amount, 0);
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((sum, i) => sum + i.amount, 0);

  const stats = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-primary' },
    { label: 'Paid', value: `$${paidAmount.toLocaleString()}`, icon: TrendingUp, color: 'text-green-500' },
    { label: 'Pending', value: `$${pendingAmount.toLocaleString()}`, icon: Clock, color: 'text-amber-500' },
    { label: 'Overdue', value: `$${overdueAmount.toLocaleString()}`, icon: Receipt, color: 'text-red-500' },
  ];

  const statusColors = {
    draft: 'bg-gray-100 text-gray-700',
    sent: 'bg-blue-100 text-blue-700',
    paid: 'bg-green-100 text-green-700',
    overdue: 'bg-red-100 text-red-700',
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Billing</h1>
          <p className="text-muted-foreground">
            Manage invoices and track payments
          </p>
        </div>
        <Button className="bg-gradient-emerald hover:opacity-90">
          <Plus size={18} className="mr-2" />
          New Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-4 font-medium text-muted-foreground">Invoice #</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Client</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Matter</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Due Date</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="p-4 font-medium">INV-{invoice.id.padStart(4, '0')}</td>
                    <td className="p-4 text-muted-foreground">{getClientName(invoice.clientId)}</td>
                    <td className="p-4 text-muted-foreground truncate max-w-[200px]">
                      {getMatterTitle(invoice.matterId)}
                    </td>
                    <td className="p-4 font-medium">${invoice.amount.toLocaleString()}</td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(invoice.dueDate).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <Badge className={statusColors[invoice.status]}>
                        {invoice.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        {invoice.status === 'draft' && (
                          <Button variant="ghost" size="sm">
                            <Send size={14} className="mr-1" />
                            Send
                          </Button>
                        )}
                        <Button variant="ghost" size="icon">
                          <MoreVertical size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
