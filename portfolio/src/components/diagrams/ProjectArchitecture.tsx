import { ArrowDown } from "lucide-react";

import type { Architecture, ArchNodeKind } from "@/data/projects";
import { cn } from "@/lib/cn";

const kindStyles: Record<ArchNodeKind, string> = {
  entry: "border-line-strong bg-white/[0.03] text-ink",
  core: "border-accent-line bg-accent-soft text-accent",
  external: "border-line bg-white/[0.02] text-muted",
  data: "border-line bg-white/[0.02] text-muted",
  infra: "border-line-strong bg-white/[0.03] text-ink",
};

/**
 * Renders an architecture as stacked bands of nodes. Pure CSS + semantic
 * markup, so it reflows sensibly at every breakpoint and reads correctly to a
 * screen reader as an ordered list of stages.
 */
export function ProjectArchitecture({
  architecture,
  className,
  compact = false,
}: {
  architecture: Architecture;
  className?: string;
  compact?: boolean;
}) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-xl border border-line bg-[#0d0d10]",
        className,
      )}
    >
      <div
        aria-hidden
        className="grid-backdrop pointer-events-none absolute inset-0 opacity-60"
      />
      <ol
        className={cn(
          "relative flex flex-col items-center",
          compact ? "gap-1.5 px-4 py-5" : "gap-2 px-5 py-7 sm:px-8",
        )}
      >
        {architecture.rows.map((row, rowIndex) => (
          <li
            key={rowIndex}
            className="flex w-full flex-col items-center gap-2"
          >
            {rowIndex > 0 && (
              <ArrowDown
                aria-hidden
                className={cn(
                  "shrink-0 text-white/20",
                  compact ? "h-3 w-3" : "h-3.5 w-3.5",
                )}
              />
            )}
            <div
              className={cn(
                "flex w-full flex-wrap items-center justify-center gap-2",
                // Peers in the same band are marked as parallel so a wrapped
                // row never reads as another sequential step.
                row.length > 1 &&
                  "rounded-lg border border-dashed border-white/10 p-2",
              )}
            >
              {row.map((node) => (
                <span
                  key={node.id}
                  className={cn(
                    "mono inline-flex min-w-0 items-center justify-center rounded-md border text-center leading-tight tracking-[0.08em] transition-colors duration-200",
                    compact
                      ? "px-2.5 py-1.5 text-[0.625rem]"
                      : "px-3.5 py-2 text-[0.6875rem] sm:px-4",
                    kindStyles[node.kind ?? "core"],
                  )}
                >
                  {node.label.toUpperCase()}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
      {!compact && (
        <figcaption className="relative border-t border-line px-5 py-2.5 sm:px-8">
          <span className="label-mono">{architecture.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
