import { Cpu, Sparkles } from "lucide-react";

import { playground } from "@/data/playground";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Hexapod } from "@/components/diagrams/Hexapod";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";

const icons = { hardware: Cpu, software: Sparkles } as const;

export function Playground() {
  return (
    <Section
      id="playground"
      aria-label="Engineering playground"
      className="bg-surface/30"
    >
      <SectionHeading
        index="05"
        label="Engineering playground"
        title="Things I build because I want to understand how they work"
        description="Not production systems, and not claimed expertise — this is where the learning happens before it becomes useful anywhere else."
      />

      <div className="mt-14 flex flex-col gap-6">
        {playground.map((project, index) => {
          const Icon = icons[project.kind];
          return (
            <Reveal key={project.id} delay={index * 80}>
              <article className="rounded-2xl border border-line bg-card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.02] text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <span className="mono rounded-full border border-line px-3 py-1.5 text-[0.625rem] tracking-[0.1em] text-faint">
                    {project.status.toUpperCase()}
                  </span>
                </div>

                {project.id === "hexapod" && (
                  <div className="mt-8">
                    <Hexapod />
                  </div>
                )}

                <div className="mt-8 grid gap-8 border-t border-line pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <div>
                    <p className="label-mono">Notes from the bench</p>
                    <ul className="mt-3 space-y-2.5">
                      {project.notes.map((note) => (
                        <li
                          key={note}
                          className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label-mono">Working with</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <TechnologyBadge>{tech}</TechnologyBadge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
