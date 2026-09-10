import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Reveal } from "@/components/Reveal";
import { ContactCTA } from "@/components/ContactCTA";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Engineering case studies covering telecom activation and integration, SIM and eSIM workflows, enterprise healthcare portals, HR and compliance systems, and Camunda workflow automation.",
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
              Enterprise applications, healthcare portals, workflow automation,
              telecom platforms, APIs and integrations — each written as an
              engineering case study. Client systems, data and specifications
              stay private throughout.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="All work" className="py-14 sm:py-16">
        <div className="shell">
          <ProjectExplorer />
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
