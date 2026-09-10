"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  collections,
  domains as allDomains,
  projects,
  type Domain,
} from "@/data/projects";
import { playground } from "@/data/playground";
import { ProjectCard, ProjectCardCompact } from "@/components/ProjectCard";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/cn";

type Filter = "ALL" | Domain;

const filters: Filter[] = ["ALL", ...allDomains];

export function ProjectExplorer() {
  const [filter, setFilter] = useState<Filter>("ALL");

  const matching = useMemo(
    () =>
      filter === "ALL"
        ? projects
        : projects.filter((project) => project.domains.includes(filter)),
    [filter],
  );

  const matchingPlayground = useMemo(
    () =>
      filter === "ALL"
        ? playground
        : playground.filter((entry) =>
            (entry.domains as readonly string[]).includes(filter),
          ),
    [filter],
  );

  const total = matching.length + matchingPlayground.length;
  const isFiltered = filter !== "ALL";

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="label-mono">Filter by domain</p>
          <p aria-live="polite" className="mono text-[0.6875rem] text-faint">
            {total} {total === 1 ? "project" : "projects"}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {filters.map((value) => {
            const isActive = filter === value;
            return (
              <li key={value}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(value)}
                  className={cn(
                    "mono rounded-md border px-3 py-2 text-[0.625rem] tracking-[0.1em] transition-colors duration-200",
                    isActive
                      ? "border-accent-line bg-accent-soft text-accent"
                      : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {value}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {total === 0 && (
        <p className="py-16 text-center text-[0.9375rem] text-muted">
          Nothing in this domain yet.
        </p>
      )}

      {/* Filtered: one flat grid. Unfiltered: grouped into collections. */}
      {isFiltered ? (
        <div className="py-10">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matching.map((project) => (
              <li key={project.slug}>
                <ProjectCardCompact project={project} />
              </li>
            ))}
            {matchingPlayground.map((entry) => (
              <li key={entry.id}>
                <PlaygroundCard
                  name={entry.name}
                  description={entry.description}
                  technologies={entry.technologies}
                  status={entry.status}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col gap-16 py-10">
          {collections.map((collection) => {
            const inCollection = projects.filter(
              (project) => project.collection === collection.id,
            );
            const featured = inCollection.filter((p) => p.tier === "featured");
            const additional = inCollection.filter(
              (p) => p.tier === "additional",
            );

            return (
              <section key={collection.id} aria-label={collection.title}>
                <Reveal>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {collection.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                    {collection.description}
                  </p>
                </Reveal>

                {featured.length > 0 && (
                  <ul className="mt-8 flex flex-col gap-4">
                    {featured.map((project) => (
                      <li key={project.slug}>
                        <ProjectCard project={project} />
                      </li>
                    ))}
                  </ul>
                )}

                {additional.length > 0 && (
                  <>
                    <p className="label-mono mt-10">Also in this area</p>
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {additional.map((project) => (
                        <li key={project.slug}>
                          <ProjectCardCompact project={project} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            );
          })}

          <section aria-label="Engineering Playground">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                Engineering Playground
              </h2>
              <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                Personal experiments — built to understand how something works
                rather than to ship it.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {playground.map((entry) => (
                <li key={entry.id}>
                  <PlaygroundCard
                    name={entry.name}
                    description={entry.description}
                    technologies={entry.technologies}
                    status={entry.status}
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}

function PlaygroundCard({
  name,
  description,
  technologies,
  status,
}: {
  name: string;
  description: string;
  technologies: readonly string[];
  status: string;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-card-hover">
      <span className="label-mono">{status}</span>
      <h3 className="mt-3 text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
        <Link href="/#playground" className="before:absolute before:inset-0">
          {name}
        </Link>
      </h3>
      <p className="mt-2.5 text-[0.875rem] leading-relaxed text-muted">
        {description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {technologies.slice(0, 4).map((tech) => (
          <li key={tech}>
            <TechnologyBadge>{tech}</TechnologyBadge>
          </li>
        ))}
      </ul>
      <p className="mono mt-auto pt-5 inline-flex items-center gap-1.5 text-[0.625rem] tracking-[0.1em] text-faint transition-colors duration-300 group-hover:text-accent">
        SEE THE PLAYGROUND
        <ArrowUpRight aria-hidden className="h-3 w-3" />
      </p>
    </article>
  );
}
