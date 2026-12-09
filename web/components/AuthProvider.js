'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    let ignore = false;

    async function loadUser() {
      try {
        const res = await fetch('/api/auth/me');
        const body = await res.json();
        if (!ignore) {
          setUser(res.ok ? body.data : null);
        }
      } catch {
        if (!ignore) {
          setUser(null);
        }
      }
    }
    loadUser();

    return () => {
      ignore = true;
    };
  }, []);

  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}
