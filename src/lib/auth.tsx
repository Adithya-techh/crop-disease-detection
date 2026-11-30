import React, { createContext, useContext, useEffect, useState } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  provider: 'google' | 'email';
  avatarUrl?: string;
}

interface StoredAccount {
  id: string;
  email: string;
  password: string;
  name: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signInWithGoogle: (profile?: { email: string; name: string }) => Promise<void>;
  signOut: () => void;
}

const SESSION_KEY = 'dd_auth_session_v1';
const ACCOUNTS_KEY = 'dd_auth_accounts_v1';

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as User);
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistSession = (nextUser: User | null) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  };

  const getAccounts = (): StoredAccount[] => {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
    } catch {
      return [];
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const accounts = getAccounts();
    const match = accounts.find((a) => a.email === normalized && a.password === password);
    if (!match) {
      return { error: 'invalidCreds' };
    }
    persistSession({
      id: match.id,
      email: match.email,
      name: match.name,
      provider: 'email',
    });
    return {};
  };

  const signUpWithEmail = async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const accounts = getAccounts();
    if (accounts.some((a) => a.email === normalized)) {
      return { error: 'accountExists' };
    }
    const created: StoredAccount = {
      id: `user_${Date.now()}`,
      email: normalized,
      password,
      name: normalized.split('@')[0] || 'Farmer',
    };
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, created]));
    persistSession({
      id: created.id,
      email: created.email,
      name: created.name,
      provider: 'email',
    });
    return {};
  };

  const signInWithGoogle = async (profile?: { email: string; name: string }) => {
    const email = (profile?.email || 'farmer.demo@gmail.com').trim().toLowerCase();
    const name = (profile?.name || email.split('@')[0] || 'Google User').trim();
    const googleUser: User = {
      id: `google_${btoa(email).replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)}`,
      email,
      name,
      provider: 'google',
    };
    persistSession(googleUser);
  };

  const signOut = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
