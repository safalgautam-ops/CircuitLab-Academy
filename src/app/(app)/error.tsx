"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-16 sm:px-8">
      <span className="flex size-11 items-center justify-center rounded-xl bg-status-error/10 text-status-error">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </span>
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">
        This page could not be loaded. If it keeps happening, the content may be unavailable or the database may be
        offline.
      </p>
      <Button onClick={reset} variant="outline">Try again</Button>
    </div>
  );
}
