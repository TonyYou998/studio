
'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '@/lib/types';
import { adminUser, regularUser, tellerUser, managerUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // On initial load, try to get user from session storage
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    let userToLogin;
    const lowerCaseEmail = email.toLowerCase();
    
    if (lowerCaseEmail === 'admin') {
        userToLogin = { ...adminUser, email: 'admin' };
    } else if (lowerCaseEmail === 'teller') {
        userToLogin = { ...tellerUser, email: 'teller' };
    } else if (lowerCaseEmail === 'manager') {
        userToLogin = { ...managerUser, email: 'manager' };
    } else {
        userToLogin = { ...regularUser, email: email || regularUser.email };
    }
    setUser(userToLogin);
    sessionStorage.setItem('user', JSON.stringify(userToLogin));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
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
