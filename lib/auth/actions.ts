"use client";

import { clearSessionCache } from "./clientSession";

/**
 * 客户端登出函数
 */
export async function logout(): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const response = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    // 清除客户端缓存
    clearSessionCache();

    if (response.redirected) {
      window.location.href = response.url;
    } else if (response.ok) {
      window.location.href = "/";
    }
  } catch (error) {
    console.error("Logout error:", error);
    // 即使出错也尝试跳转到首页
    window.location.href = "/";
  }
}

/**
 * 客户端登录函数（重定向到 GitHub OAuth）
 */
export function login(): void {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  window.location.href = `${baseUrl}/api/auth/github`;
}
