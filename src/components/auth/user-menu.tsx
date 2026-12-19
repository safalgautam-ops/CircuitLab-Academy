import Link from "next/link";
import { getCurrentUser } from "@/server/auth/session";
import { Avatar } from "@/components/design/avatar";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "./sign-out-button";

/** Sidebar account card. Reads the session at request time; render inside <Suspense>. */
export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border bg-card p-3 shadow-card">
        <p className="text-sm font-medium">Save your progress</p>
        <p className="text-xs text-muted-foreground">Sign in to track lessons and checkpoints.</p>
        <Button asChild size="sm" className="mt-1">
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2.5 rounded-xl p-1.5">
      <Avatar name={user.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium" data-testid="signed-in-name">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
      </div>
      <SignOutButton variant="icon" />
    </div>
  );
}

/** Compact header control for small screens: avatar or sign-in link. */
export async function UserMenuCompact() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Button asChild size="sm" variant="outline">
        <Link href="/sign-in">Sign in</Link>
      </Button>
    );
  }
  return (
    <Link href="/dashboard" className="focus-ring rounded-full" aria-label={`Signed in as ${user.name}. Open dashboard`}>
      <Avatar name={user.name} />
    </Link>
  );
}

/** Account section inside the mobile navigation sheet. */
export async function UserMenuSheet() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="flex items-center gap-2.5">
      <Avatar name={user.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
      </div>
      <SignOutButton variant="icon" />
    </div>
  );
}
