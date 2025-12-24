"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { getSessionClient, clearSessionCache } from "../lib/auth/clientSession";
import { logout as logoutAction, login as loginAction } from "../lib/auth/actions";
import type { SessionResponse, Session } from "../lib/auth/types";

interface UseUserSessionOptions {
  fetchOnMount?: boolean;
}

interface UseUserSessionReturn {
  session: Session | null;
  authenticated: boolean;
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
  clearCache: () => void;
  logout: () => Promise<void>;
  login: () => void;
  loggingOut: boolean;
  loggingIn: boolean;
}

export function useUserSession(options: UseUserSessionOptions = {}): UseUserSessionReturn {
  const { fetchOnMount = true } = options;
  const pathname = usePathname();

  const [sessionData, setSessionData] = useState<SessionResponse>({
    authenticated: false,
    session: null,
  });
  const [loading, setLoading] = useState(fetchOnMount);
  const [error, setError] = useState<Error | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const fetchSession = useCallback(async (forceRefresh = false) => {
    try {
      setError(null);
      const data = await getSessionClient(forceRefresh);
      setSessionData(data);
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Failed to fetch session");
      setError(error);
      setSessionData({ authenticated: false, session: null });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (fetchOnMount) {
      fetchSession();
    }
  }, [fetchOnMount, fetchSession]);

  // 监听路径变化，当路径变化时刷新 session
  // 这有助于在页面切换时获取最新的 session（特别是从 / 跳转到 /products）
  useEffect(() => {
    if (pathname) {
      // 路径变化时，清除缓存并强制刷新 session
      clearSessionCache();
      fetchSession(true);
    }
  }, [pathname, fetchSession]);

  const refresh = useCallback(async () => {
    setLoading(true);
    await fetchSession(true);
  }, [fetchSession]);

  const clearCache = useCallback(() => {
    clearSessionCache();
  }, []);

  const handleLogout = useCallback(async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      await logoutAction();
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  }, [loggingOut]);

  const handleLogin = useCallback(() => {
    if (loggingIn) return;
    setLoggingIn(true);
    clearSessionCache();
    loginAction();
  }, [loggingIn]);

  return {
    session: sessionData.session,
    authenticated: sessionData.authenticated,
    loading,
    error,
    refresh,
    clearCache,
    logout: handleLogout,
    login: handleLogin,
    loggingOut,
    loggingIn,
  };
}
