"use client";

import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 p-8">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">
        This page could not be loaded. If it keeps happening, the content may be unavailable or the database may be
        offline.
      </p>
      <Button onClick={reset} variant="outline">Try again</Button>
    </div>
  );
}
