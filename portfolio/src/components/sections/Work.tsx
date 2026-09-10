import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { additionalProjects, featuredProjects } from "@/data/projects";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard, ProjectCardCompact } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export function Work() {
  return (
    <Section id="work" aria-label="Selected work">
      <SectionHeading
        index="04"
        label="Selected work"
        title="Case studies, not screenshots"
        description="Descriptions here are deliberately generic: the engineering is the interesting part, and client systems, data and specifications stay private."
      />

      <div className="mt-14 flex flex-col gap-4">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={Math.min(index, 3) * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <Reveal>
          <p className="label-mono">Additional professional projects</p>
          <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
            More of the same work at a smaller scale — each one still has its
            own case study.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={Math.min(index, 5) * 50}>
              <ProjectCardCompact project={project} />
            </Reveal>
          ))}
        </ul>
      </div>

      <Reveal delay={120} className="mt-12">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-[0.875rem] text-muted transition-colors duration-200 hover:border-accent-line hover:text-ink"
        >
          Browse all work by domain
          <ArrowRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
