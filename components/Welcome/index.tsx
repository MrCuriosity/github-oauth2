"use client";

import { useUserSession } from "@/hooks/useUserSession";

export default function Home() {
  const { authenticated, session, logout, login, loggingOut, loggingIn } = useUserSession();

  const availablePages = ["/products"];
  const isLoggedIn = authenticated && session;

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen">
        {isLoggedIn ? (
          <>
            <div className="mb-2">
              <h1>Available Pages</h1>
              {availablePages.map((page) => (
                <a className="hover:text-blue-600 text-blue-500" href={page} key={page}>
                  {page}
                </a>
              ))}
            </div>
            <button
              onClick={logout}
              disabled={loggingOut}
              className="w-[200px] h-[60px] text-[16px] hover:bg-blue-600 bg-blue-500 text-white font-medium rounded-md cursor-pointer flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </>
        ) : (
          <button
            onClick={login}
            disabled={loggingIn}
            className="mb-4 w-[200px] h-[60px] text-[16px] hover:bg-blue-600 bg-blue-500 text-white font-medium rounded-md cursor-pointer flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loggingIn ? "Redirecting..." : "Login"}
          </button>
        )}
      </div>
    </>
  );
}
