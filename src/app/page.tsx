import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  CircuitBoard,
  Cpu,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CircuitTraces } from "@/components/design/circuit-art";
import { Brand } from "@/components/layout/brand";
import { Button } from "@/components/ui/button";

const cycle = [
  { step: "Learn", text: "Short, structured lessons with clear objectives.", icon: BookOpenCheck },
  { step: "Explore", text: "Inspect real components, pins and datasheets.", icon: Microscope },
  { step: "Experiment", text: "Build circuits and see simulated measurements.", icon: CircuitBoard },
  { step: "Verify", text: "Checkpoints that prove understanding, not page views.", icon: CheckCircle2 },
  { step: "Build physically", text: "Take it to the bench with safe, low-voltage projects.", icon: FlaskConical },
] as const;

const paths = [
  { title: "Electronics Foundations", status: "Available now" },
  { title: "Embedded C Programming", status: "Available now" },
  { title: "Embedded Systems", status: "Available now" },
  { title: "Communication Protocols", status: "Available now" },
  { title: "Hardware Debugging and Instrumentation", status: "Available now" },
  { title: "PCB Design and Hardware Reverse Engineering", status: "Available now" },
  { title: "Hardware Cybersecurity", status: "Available now" },
] as const;

const principles = [
  { title: "Simulated is always labelled", text: "Calculated and simulated values are never presented as physical measurements.", icon: Cpu },
  { title: "Sources you can check", text: "Lessons cite standards and manufacturer datasheets instead of guessing ratings.", icon: BookOpenCheck },
  { title: "Safe by default", text: "Hands-on work stays within low-voltage, current-limited setups.", icon: ShieldCheck },
] as const;

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Brand />
          <nav aria-label="Site" className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <Link href="/learn" className="hover:text-foreground">Learning paths</Link>
            <Link href="/components" className="hover:text-foreground">Components</Link>
            <Link href="/circuit-lab" className="hover:text-foreground">Circuit Lab</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {/* Hero */}
        <section className="relative overflow-hidden border-b">
          <div className="bg-dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col items-start gap-6">
              <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-card">
                <Sparkles className="size-3.5 text-brand-600" aria-hidden="true" />
                Electronics Foundations is now open
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                Learn electronics by building, measuring and verifying.
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground text-pretty">
                A guided path from Ohm&apos;s law to embedded systems and hardware security, with interactive lessons, a
                component explorer and a circuit lab in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/learn">
                    Start learning <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/sign-up">Create a free account</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">Lessons are free. Sign in to read them and save your progress.</p>
            </div>
            <HeroPreview />
          </div>
        </section>

        {/* Learning cycle */}
        <section aria-labelledby="cycle-heading" className="border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="eyebrow">How it works</p>
            <h2 id="cycle-heading" className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-balance">
              One learning cycle, from first principles to the workbench
            </h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {cycle.map(({ step, text, icon: Icon }, index) => (
                <li key={step} className="surface-card relative flex flex-col gap-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Icon className="size-[1.125rem]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  </div>
                  <p className="font-semibold">{step}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Paths */}
        <section aria-labelledby="paths-heading" className="border-b bg-secondary/40">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Curriculum</p>
                <h2 id="paths-heading" className="mt-2 text-3xl font-semibold tracking-tight">Seven learning paths</h2>
                <p className="mt-2 max-w-xl text-muted-foreground">
                  Start with the foundations; later paths build on them toward microcontrollers, protocols and security.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/learn">Browse paths</Link>
              </Button>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {paths.map((path, index) => (
                <li key={path.title} className="surface-card flex items-center justify-between gap-3 p-4">
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                    <span className="font-medium">{path.title}</span>
                  </span>
                  <span
                    className={
                      path.status === "Available now"
                        ? "rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700"
                        : "rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                    }
                  >
                    {path.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-heading">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 id="principles-heading" className="sr-only">Our principles</h2>
            <ul className="grid gap-8 md:grid-cols-3">
              {principles.map(({ title, text, icon: Icon }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="dark relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl bg-background px-6 py-12 text-foreground sm:px-12">
            <CircuitTraces className="absolute -right-10 -bottom-6 w-[28rem] text-brand-500/25" />
            <div className="relative flex max-w-xl flex-col items-start gap-4">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Start with voltage, current and resistance</h2>
              <p className="text-muted-foreground">Fifteen minutes, one checkpoint, and you&apos;ll have verified your first lesson.</p>
              <Button asChild size="lg">
                <Link href="/learn/electronics-foundations/voltage-current-resistance">
                  Begin the first lesson <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Brand />
          <p>Early development preview. Content and features are incomplete.</p>
        </div>
      </footer>
    </div>
  );
}

/** Static product preview; decorative, so hidden from assistive technology. */
function HeroPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="surface-card shadow-raised relative z-10 flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="eyebrow">Lesson 2 · Ohm&apos;s law</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-status-verified/40 bg-status-verified/10 px-2 py-0.5 text-[0.6875rem] font-medium text-status-verified">
            <CheckCircle2 className="size-3" /> Theory verified
          </span>
        </div>
        <div className="rounded-lg border bg-muted/40 py-4 text-center font-mono text-xl tracking-tight">V = I × R</div>
        <svg viewBox="0 0 320 120" className="w-full fill-none stroke-current text-foreground" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
          <path d="M30 20 H110 M190 20 H290 V100 H30 V68 M30 52 V20" />
          <path d="M110 20 h8 l5 -8 l10 16 l10 -16 l10 16 l10 -16 l10 16 l5 -8 h12" />
          <line x1="14" y1="52" x2="46" y2="52" strokeWidth={2.5} />
          <line x1="22" y1="68" x2="38" y2="68" strokeWidth={4} />
          <polygon points="64,15 74,20 64,25" className="fill-current stroke-none" />
        </svg>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[["V", "9 V"], ["R", "1 kΩ"], ["I", "9 mA"]].map(([k, v]) => (
            <div key={k} className="rounded-lg border px-2 py-2">
              <p className="font-mono text-[0.6875rem] text-muted-foreground">{k}</p>
              <p className="font-mono text-sm font-medium">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Path progress</span>
            <span className="font-medium">2 of 3 lessons</span>
          </div>
          <div className="h-2 rounded-full bg-brand-100">
            <div className="h-full w-2/3 rounded-full bg-brand-600" />
          </div>
        </div>
      </div>
      <CircuitTraces className="absolute -top-10 -right-16 -z-0 w-[26rem] text-brand-600/15" />
    </div>
  );
}
