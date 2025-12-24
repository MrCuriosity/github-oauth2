import { NextResponse } from "next/server";
import { getSession, clearSession } from "@/lib/auth/session";
import { revokeToken } from "@/lib/oauth/github";

export async function POST(request: Request) {
  const session = await getSession();

  if (session?.accessToken) {
    const revoked = await revokeToken(session.accessToken);
    if (!revoked) {
      console.warn("Failed to revoke token, but continuing with logout");
    }
  }

  await clearSession();

  return NextResponse.redirect(new URL("/", request.url));
}
