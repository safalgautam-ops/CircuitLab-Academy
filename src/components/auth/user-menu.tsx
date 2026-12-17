import Link from "next/link";
import { CircleUser } from "lucide-react";
import { getCurrentUser } from "@/server/auth/session";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "./sign-out-button";

/** Reads the session at request time; render inside <Suspense>. */
export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Button asChild size="sm" variant="outline">
        <Link href="/sign-in">Sign in</Link>
      </Button>
    );
  }
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex min-w-0 items-center gap-1.5 text-sm" title={user.email}>
        <CircleUser className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate" data-testid="signed-in-name">{user.name}</span>
      </span>
      <SignOutButton />
    </div>
  );
}
