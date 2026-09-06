import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";
import { ProjectArchitecture } from "@/components/diagrams/ProjectArchitecture";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { cn } from "@/lib/cn";

export function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project;
  index?: number;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative grid overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-card-hover lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3">
          {typeof index === "number" && (
            <span className="mono text-[0.6875rem] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <span className="label-mono">{project.category}</span>
        </div>

        <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-2xl">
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

        <dl className="mt-6 space-y-4 border-t border-line pt-6">
          <div>
            <dt className="label-mono">Problem</dt>
            <dd className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">
              {project.problem}
            </dd>
          </div>
          <div>
            <dt className="label-mono">Engineering approach</dt>
            <dd className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">
              {project.approach[0]}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechnologyBadge key={tech}>{tech}</TechnologyBadge>
          ))}
        </div>

        <p className="mt-7 inline-flex items-center gap-1.5 text-[0.875rem] text-accent">
          Read the case study
          <ArrowUpRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </p>
      </div>

      <div className="border-t border-line p-6 sm:p-8 lg:border-l lg:border-t-0">
        <p className="label-mono mb-4">Architecture</p>
        <ProjectArchitecture architecture={project.architecture} compact />
        <ul className="mt-5 space-y-2">
          {project.capabilities.slice(0, 3).map((capability) => (
            <li
              key={capability}
              className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-muted"
            >
              <span
                aria-hidden
                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
