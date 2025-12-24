import { NextResponse } from "next/server";
import { exchangeCodeForToken, getGithubUserInfo } from "@/lib/oauth/github";
import { setSession } from "@/lib/auth/session";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  try {
    const accessToken = await exchangeCodeForToken(code);
    const userInfo = await getGithubUserInfo(accessToken);
    console.log("login success, github user info => ", userInfo);

    await setSession({
      accessToken,
      user: {
        name: userInfo.login,
        login: userInfo.login,
        avatar_url: userInfo.avatar_url,
      },
    });

    return NextResponse.redirect(new URL("/products", request.url));
  } catch {
    return NextResponse.redirect(new URL("/", request.url));
  }
}
