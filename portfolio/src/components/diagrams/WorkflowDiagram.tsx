"use client";

import { useState } from "react";
import { ArrowDown, CornerDownLeft, LogOut } from "lucide-react";

import {
  workflowLegend,
  workflowSteps,
  type WorkflowNodeType,
} from "@/data/workflow";
import { cn } from "@/lib/cn";

const typeStyles: Record<WorkflowNodeType, string> = {
  event: "rounded-full border-line-strong bg-white/[0.03] text-ink",
  task: "rounded-md border-line bg-white/[0.02] text-muted",
  user: "rounded-md border-accent-line bg-accent-soft text-accent",
  service: "rounded-md border-line-strong bg-white/[0.04] text-ink",
  end: "rounded-full border-line-strong bg-white/[0.03] text-ink",
};

const legendSwatch: Record<WorkflowNodeType, string> = {
  event: "rounded-full border-line-strong bg-white/[0.03]",
  task: "rounded-[3px] border-line bg-white/[0.02]",
  user: "rounded-[3px] border-accent-line bg-accent-soft",
  service: "rounded-[3px] border-line-strong bg-white/[0.04]",
  end: "rounded-full border-line-strong bg-white/[0.03]",
};

type Active = { label: string; detail: string };

/**
 * A BPMN-inspired view of an automated process. Deliberately conceptual —
 * see the caption — and interactive so each step can explain its own role.
 */
export function WorkflowDiagram() {
  const [active, setActive] = useState<Active>({
    label: workflowSteps[0].label,
    detail: workflowSteps[0].detail,
  });

  const bind = (label: string, detail: string) => ({
    onMouseEnter: () => setActive({ label, detail }),
    onFocus: () => setActive({ label, detail }),
    onClick: () => setActive({ label, detail }),
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-10">
      <figure className="relative overflow-hidden rounded-2xl border border-line bg-card/50 px-4 py-8 sm:px-8">
        <div
          aria-hidden
          className="grid-backdrop fade-edges pointer-events-none absolute inset-0"
        />

        <ol className="relative mx-auto flex max-w-lg flex-col items-center gap-1.5">
          {workflowSteps.map((step, index) => (
            <li
              key={step.id}
              className="flex w-full flex-col items-center gap-1.5"
            >
              {index > 0 && (
                <ArrowDown aria-hidden className="h-3.5 w-3.5 text-white/20" />
              )}

              <button
                type="button"
                {...bind(step.label, step.detail)}
                className={cn(
                  "mono w-full border px-4 py-3 text-center text-[0.6875rem] tracking-[0.12em] transition-all duration-300 hover:border-line-strong",
                  typeStyles[step.type],
                  active.label === step.label && "ring-1 ring-accent-line",
                )}
              >
                {step.label.toUpperCase()}
              </button>

              {step.branches && (
                <ul className="flex w-full flex-wrap justify-center gap-2 pt-1">
                  {step.branches.map((branch) => {
                    const Icon =
                      branch.direction === "return" ? CornerDownLeft : LogOut;
                    return (
                      <li key={branch.id}>
                        <button
                          type="button"
                          {...bind(branch.label, branch.detail)}
                          className={cn(
                            "mono inline-flex items-center gap-2 rounded-md border border-dashed px-3 py-2 text-[0.625rem] tracking-[0.1em] transition-colors duration-300",
                            active.label === branch.label
                              ? "border-accent-line text-accent"
                              : "border-white/15 text-faint hover:text-muted",
                          )}
                        >
                          <Icon aria-hidden className="h-3 w-3" />
                          {branch.label.toUpperCase()}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <figcaption className="relative mt-8 border-t border-line pt-5">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {workflowLegend.map((entry) => (
              <li key={entry.type} className="flex items-center gap-2">
                <span
                  aria-hidden
                  className={cn("h-2.5 w-2.5 border", legendSwatch[entry.type])}
                />
                <span className="mono text-[0.625rem] tracking-wide text-faint">
                  {entry.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-[0.75rem] leading-relaxed text-faint">
            Conceptual illustration of an automated process. It is not a real
            company process, approval chain or internal procedure.
          </p>
        </figcaption>
      </figure>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="label-mono">What happens here</p>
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
          The alternate paths are the point. A process that only models its
          happy path is the manual process with extra steps.
        </p>
      </aside>
    </div>
  );
}
