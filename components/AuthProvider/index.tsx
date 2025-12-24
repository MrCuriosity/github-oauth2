"use client";

import UserStatusBar from "@/components/UserStatusBar";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <UserStatusBar />
      {children}
    </>
  );
}
