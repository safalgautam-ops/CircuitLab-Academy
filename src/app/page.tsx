import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { Button } from "@/components/ui/button";

const cycle = ["Learn", "Explore", "Experiment", "Verify", "Build physically"] as const;

const paths = [
  "Electronics Foundations",
  "Embedded C Programming",
  "Communication Protocols",
  "Embedded Systems",
  "Hardware Reverse Engineering",
  "Hardware Cybersecurity",
] as const;

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
          <Brand />
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Learn electronics by building, measuring and verifying.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Structured lessons, a component explorer and a circuit lab for electronics, embedded
            systems, communication protocols and hardware security.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/learn">
                Start learning <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/circuit-lab">Open Circuit Lab</Link>
            </Button>
          </div>
        </section>

        <section aria-labelledby="cycle-heading" className="border-t bg-muted/40">
          <div className="mx-auto w-full max-w-6xl px-4 py-12">
            <h2 id="cycle-heading" className="text-xl font-semibold">The learning cycle</h2>
            <ol className="mt-6 grid gap-3 sm:grid-cols-5">
              {cycle.map((step, index) => (
                <li key={step} className="rounded-lg border bg-card p-4">
                  <span className="font-mono text-xs text-muted-foreground">Step {index + 1}</span>
                  <p className="mt-1 font-medium">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="paths-heading" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-4 py-12">
            <h2 id="paths-heading" className="text-xl font-semibold">Planned learning paths</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {paths.map((path) => (
                <li key={path} className="rounded-lg border p-4">{path}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <p className="mx-auto w-full max-w-6xl px-4 py-6 text-sm text-muted-foreground">
          Early development preview. Content and features are incomplete.
        </p>
      </footer>
    </div>
  );
}
