import { NextResponse } from "next/server";
import { getAuthorizationUrl } from "@/lib/oauth/github";

export async function GET() {
  try {
    const authUrl = getAuthorizationUrl();
    return NextResponse.redirect(authUrl);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate authorization URL" },
      { status: 500 }
    );
  }
}
