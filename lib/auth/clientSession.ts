import type { SessionResponse } from "./types";

let sessionCache: SessionResponse | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 5000;

export async function getSessionClient(forceRefresh = false): Promise<SessionResponse> {
  const now = Date.now();
  if (!forceRefresh && sessionCache && cacheTimestamp && now - cacheTimestamp < CACHE_DURATION) {
    return sessionCache;
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const response = await fetch(`${baseUrl}/api/auth/session`, {
      credentials: "include",
      cache: "no-store",
    });

    if (!response.ok) {
      sessionCache = { authenticated: false, session: null };
      cacheTimestamp = now;
      return sessionCache;
    }

    const data = await response.json();
    console.log("client data", data);
    sessionCache = data;
    cacheTimestamp = now;
    return data;
  } catch (error) {
    if (sessionCache) {
      return sessionCache;
    }
    return { authenticated: false, session: null };
  }
}

export function clearSessionCache(): void {
  sessionCache = null;
  cacheTimestamp = null;
}
