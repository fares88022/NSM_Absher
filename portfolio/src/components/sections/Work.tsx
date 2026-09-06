import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { projects } from "@/data/projects";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { SqlPreview } from "@/components/diagrams/SqlPreview";
import { deploymentLifecycle } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

export function Work() {
  return (
    <Section id="work" aria-label="Selected work">
      <SectionHeading
        index="03"
        label="Selected work"
        title="Case studies, not screenshots"
        description="Descriptions here are deliberately generic: the engineering is the interesting part, and client systems, data and specifications stay private."
      />

      <div className="mt-14 flex flex-col gap-6">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={Math.min(index, 3) * 60}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <div className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="label-mono">Data investigation, illustrated</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              A reconciliation query shaped like the ones used to chase billing
              discrepancies — comparing what was charged against what was
              synchronised, and ordering by the size of the gap.
            </p>
            <div className="mt-6">
              <SqlPreview />
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="min-w-0">
          <div className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="label-mono">Deployment lifecycle</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Shipping a .NET service to Linux is a sequence, and every step has
              its own failure modes. Knowing all six is what makes the last one
              uneventful.
            </p>
            <ol className="mt-8 flex flex-wrap items-center gap-2">
              {deploymentLifecycle.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  {index > 0 && (
                    <ArrowRight
                      aria-hidden
                      className="h-3 w-3 shrink-0 text-white/20"
                    />
                  )}
                  <span className="mono rounded-md border border-line bg-white/[0.02] px-3 py-2 text-[0.6875rem] tracking-[0.1em] text-muted">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[0.875rem] leading-relaxed text-faint">
              Build output stays separate from environment configuration; the
              service runs under systemd behind Nginx with TLS, bound to
              localhost so the proxy is the only public entry point.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={120} className="mt-12">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-[0.875rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
        >
          View all case studies
          <ArrowRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
