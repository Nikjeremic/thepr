import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock authentication - replace with actual API call
      const mockUser: User = {
        _id: '1',
        username: email.split('@')[0],
        email,
        role: email.includes('admin') ? 'admin' : 
              email.includes('director') ? 'director' :
              email.includes('logistics') ? 'logistics' :
              email.includes('procurement') ? 'procurement' :
              email.includes('maintenance') ? 'maintenance' : 'warehouse',
        department: email.includes('admin') ? 'Administration' : 
                   email.includes('director') ? 'Management' :
                   email.includes('logistics') ? 'Logistics' :
                   email.includes('procurement') ? 'Procurement' :
                   email.includes('maintenance') ? 'Maintenance' : 'Warehouse',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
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
