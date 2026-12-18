"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function SignOutButton({ variant = "text" }: { variant?: "text" | "icon" }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const signOut = () =>
    startTransition(async () => {
      await authClient.signOut();
      router.push("/");
      router.refresh();
    });

  if (variant === "icon") {
    return (
      <Button variant="ghost" size="icon" disabled={pending} onClick={signOut} aria-label="Sign out" title="Sign out">
        <LogOut aria-hidden="true" />
      </Button>
    );
  }
  return (
    <Button variant="ghost" size="sm" disabled={pending} onClick={signOut}>
      <LogOut aria-hidden="true" />
      Sign out
    </Button>
  );
}
