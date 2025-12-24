import { getSession, clearSession } from "@/lib/auth/session";
import { validateToken } from "@/lib/oauth/github";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();

  // 如果没有 session，直接返回未认证
  if (!session || !session.accessToken) {
    return NextResponse.json({
      authenticated: false,
      session: null,
    });
  }

  // 验证 token 是否仍然有效
  const isValid = await validateToken(session.accessToken);

  if (!isValid) {
    // Token 无效，清除 session
    await clearSession();
    return NextResponse.json({
      authenticated: false,
      session: null,
    });
  }

  // Token 有效，返回 session
  return NextResponse.json({
    authenticated: true,
    session: session,
  });
}
