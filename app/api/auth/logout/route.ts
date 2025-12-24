import { NextResponse } from "next/server";
import { getSession, clearSession } from "@/lib/auth/session";
import { revokeToken } from "@/lib/oauth/github";

export async function POST(request: Request) {
  // 1. 获取 session 和 accessToken
  const session = await getSession();

  // 2. 如果存在 token，尝试撤销它
  if (session?.accessToken) {
    const revoked = await revokeToken(session.accessToken);
    if (!revoked) {
      // 记录警告，但不阻塞 logout 流程
      console.warn("Failed to revoke token, but continuing with logout");
    }
  }

  // 3. 清除本地 session（无论 revoke 是否成功）
  await clearSession();

  // 4. 重定向到首页
  return NextResponse.redirect(new URL("/", request.url));
}
