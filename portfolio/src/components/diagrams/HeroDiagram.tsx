"use client";

import { useEffect, useId, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  detail: string;
  spine?: boolean;
  /** Hidden on the simplified small-screen layout. */
  secondary?: boolean;
};

const W = 128;
const H = 34;

const nodes: Node[] = [
  {
    id: "client",
    label: "CLIENT",
    x: 260,
    y: 42,
    detail:
      "Web interfaces and API consumers — the side that waits for an answer.",
    spine: true,
  },
  {
    id: "api",
    label: ".NET API",
    x: 260,
    y: 148,
    detail:
      "Contracts, validation, authentication, orchestration and error handling.",
    spine: true,
  },
  {
    id: "integration",
    label: "INTEGRATION LAYER",
    x: 260,
    y: 254,
    detail: "Adapters that absorb the differences between external systems.",
    spine: true,
  },
  {
    id: "external",
    label: "EXTERNAL SYSTEMS",
    x: 260,
    y: 360,
    detail:
      "Enterprise platforms and third-party services with contracts you don't control.",
    spine: true,
  },

  {
    id: "auth",
    label: "AUTH",
    x: 78,
    y: 100,
    detail:
      "Tokens, credentials and per-client access — handled per integration.",
    secondary: true,
  },
  {
    id: "sql",
    label: "SQL",
    x: 78,
    y: 202,
    detail: "Schemas, queries and indexes, written with their cost in mind.",
    secondary: true,
  },
  {
    id: "telecom",
    label: "TELECOM",
    x: 78,
    y: 312,
    detail: "Activation, SIM and subscriber workflows across operator systems.",
    secondary: true,
  },

  {
    id: "linux",
    label: "LINUX",
    x: 442,
    y: 100,
    detail: "Nginx, systemd, TLS — where the service actually runs.",
    secondary: true,
  },
  {
    id: "automation",
    label: "AUTOMATION",
    x: 442,
    y: 202,
    detail: "Removing the repeated manual step before it becomes a habit.",
    secondary: true,
  },
  {
    id: "ai",
    label: "AI",
    x: 442,
    y: 312,
    detail: "Active exploration: models, agents and AI-assisted engineering.",
    secondary: true,
  },
];

type Edge = { id: string; from: string; to: string; spine?: boolean };

const edges: Edge[] = [
  { id: "e1", from: "client", to: "api", spine: true },
  { id: "e2", from: "api", to: "integration", spine: true },
  { id: "e3", from: "integration", to: "external", spine: true },
  { id: "e4", from: "auth", to: "api" },
  { id: "e5", from: "sql", to: "api" },
  { id: "e6", from: "telecom", to: "external" },
  { id: "e7", from: "linux", to: "api" },
  { id: "e8", from: "automation", to: "integration" },
  { id: "e9", from: "ai", to: "integration" },
];

const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

/** Orthogonal path between two node boxes: out the side, across, then in. */
function edgePath(from: Node, to: Node): string {
  if (from.spine && to.spine) {
    return `M ${from.x} ${from.y + H / 2} L ${to.x} ${to.y - H / 2}`;
  }
  const goingRight = from.x < to.x;
  const startX = goingRight ? from.x + W / 2 : from.x - W / 2;
  const endX = to.x + (goingRight ? -W / 2 : W / 2);
  const midX = (startX + endX) / 2;
  return `M ${startX} ${from.y} H ${midX} V ${to.y} H ${endX}`;
}

