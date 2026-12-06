import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService, getStoredUsers } from '../firebase/authService';
import { ROLES } from '../constants/roles';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = authService.getCurrentUser();
    if (stored) {
      setCurrentUser(stored);
    } else {
      // Default to Principal user for initial exploration
      const users = getStoredUsers();
      const principal = users.find(u => u.role === ROLES.PRINCIPAL) || users[0];
      setCurrentUser(principal);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, expectedRole) => {
    setLoading(true);
    try {
      const user = await authService.login(email, password, expectedRole);
      setCurrentUser(user);
      return user;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    setCurrentUser(null);
  };

  const switchRole = (newRole) => {
    const users = getStoredUsers();
    const targetUser = users.find(u => u.role === newRole);
    if (targetUser) {
      localStorage.setItem('smart_school_auth_user', JSON.stringify(targetUser));
      setCurrentUser(targetUser);
    }
  };

  const value = {
    currentUser,
    role: currentUser?.role || ROLES.PRINCIPAL,
    isPrincipal: currentUser?.role === ROLES.PRINCIPAL,
    isTeacher: currentUser?.role === ROLES.TEACHER,
    loading,
    login,
    logout,
    switchRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

