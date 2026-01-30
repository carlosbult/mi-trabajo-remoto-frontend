'use client';

import { useEffect, useState, useRef } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { authApi } from '@/lib/api/auth';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [mounted, setMounted] = useState(false);
  const hasInitialized = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || hasInitialized.current) return;
    hasInitialized.current = true;

    const initAuth = async () => {
      const { accessToken, refreshToken, login, logout, setLoading } = useAuthStore.getState();

      if (accessToken) {
        try {
          const user = await authApi.getMe();
          login(user, accessToken, refreshToken || '');
        } catch {
          logout();
        }
      } else {
        setLoading(false);
      }
    };

    initAuth();
  }, [mounted]);

  if (!mounted) {
    return null;
  }

  return <>{children}</>;
}
