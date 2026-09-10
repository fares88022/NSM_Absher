import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";
import { ProjectArchitecture } from "@/components/diagrams/ProjectArchitecture";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { cn } from "@/lib/cn";

/**
 * Featured card: category, name, one sentence, a few tags, and a link — plus a
 * compact architecture preview, which carries more than another paragraph would.
 */
export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative grid overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-card-hover sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div className="flex flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="label-mono">{project.category}</span>
          {project.org && (
            <span className="mono rounded border border-line px-1.5 py-0.5 text-[0.625rem] tracking-wide text-faint">
              {project.org}
            </span>
          )}
        </div>

        <h3 className="mt-3.5 text-xl font-semibold leading-tight tracking-[-0.015em] text-ink">
          <Link
            href={`/projects/${project.slug}`}
            className="before:absolute before:inset-0"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.scale && (
          <p className="mt-5 flex items-baseline gap-2.5">
            <span className="text-2xl font-semibold tracking-[-0.02em] text-accent">
              {project.scale.value}
            </span>
            <span className="text-[0.8125rem] text-muted">
              {project.scale.label}
            </span>
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <li key={tech}>
              <TechnologyBadge>{tech}</TechnologyBadge>
            </li>
          ))}
        </ul>

        <p className="mono mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.6875rem] tracking-[0.1em] text-accent">
          VIEW CASE STUDY
          <ArrowRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </p>
      </div>

      <div className="border-t border-line p-6 sm:border-l sm:border-t-0 sm:p-7">
        <p className="label-mono mb-4">Architecture</p>
        <ProjectArchitecture architecture={project.architecture} compact />
      </div>
    </article>
  );
}

/** Compact card for the wider archive of professional projects. */
export function ProjectCardCompact({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-card-hover",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <span className="label-mono">{project.category}</span>
        {project.org && (
          <span className="mono rounded border border-line px-1.5 py-0.5 text-[0.625rem] tracking-wide text-faint">
            {project.org}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-ink">
        <Link
          href={`/projects/${project.slug}`}
          className="before:absolute before:inset-0"
        >
          {project.name}
        </Link>
      </h3>

      <p className="mt-2.5 text-[0.875rem] leading-relaxed text-muted">
        {project.summary}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 4).map((tech) => (
          <li key={tech}>
            <TechnologyBadge>{tech}</TechnologyBadge>
          </li>
        ))}
      </ul>

      <p className="mono mt-auto pt-5 inline-flex items-center gap-1.5 text-[0.625rem] tracking-[0.1em] text-faint transition-colors duration-300 group-hover:text-accent">
        VIEW CASE STUDY
        <ArrowUpRight
          aria-hidden
          className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </p>
    </article>
  );
}
