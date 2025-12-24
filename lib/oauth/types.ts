export interface GitHubUserInfo {
  login: string;
  id: number;
  name: string | null;
  email: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  [key: string]: unknown;
}
