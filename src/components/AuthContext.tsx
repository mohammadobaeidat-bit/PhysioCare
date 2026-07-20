import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/src/services/authService';

interface AuthContextType {
  user: any | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email?: string, password?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    if (currentUser) {
      setIsAdmin(currentUser.role === 'admin' || currentUser.role === 'doctor');
    }
    setLoading(false);
  }, []);

  const login = async (email?: string, password?: string) => {
    const loggedInUser = await authService.login(email, password);
    setUser(loggedInUser);
    setIsAdmin(loggedInUser.role === 'admin' || loggedInUser.role === 'doctor');
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
