"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";

import { useAuthStore } from "@/store/auth-store";

export function AuthSync() {
  const { data: session, status } = useSession();
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (status === "loading") {
      return;
    }

    if (session?.user && session.accessToken) {
      setAuth(
        {
          id: session.user.id,
          username: session.user.username,
          firstName: session.user.firstName,
          lastName: session.user.lastName,
          email: session.user.email ?? "",
          image: session.user.image ?? undefined,
          accessToken: session.accessToken,
        },
        session.accessToken,
      );
      return;
    }

    clearAuth();
  }, [clearAuth, session, setAuth, status]);

  return null;
}
