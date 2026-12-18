"use client";

import Link from "next/link";
import { useId, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "sign-in" | "sign-up";

const PASSWORD_MIN = 10;

/** Generic messages: do not reveal whether an email address is registered. */
function messageFor(mode: Mode, status: number | undefined): string {
  if (status === 429) return "Too many attempts. Wait a minute and try again.";
  if (mode === "sign-in") return "Email or password is incorrect.";
  if (status === 422 || status === 400) return "We couldn't create an account with those details. Check them, or sign in if you already have an account.";
  return "Something went wrong. Please try again.";
}

export function AuthForm({ mode, next }: { mode: Mode; next?: string }) {
  const id = useId();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const destination = safeRedirectPath(next);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const name = String(data.get("name") ?? "").trim();
    setError(null);

    if (mode === "sign-up" && password.length < PASSWORD_MIN) {
      setError(`Use a password of at least ${PASSWORD_MIN} characters.`);
      return;
    }

    startTransition(async () => {
      const response =
        mode === "sign-in"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ email, password, name });
      if (response.error) {
        setError(messageFor(mode, response.error.status));
        return;
      }
      router.replace(destination);
      router.refresh();
    });
  }

  const alternate =
    mode === "sign-in"
      ? { text: "New here?", label: "Create an account", href: "/sign-up" }
      : { text: "Already have an account?", label: "Sign in", href: "/sign-in" };
  const alternateHref = next ? `${alternate.href}?next=${encodeURIComponent(destination)}` : alternate.href;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      {mode === "sign-up" && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100} />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-email`}>Email</Label>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-password`}>Password</Label>
        <Input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          required
          minLength={mode === "sign-up" ? PASSWORD_MIN : undefined}
          maxLength={128}
          aria-describedby={mode === "sign-up" ? `${id}-password-hint` : undefined}
        />
        {mode === "sign-up" && (
          <p id={`${id}-password-hint`} className="text-xs text-muted-foreground">
            At least {PASSWORD_MIN} characters.
          </p>
        )}
      </div>

      <div aria-live="assertive">
        {error && (
          <p role="alert" className="rounded-md border border-status-error/40 bg-status-error/5 p-3 text-sm">
            {error}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Please wait…" : mode === "sign-in" ? "Sign in" : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {alternate.text}{" "}
        <Link href={alternateHref} className="font-medium text-foreground underline underline-offset-4">
          {alternate.label}
        </Link>
      </p>
    </form>
  );
}
