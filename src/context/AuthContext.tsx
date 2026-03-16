import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (data: { firstName: string; lastName: string; email: string; password: string }) => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, _password: string): boolean => {
    setUser({
      firstName: 'Marko',
      lastName: 'Marković',
      email,
      phone: '+387 61 123 456',
    });
    return true;
  }, []);

  const register = useCallback((data: { firstName: string; lastName: string; email: string; password: string }) => {
    setUser({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: '',
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : prev);
  }, []);

  const value = useMemo(() => ({
    user, login, logout, register, updateProfile,
  }), [user, login, logout, register, updateProfile]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
