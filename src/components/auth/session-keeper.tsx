"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { signInPath } from "@/lib/access";

const REFRESH_INTERVAL_MS = 4 * 60 * 1000; // inside the 5-minute session cache lifetime

/**
 * Keeps the session fresh while the app is open. Each check goes through the
 * auth API, which re-issues the short-lived session cache and extends the
 * session. If the session has ended, the learner is sent to sign-in.
 */
export function SessionKeeper() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    async function check() {
      const { data, error } = await authClient.getSession();
      if (cancelled || error) return; // network problems are not treated as sign-out
      if (!data) router.replace(signInPath(pathname));
    }
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
    };
    const timer = window.setInterval(() => void check(), REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [router, pathname]);

  return null;
}
