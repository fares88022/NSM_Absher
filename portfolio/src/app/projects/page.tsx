import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { ContactCTA } from "@/components/ContactCTA";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Engineering case studies covering telecom activation and integration, API gateways, operational tooling, enterprise data investigation, and Linux deployment of .NET services.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-32 pb-16 sm:pt-36">
        <div
          aria-hidden
          className="grid-backdrop fade-edges pointer-events-none absolute inset-0 opacity-70"
        />
        <div className="shell relative">
          <Reveal>
            <Link
              href="/"
              className="mono inline-flex items-center gap-2 text-[0.75rem] text-faint transition-colors duration-200 hover:text-muted"
            >
              <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
              Home
            </Link>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="mt-6 max-w-3xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
              Selected work
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              Each of these is written as an engineering case study: the
              problem, the constraints, the approach, and what it took to make
              it work. Client systems, data and specifications stay private
              throughout.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Case studies" className="py-16 sm:py-20">
        <div className="shell flex flex-col gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index, 3) * 60}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section
        aria-label="Contact"
        className="border-t border-line py-20 sm:py-24"
      >
        <div className="shell">
          <ContactCTA />
        </div>
      </section>
    </>
  );
}
