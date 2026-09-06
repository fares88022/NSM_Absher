"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

import { systemAspects, systemLayers } from "@/data/skills";
import { cn } from "@/lib/cn";

type Entry = { id: string; label: string; detail: string };

const layers = systemLayers as readonly Entry[];
const aspects = systemAspects as readonly Entry[];

export function SystemDiagram() {
  const [activeId, setActiveId] = useState<string>(layers[2].id);
  const active =
    layers.find((entry) => entry.id === activeId) ??
    aspects.find((entry) => entry.id === activeId) ??
    layers[2];

  const bind = (id: string) => ({
    onMouseEnter: () => setActiveId(id),
    onFocus: () => setActiveId(id),
    onClick: () => setActiveId(id),
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-10">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card/50 px-4 py-8 sm:px-8">
        <div
          aria-hidden
          className="grid-backdrop fade-edges pointer-events-none absolute inset-0"
        />

        <ol className="relative mx-auto flex max-w-md flex-col items-center gap-1.5">
          {layers.map((layer, index) => {
            const isActive = active.id === layer.id;
            return (
              <li
                key={layer.id}
                className="flex w-full flex-col items-center gap-1.5"
              >
                {index > 0 && (
                  <ArrowDown
                    aria-hidden
                    className="h-3.5 w-3.5 text-white/20"
                  />
                )}
                <button
                  type="button"
                  aria-pressed={isActive}
                  {...bind(layer.id)}
                  className={cn(
                    "mono w-full rounded-lg border px-4 py-3 text-center text-[0.6875rem] tracking-[0.12em] transition-all duration-300",
                    isActive
                      ? "border-accent-line bg-accent-soft text-accent"
                      : "border-line bg-card text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {layer.label}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative mt-8 border-t border-line pt-6">
          <p className="label-mono mb-3 text-center">Cross-cutting</p>
          <div className="flex flex-wrap justify-center gap-2">
            {aspects.map((aspect) => {
              const isActive = active.id === aspect.id;
              return (
                <button
                  key={aspect.id}
                  type="button"
                  aria-pressed={isActive}
                  {...bind(aspect.id)}
                  className={cn(
                    "mono rounded-md border px-3 py-2 text-[0.625rem] tracking-[0.12em] transition-all duration-300",
                    isActive
                      ? "border-accent-line bg-accent-soft text-accent"
                      : "border-line bg-card text-faint hover:border-line-strong hover:text-muted",
                  )}
                >
                  {aspect.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="label-mono">Problems I work on here</p>
          <p aria-live="polite" className="mt-4">
            <span className="mono block text-sm text-accent">
              {active.label}
            </span>
            <span className="mt-3 block text-[0.9375rem] leading-relaxed text-muted">
              {active.detail}
            </span>
          </p>
        </div>
        <p className="mt-4 text-[0.8125rem] leading-relaxed text-faint">
          Most problems worth solving do not stay inside one of these boxes. The
          useful skill is being able to follow a request across all of them.
        </p>
      </aside>
    </div>
  );
}
