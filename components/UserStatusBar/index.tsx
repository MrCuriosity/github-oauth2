"use client";

import Image from "next/image";
import { useUserSession } from "@/hooks/useUserSession";

export default function UserStatusBar() {
  const { session, authenticated, login, logout, loggingIn, loggingOut } = useUserSession();
  console.log("useUserSession session", session);

  const isLoggedIn = authenticated && session;

  return (
    <div className="bg-blue-50 border-b border-blue-200 px-4 py-2" data-testid="user-status-bar">
      <div className="container mx-auto flex items-center justify-between">
        {isLoggedIn ? (
          <>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Logged in as:</span>
              <span className="text-sm font-medium text-gray-900">
                {session.user?.login || "User"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" aria-label="Online" />
              {session.user?.avatar_url && (
                <Image
                  src={session.user.avatar_url}
                  alt={session.user.login || "User avatar"}
                  width={32}
                  height={32}
                  className="rounded-full border-2 border-gray-300"
                  unoptimized
                />
              )}
              <button
                onClick={logout}
                disabled={loggingOut}
                className="px-4 h-[20px] text-[12px] hover:bg-blue-60 bg-blue-50 text-black cursor-pointer flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">Not logged in</div>
            <div className="flex items-center gap-2">
              <button
                onClick={login}
                disabled={loggingIn}
                className="px-4 h-[20px] text-[12px] hover:bg-blue-60 bg-blue-50 text-black cursor-pointer flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loggingIn ? "Redirecting..." : "Login"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
