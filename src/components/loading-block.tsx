/** Accessible loading placeholder for streamed sections. */
export function LoadingBlock({ label }: { label: string }) {
  return (
    <div role="status" className="flex flex-col gap-4">
      <span className="sr-only">{label}</span>
      <div className="h-4 w-24 animate-pulse rounded bg-muted motion-reduce:animate-none" />
      <div className="h-9 w-2/3 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-32 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
        <div className="h-32 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
      </div>
      <div className="h-48 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
    </div>
  );
}
