import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('auth_user');
      }
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      // TODO: replace with real API call
      const fakeToken = 'demo-token';
      let derivedName = (email || '').split('@')[0] || 'User';
      try {
        const existing = localStorage.getItem('auth_user');
        if (existing) {
          const parsed = JSON.parse(existing);
          if (parsed && parsed.email === email && parsed.name) {
            derivedName = parsed.name;
          }
        }
      } catch {}
      const fakeUser = { id: 'u1', name: derivedName, email };
      localStorage.setItem('auth_token', fakeToken);
      localStorage.setItem('auth_user', JSON.stringify(fakeUser));
      setToken(fakeToken);
      setUser(fakeUser);
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      // TODO: replace with real API call
      const fakeToken = 'demo-token';
      const fakeUser = { id: 'u1', name: name || (email || '').split('@')[0] || 'User', email };
      localStorage.setItem('auth_token', fakeToken);
      localStorage.setItem('auth_user', JSON.stringify(fakeUser));
      setToken(fakeToken);
      setUser(fakeUser);
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, isAuthenticated: Boolean(token && user), login, register, logout }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};