export function HeroDiagram() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  // Below md the supporting nodes are hidden, so the viewBox tightens onto the
  // spine instead of leaving two empty columns either side.
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const uid = useId().replace(/:/g, "");
  const active = activeId ? byId[activeId] : null;

  const isLit = (edge: Edge) =>
    activeId != null && (edge.from === activeId || edge.to === activeId);

  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card/60">
        <div
          aria-hidden
          className="grid-backdrop fade-edges pointer-events-none absolute inset-0"
        />

        <svg
          viewBox={narrow ? "180 14 160 374" : "0 0 520 402"}
          preserveAspectRatio="xMidYMid meet"
          className="relative w-full max-md:h-[400px]"
          aria-label="System architecture: a client calls a .NET API, which passes through an integration layer to external systems, supported by auth, SQL, Linux, automation, telecom and AI."
        >
          <defs>
            <linearGradient id={`${uid}-spine`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-accent)"
                stopOpacity="0.55"
              />
              <stop
                offset="100%"
                stopColor="var(--color-accent)"
                stopOpacity="0.2"
              />
            </linearGradient>
          </defs>

          <g fill="none" strokeLinecap="round">
            {edges.map((edge) => {
              const from = byId[edge.from];
              const to = byId[edge.to];
              const d = edgePath(from, to);
              const lit = isLit(edge);
              return (
                <g
                  key={edge.id}
                  className={cn(
                    from.secondary || to.secondary ? "max-md:hidden" : "",
                  )}
                >
                  <path
                    d={d}
                    stroke={
                      lit
                        ? "var(--color-accent-line)"
                        : edge.spine
                          ? `url(#${uid}-spine)`
                          : "rgba(255,255,255,0.10)"
                    }
                    strokeWidth={edge.spine || lit ? 1.5 : 1}
                    className="transition-[stroke,stroke-width] duration-300"
                  />
                  {!reduced && (
                    <circle r="2" fill="var(--color-accent)" opacity="0.9">
                      <animateMotion
                        dur={edge.spine ? "3.4s" : "5.2s"}
                        begin={`${(parseInt(edge.id.slice(1), 10) - 1) * 0.75}s`}
                        repeatCount="indefinite"
                        path={d}
                        keyPoints="0;1"
                        keyTimes="0;1"
                        calcMode="spline"
                        keySplines="0.4 0 0.2 1"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;0.9;0.9;0"
                        keyTimes="0;0.12;0.78;1"
                        dur={edge.spine ? "3.4s" : "5.2s"}
                        begin={`${(parseInt(edge.id.slice(1), 10) - 1) * 0.75}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </g>

          {nodes.map((node) => {
            const isActive = activeId === node.id;
            return (
              <g
                key={node.id}
                tabIndex={0}
                role="button"
                aria-label={`${node.label}: ${node.detail}`}
                className={cn(
                  "cursor-default outline-none [&:focus-visible_rect]:stroke-accent",
                  node.secondary && "max-md:hidden",
                )}
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(node.id)}
                onBlur={() => setActiveId(null)}
              >
                <rect
                  x={node.x - W / 2}
                  y={node.y - H / 2}
                  width={W}
                  height={H}
                  rx="7"
                  fill={isActive ? "rgba(76,141,255,0.10)" : "#151518"}
                  stroke={
                    isActive
                      ? "var(--color-accent-line)"
                      : "rgba(255,255,255,0.10)"
                  }
                  strokeWidth="1"
                  className="transition-[fill,stroke] duration-300"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="mono select-none transition-[fill] duration-300"
                  fontSize="10"
                  letterSpacing="0.1em"
                  fill={
                    isActive
                      ? "var(--color-accent)"
                      : node.spine
                        ? "#f4f4f5"
                        : "#a1a1aa"
                  }
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="relative border-t border-line px-4 py-3 sm:px-5">
          <p
            aria-live="polite"
            className={cn(
              "min-h-[2.5rem] text-[0.8125rem] leading-relaxed transition-colors duration-200",
              active ? "text-muted" : "text-faint",
            )}
          >
            {active ? (
              <>
                <span className="mono mr-2 text-accent">{active.label}</span>
                {active.detail}
              </>
            ) : (
              <span className="mono text-[0.6875rem] tracking-wide">
                Hover or focus a node to inspect the layer.
              </span>
            )}
          </p>
        </div>
      </div>
    </figure>
  );
}
