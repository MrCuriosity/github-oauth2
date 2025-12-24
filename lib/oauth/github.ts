import type { GitHubUserInfo } from "./types";

const GITHUB_AUTH_URL = process.env.GITHUB_AUTH_URL || "";
const GITHUB_TOKEN_URL = process.env.GITHUB_TOKEN_URL || "";
const GITHUB_REDIRECT_URI = process.env.GITHUB_REDIRECT_URI || "";
const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID || "";
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET || "";
const GITHUB_USER_INFO_URL = process.env.GITHUB_USER_INFO_URL || "";
const GITHUB_REVOKE_TOEKN_URL = process.env.GITHUB_REVOKE_TOEKN_URL || "";

if (
  !GITHUB_AUTH_URL ||
  !GITHUB_TOKEN_URL ||
  !GITHUB_REDIRECT_URI ||
  !GITHUB_CLIENT_ID ||
  !GITHUB_CLIENT_SECRET ||
  !GITHUB_USER_INFO_URL ||
  !GITHUB_REVOKE_TOEKN_URL
) {
  throw new Error(
    "GITHUB_AUTH_URL, GITHUB_TOKEN_URL, GITHUB_REDIRECT_URI, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_USER_INFO_URL, or GITHUB_REVOKE_TOEKN_URL is not set in environment variables"
  );
}

export function getAuthorizationUrl(): string {
  const params = new URLSearchParams({
    client_id: GITHUB_CLIENT_ID,
    redirect_uri: GITHUB_REDIRECT_URI,
    scope: "read:user",
    prompt: "login",
  });

  return `${GITHUB_AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForToken(code: string): Promise<string> {
  const response = await fetch(GITHUB_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      client_id: GITHUB_CLIENT_ID,
      client_secret: GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: GITHUB_REDIRECT_URI,
    }),
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ error: "Failed to exchange code for token" }));
    throw new Error(error.error || "Failed to exchange code for token");
  }

  const data = await response.json();
  if (!data.access_token) {
    throw new Error("No access token received from GitHub");
  }

  return data.access_token;
}

export async function getGithubUserInfo(accessToken: string): Promise<GitHubUserInfo> {
  const response = await fetch(GITHUB_USER_INFO_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github.v3+json",
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Failed to fetch user info" }));
    throw new Error(error.message || "Failed to fetch user info");
  }

  return response.json();
}

export async function validateToken(accessToken: string): Promise<boolean> {
  try {
    const response = await fetch(GITHUB_USER_INFO_URL, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    });

    return response.ok;
  } catch {
    return false;
  }
}

export async function revokeToken(accessToken: string): Promise<boolean> {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET is not set in environment variables");
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  try {
    const response = await fetch(GITHUB_REVOKE_TOEKN_URL, {
      method: "DELETE",
      headers: {
        Authorization: `Basic ${credentials}`,
        Accept: "application/vnd.github.v3+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_token: accessToken,
      }),
    });

    return response.ok || response.status === 404;
  } catch (error) {
    console.error("Error revoking token:", error);
    return false;
  }
}
