import Link from "next/link";

export default function LearnNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 p-8">
      <h1 className="text-xl font-semibold">Not found</h1>
      <p className="text-sm text-muted-foreground">That learning path or lesson does not exist.</p>
      <Link href="/learn" className="text-sm font-medium underline underline-offset-4">Back to learning paths</Link>
    </div>
  );
}
