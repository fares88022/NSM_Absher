"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

import { hexapodLegs, kinematicsChain } from "@/data/playground";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

type Leg = {
  id: string;
  hip: [number, number];
  knee: [number, number];
  foot: [number, number];
};

const legs: Leg[] = [
  { id: "l1", hip: [152, 125], knee: [105, 95], foot: [68, 72] },
  { id: "l2", hip: [152, 150], knee: [98, 150], foot: [56, 150] },
  { id: "l3", hip: [152, 175], knee: [105, 205], foot: [68, 228] },
  { id: "l4", hip: [248, 125], knee: [295, 95], foot: [332, 72] },
  { id: "l5", hip: [248, 150], knee: [302, 150], foot: [344, 150] },
  { id: "l6", hip: [248, 175], knee: [295, 205], foot: [332, 228] },
];

const bodyPoints = "200,95 248,125 248,175 200,205 152,175 152,125";
const legMeta = Object.fromEntries(hexapodLegs.map((leg) => [leg.id, leg]));

export function Hexapod() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId ? legMeta[activeId] : null;

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-8">
      <figure className="relative overflow-hidden rounded-xl border border-line bg-[#0d0d10]">
        <div
          aria-hidden
          className="grid-backdrop fade-edges pointer-events-none absolute inset-0"
        />
        <svg
          viewBox="0 0 400 300"
          className="relative w-full"
          aria-label="Wireframe of a six-legged robot seen from above, with three jointed legs on each side of a hexagonal body."
        >
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {legs.map((leg, index) => {
              const isActive = activeId === leg.id;
              const meta = legMeta[leg.id];
              return (
                <g
                  key={leg.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${meta.label}: ${meta.detail}`}
                  className="cursor-default outline-none"
                  onMouseEnter={() => setActiveId(leg.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(leg.id)}
                  onBlur={() => setActiveId(null)}
                >
                  {/* Generous invisible hit area for pointer and touch. */}
                  <path
                    d={`M ${leg.hip[0]} ${leg.hip[1]} L ${leg.knee[0]} ${leg.knee[1]} L ${leg.foot[0]} ${leg.foot[1]}`}
                    stroke="transparent"
                    strokeWidth="26"
                  />
                  <path
                    d={`M ${leg.hip[0]} ${leg.hip[1]} L ${leg.knee[0]} ${leg.knee[1]} L ${leg.foot[0]} ${leg.foot[1]}`}
                    stroke={
                      isActive
                        ? "var(--color-accent)"
                        : "rgba(255,255,255,0.22)"
                    }
                    strokeWidth={isActive ? 2 : 1.4}
                    className="transition-[stroke,stroke-width] duration-300"
                  />
                  <circle
                    cx={leg.knee[0]}
                    cy={leg.knee[1]}
                    r="3"
                    fill={isActive ? "var(--color-accent)" : "#151518"}
                    stroke={
                      isActive
                        ? "var(--color-accent)"
                        : "rgba(255,255,255,0.28)"
                    }
                    strokeWidth="1"
                    className="transition-[fill,stroke] duration-300"
                  />
                  <circle
                    cx={leg.foot[0]}
                    cy={leg.foot[1]}
                    r="4"
                    fill={isActive ? "rgba(76,141,255,0.22)" : "transparent"}
                    stroke={
                      isActive
                        ? "var(--color-accent)"
                        : "rgba(255,255,255,0.24)"
                    }
                    strokeWidth="1.2"
                    className="transition-[fill,stroke] duration-300"
                  >
                    {!reduced && (
                      <animate
                        attributeName="opacity"
                        values="0.35;1;0.35"
                        dur="4.2s"
                        begin={`${index * 0.7}s`}
                        repeatCount="indefinite"
                      />
                    )}
                  </circle>
                </g>
              );
            })}

            <polygon
              points={bodyPoints}
              fill="#151518"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.4"
            />
            <circle
              cx="200"
              cy="150"
              r="11"
              fill="none"
              stroke="var(--color-accent-line)"
              strokeWidth="1.2"
            />
            <circle cx="200" cy="150" r="3" fill="var(--color-accent)">
              {!reduced && (
                <animate
                  attributeName="opacity"
                  values="1;0.35;1"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              )}
            </circle>
            <text
              x="200"
              y="243"
              textAnchor="middle"
              className="mono"
              fontSize="9"
              letterSpacing="0.14em"
              fill="#71717a"
            >
              6 LEGS · 18 SERVOS
            </text>
          </g>
        </svg>
        <figcaption className="relative border-t border-line px-4 py-3">
          <p
            aria-live="polite"
            className="min-h-[2.5rem] text-[0.8125rem] leading-relaxed"
          >
            {active ? (
              <>
                <span className="mono mr-2 text-accent">{active.label}</span>
                <span className="text-muted">{active.detail}</span>
              </>
            ) : (
              <span className="mono text-[0.6875rem] tracking-wide text-faint">
                Hover or focus a leg.
              </span>
            )}
          </p>
        </figcaption>
      </figure>

      <div className="rounded-xl border border-line bg-card p-5">
        <p className="label-mono">Control chain</p>
        <ol className="mt-5 flex flex-col gap-1.5">
          {kinematicsChain.map((step, index) => (
            <li key={step.id} className="flex flex-col items-center gap-1.5">
              {index > 0 && (
                <ArrowDown aria-hidden className="h-3 w-3 text-white/20" />
              )}
              <div
                className={cn(
                  "w-full rounded-lg border px-3 py-2.5 text-center",
                  index === 1
                    ? "border-accent-line bg-accent-soft"
                    : "border-line bg-white/[0.02]",
                )}
              >
                <span
                  className={cn(
                    "mono block text-[0.6875rem] tracking-[0.1em]",
                    index === 1 ? "text-accent" : "text-ink",
                  )}
                >
                  {step.label}
                </span>
                <span className="mt-1 block text-[0.75rem] text-faint">
                  {step.note}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
