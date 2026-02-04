import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { loginParent, logout as apiLogout, registerParent } from '../api/auth.api';
import { setAccessToken } from '../api/axios';

export type AuthState = {
  accessToken: string | null;
  parentId: string | null;
  status: 'idle' | 'loading' | 'authenticated';
};

type AuthContextValue = {
  auth: AuthState;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: {
    email: string;
    password: string;
    fullName: string;
    country: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>({
    accessToken: null,
    parentId: null,
    status: 'idle'
  });

  useEffect(() => {
    const refreshSession = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1'}/auth/refresh`,
          { method: 'POST', credentials: 'include' }
        );
        if (!response.ok) {
          return;
        }
        const data = await response.json();
        setAccessToken(data.accessToken);
        setAuth({ accessToken: data.accessToken, parentId: null, status: 'authenticated' });
      } catch (error) {
        setAuth((prev) => ({ ...prev, status: 'idle' }));
      }
    };
    refreshSession();
  }, []);

  const login = async (email: string, password: string) => {
    setAuth((prev) => ({ ...prev, status: 'loading' }));
    const data = await loginParent({ email, password });
    setAccessToken(data.accessToken);
    setAuth({ accessToken: data.accessToken, parentId: null, status: 'authenticated' });
  };

  const signup = async (data: { email: string; password: string; fullName: string; country: string }) => {
    setAuth((prev) => ({ ...prev, status: 'loading' }));
    const response = await registerParent({ ...data, consentVersion: '2024-09' });
    setAccessToken(response.accessToken);
    setAuth({ accessToken: response.accessToken, parentId: response.parentId, status: 'authenticated' });
  };

  const logout = async () => {
    await apiLogout();
    setAccessToken(null);
    setAuth({ accessToken: null, parentId: null, status: 'idle' });
  };

  const value = useMemo(() => ({ auth, login, signup, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
