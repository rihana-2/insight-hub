import { useState, useEffect, useCallback } from 'react';
import { User, getUser, setUser as saveUser, clearUser } from '@/lib/localStorage';
import type { UserRole } from '@/types/roles';

export function useAuth() {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = getUser();
    setUserState(storedUser);
    setIsLoading(false);
  }, []);

  const login = useCallback((email: string, password: string, name?: string, role?: UserRole) => {
    // Simple mock authentication
    const newUser: User = {
      id: 'user_' + Date.now().toString(36),
      email,
      name: name || email.split('@')[0],
      role: role || 'lawyer',
      avatar: undefined,
      assignedMatters: role === 'lawyer' || role === 'paralegal' ? ['1', '2', '3'] : undefined,
    };
    saveUser(newUser);
    setUserState(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    clearUser();
    setUserState(null);
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      saveUser(updatedUser);
      setUserState(updatedUser);
    }
  }, [user]);

  const isAuthenticated = !!user;

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };
}
