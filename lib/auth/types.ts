export interface Session {
  accessToken: string;
  expiresAt?: number;
  user?: {
    login?: string;
    avatar_url?: string;
    [key: string]: unknown;
  };
}

export interface SessionResponse {
  authenticated: boolean;
  session: Session | null;
}
