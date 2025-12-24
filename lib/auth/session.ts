import { cookies } from "next/headers";
import type { Session } from "./types";

const SESSION_COOKIE_NAME = "session";

export async function getSession(): Promise<Session | null> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(SESSION_COOKIE_NAME);

    if (!session) {
      const allCookies = cookieStore.getAll();
      console.log(
        "getSession: all available cookies:",
        allCookies.map((c) => c.name)
      );
      return null;
    }

    const parsed = JSON.parse(session.value);
    console.log("getSession: session found, user:", parsed.user?.login);
    return parsed;
  } catch (error) {
    console.error("getSession error:", error);
    return null;
  }
}

export async function setSession(session: Session): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
