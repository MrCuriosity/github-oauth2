import { getSession, clearSession } from "@/lib/auth/session";
import { validateToken } from "@/lib/oauth/github";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();

  if (!session || !session.accessToken) {
    return NextResponse.json({
      authenticated: false,
      session: null,
    });
  } // 验证 token 是否仍然有效
  const isValid = await validateToken(session.accessToken);

  if (!isValid) {
    await clearSession();
    return NextResponse.json({
      authenticated: false,
      session: null,
    });
  }

  return NextResponse.json({
    authenticated: true,
    session: session,
  });
}
