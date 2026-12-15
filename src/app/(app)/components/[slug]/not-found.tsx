import Link from "next/link";

export default function ComponentNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-16 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="text-xl font-semibold">Component not found</h1>
      <p className="text-sm text-muted-foreground">That component is not in the catalog.</p>
      <Link href="/components" className="text-sm font-medium underline underline-offset-4">Back to components</Link>
    </div>
  );
}
