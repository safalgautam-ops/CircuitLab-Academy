"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Maximize2, MousePointerClick } from "lucide-react";
import type { AnatomyPart, ComponentModel } from "@/domain/components/component-schema";
import { cn } from "@/lib/utils";

const ComponentScene = dynamic(() => import("./component-scene"), {
  ssr: false,
  loading: () => <ViewerMessage>Loading 3D model…</ViewerMessage>,
});

function ViewerMessage({ children }: { children: ReactNode }) {
  return <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">{children}</div>;
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const noop = () => () => {};

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/**
 * Interactive 3D view of a component with a list of its parts. Clicking a
 * part in the model or in the list selects it, frames it and shows its
 * explanation. The list works without WebGL, so every explanation is also
 * available to keyboard and screen-reader users.
 */
export function ComponentExplorer({ name, model, anatomy, fallback }: { name: string; model: ComponentModel; anatomy: AnatomyPart[]; fallback: ReactNode }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [resetToken, setResetToken] = useState(0);
  const webgl = useSyncExternalStore(noop, detectWebGL, () => null);
  const reducedMotion = usePrefersReducedMotion();
  const current = anatomy.find((a) => a.part === selected) ?? null;

  const select = useCallback((part: string | null) => setSelected(part), []);
  const hover = useCallback((part: string | null) => setHovered(part), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const fallbackView = (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="w-full max-w-xs">{fallback}</div>
      <p className="max-w-xs text-sm text-muted-foreground">
        3D view is not available in this browser. Use the parts list to read about each part.
      </p>
    </div>
  );

  return (
    <section aria-labelledby="explore-heading" className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <h2 id="explore-heading" className="sr-only">
        Explore the {name}
      </h2>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-[radial-gradient(ellipse_at_top,var(--color-card),var(--color-secondary))] shadow-card">
        {webgl === null ? (
          <ViewerMessage>Loading 3D model…</ViewerMessage>
        ) : webgl ? (
          <SceneBoundary fallback={fallbackView}>
            <ComponentScene
              model={model}
              selected={selected}
              hovered={hovered}
              onSelect={select}
              onHover={hover}
              reducedMotion={reducedMotion}
              resetToken={resetToken}
            />
          </SceneBoundary>
        ) : (
          fallbackView
        )}
        {webgl && (
          <>
            <p className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1 text-xs text-muted-foreground shadow-sm backdrop-blur">
              <MousePointerClick className="size-3.5" aria-hidden="true" />
              Drag to turn, scroll to zoom, click a part
            </p>
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setResetToken((t) => t + 1);
              }}
              className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border bg-card/90 px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              Show whole part
            </button>
          </>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-3">
        <div aria-live="polite" className="surface-card min-h-36 p-4 sm:p-5">
          {current ? (
            <>
              <p className="eyebrow">Selected part</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{current.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-pretty">{current.description}</p>
            </>
          ) : (
            <>
              <p className="eyebrow">Parts</p>
              <p className="mt-2 text-[0.95rem] leading-7 text-muted-foreground">
                Click any part of the model, or choose one below, to see what it is and what it does.
              </p>
            </>
          )}
        </div>
        <ul className="flex flex-wrap gap-2" aria-label={`Parts of the ${name}`}>
          {anatomy.map((a) => {
            const active = a.part === selected;
            return (
              <li key={a.part}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(active ? null : a.part)}
                  onMouseEnter={() => setHovered(a.part)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(a.part)}
                  onBlur={() => setHovered(null)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-brand-200 hover:bg-brand-50",
                  )}
                >
                  {a.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
