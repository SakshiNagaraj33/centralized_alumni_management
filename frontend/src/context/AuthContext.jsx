import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const login = async (email, password) => {
    const data = await apiRequest('/api/auth/login', { method: 'POST', body: { email, password } });
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await apiRequest('/api/auth/register', { method: 'POST', body: payload });
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  // Refresh contribution units for alumni (via /api/contribution/me)
  const refreshContribution = async () => {
    if (!token || !user || user.role !== 'alumni') return null;
    const data = await apiRequest('/api/contribution/me');
    setUser((u) => ({ ...u, contributionUnits: data.contributionUnits }));
    return data;
  };

  const value = useMemo(
    () => ({ token, user, setUser, login, register, logout, refreshContribution }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};


