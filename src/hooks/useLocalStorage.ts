import { useState, useCallback, useEffect } from 'react';
import {
  Matter, Client, Channel, Message, CalendarEvent, Document, Invoice, TimeEntry, Task, User,
  getMatters, setMatters,
  getClients, setClients,
  getChannels, setChannels,
  getMessages, setMessages,
  getEvents, setEvents,
  getDocuments, setDocuments,
  getInvoices, setInvoices,
  getTimeEntries, setTimeEntries,
  getTasks, setTasks,
  getUsers, setUsers,
  generateId,
} from '@/lib/localStorage';

// Generic hook for localStorage data
function useStorageData<T extends { id: string }>(
  getter: () => T[],
  setter: (data: T[]) => void
) {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    setData(getter());
  }, []);

  const add = useCallback((item: Omit<T, 'id'>) => {
    const newItem = { ...item, id: generateId() } as T;
    const updated = [...data, newItem];
    setter(updated);
    setData(updated);
    return newItem;
  }, [data, setter]);

  const update = useCallback((id: string, updates: Partial<T>) => {
    const updated = data.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    setter(updated);
    setData(updated);
  }, [data, setter]);

  const remove = useCallback((id: string) => {
    const updated = data.filter(item => item.id !== id);
    setter(updated);
    setData(updated);
  }, [data, setter]);

  const getById = useCallback((id: string) => {
    return data.find(item => item.id === id);
  }, [data]);

  const refresh = useCallback(() => {
    setData(getter());
  }, [getter]);

  return { data, add, update, remove, getById, setData, refresh };
}

// Matters hook
export function useMatters() {
  return useStorageData<Matter>(getMatters, setMatters);
}

// Clients hook
export function useClients() {
  return useStorageData<Client>(getClients, setClients);
}

// Channels hook
export function useChannels() {
  return useStorageData<Channel>(getChannels, setChannels);
}

// Messages hook
export function useMessages() {
  const base = useStorageData<Message>(getMessages, setMessages);
  
  const getByChannel = useCallback((channelId: string) => {
    return base.data.filter(msg => msg.channelId === channelId);
  }, [base.data]);

  return { ...base, getByChannel };
}

// Calendar events hook
export function useCalendarEvents() {
  return useStorageData<CalendarEvent>(getEvents, setEvents);
}

// Documents hook
export function useDocuments() {
  const base = useStorageData<Document>(getDocuments, setDocuments);
  
  const getByMatter = useCallback((matterId: string) => {
    return base.data.filter(doc => doc.matterId === matterId);
  }, [base.data]);

  return { ...base, getByMatter };
}

// Invoices hook
export function useInvoices() {
  const base = useStorageData<Invoice>(getInvoices, setInvoices);
  
  const getByClient = useCallback((clientId: string) => {
    return base.data.filter(inv => inv.clientId === clientId);
  }, [base.data]);

  const getByMatter = useCallback((matterId: string) => {
    return base.data.filter(inv => inv.matterId === matterId);
  }, [base.data]);

  return { ...base, getByClient, getByMatter };
}

// Time entries hook
export function useTimeEntries() {
  const base = useStorageData<TimeEntry>(getTimeEntries, setTimeEntries);
  
  const getByMatter = useCallback((matterId: string) => {
    return base.data.filter(entry => entry.matterId === matterId);
  }, [base.data]);

  return { ...base, getByMatter };
}

// Tasks hook
export function useTasks() {
  const base = useStorageData<Task>(getTasks, setTasks);
  
  const getByMatter = useCallback((matterId: string) => {
    return base.data.filter(task => task.matterId === matterId);
  }, [base.data]);

  const getByAssignee = useCallback((userId: string) => {
    return base.data.filter(task => task.assignedTo === userId);
  }, [base.data]);

  const getByStatus = useCallback((status: Task['status']) => {
    return base.data.filter(task => task.status === status);
  }, [base.data]);

  const getByCreator = useCallback((userId: string) => {
    return base.data.filter(task => task.createdBy === userId);
  }, [base.data]);

  return { ...base, getByMatter, getByAssignee, getByStatus, getByCreator };
}

// Users/Team members hook
export function useTeamMembers() {
  return useStorageData<User>(getUsers, setUsers);
}
