"use client";

import { clearSessionCache } from "./clientSession";

export async function logout(): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const response = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    clearSessionCache();

    if (response.redirected) {
      window.location.href = response.url;
    } else if (response.ok) {
      window.location.href = "/";
    }
  } catch (error) {
    console.error("Logout error:", error);
    window.location.href = "/";
  }
}

export function login(): void {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  window.location.href = `${baseUrl}/api/auth/github`;
}
