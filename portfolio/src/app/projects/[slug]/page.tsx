import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { getProject, projects } from "@/data/projects";
import { ProjectArchitecture } from "@/components/diagrams/ProjectArchitecture";
import { SqlPreview } from "@/components/diagrams/SqlPreview";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";
import { ContactCTA } from "@/components/ContactCTA";
import { buildMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project)
    return buildMetadata({
      title: "Case study not found",
      path: `/projects/${slug}`,
    });

  return buildMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

function Block({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="border-t border-line pt-10">
      <p className="label-mono">{label}</p>
      <h2 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    about: project.category,
    keywords: project.technologies.join(", "),
    url: new URL(`/projects/${project.slug}`, profile.siteUrl).toString(),
    author: { "@type": "Person", name: profile.name },
  };

  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-line pt-32 pb-14 sm:pt-36">
          <div
            aria-hidden
            className="grid-backdrop fade-edges pointer-events-none absolute inset-0 opacity-70"
          />
          <div className="shell relative">
            <Reveal>
              <Link
                href="/projects"
                className="mono inline-flex items-center gap-2 text-[0.75rem] text-faint transition-colors duration-200 hover:text-muted"
              >
                <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
                Back to projects
              </Link>
            </Reveal>
            <Reveal delay={60}>
              <p className="label-mono mt-8">{project.category}</p>
              <h1 className="mt-4 max-w-3xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.75rem]">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                {project.tagline}
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-8 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <TechnologyBadge key={tech}>{tech}</TechnologyBadge>
              ))}
            </Reveal>
          </div>
        </header>

        <div className="shell py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-12">
              <Reveal as="section">
                <p className="label-mono">Overview</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink">
                  {project.summary}
                </p>
              </Reveal>

              <Block label="Problem" title="What made this hard">
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  {project.problem}
                </p>
              </Block>

              <Block label="Constraints" title="What could not be changed">
                <ul className="space-y-3">
                  {project.constraints.map((constraint) => (
                    <li
                      key={constraint}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      {constraint}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block label="Engineering approach" title="How it was built">
                <ol className="space-y-4">
                  {project.approach.map((step, stepIndex) => (
                    <li key={step} className="flex gap-4">
                      <span className="mono mt-[0.15rem] shrink-0 text-[0.6875rem] text-accent">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-muted">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block label="Challenges" title={project.challenge.title}>
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  {project.challenge.body}
                </p>
              </Block>

              <Block label="Solution" title="What resolved it">
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  {project.solution}
                </p>
              </Block>

              {project.slug === "billing-data-investigation" && (
                <Reveal as="section" className="border-t border-line pt-10">
                  <p className="label-mono">Illustrative query</p>
                  <p className="mt-3 mb-6 max-w-xl text-[0.875rem] leading-relaxed text-faint">
                    Sample data written for this page. No real account,
                    subscriber or customer record appears anywhere on this site.
                  </p>
                  <SqlPreview />
                </Reveal>
              )}

              <Block label="What I learned" title="Takeaways">
                <ul className="space-y-3">
                  {project.learned.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-white/25"
                      />
                      {lesson}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
              <div>
                <p className="label-mono mb-4">Architecture</p>
                <ProjectArchitecture architecture={project.architecture} />
              </div>

              <div className="rounded-xl border border-line bg-card p-6">
                <p className="label-mono">Capabilities</p>
                <ul className="mt-4 space-y-2.5">
                  {project.capabilities.map((capability) => (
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

              <div className="rounded-xl border border-line bg-card p-6">
                <p className="label-mono">Related technologies</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech}>
                      <TechnologyBadge tone="accent">{tech}</TechnologyBadge>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
          >
            <Link
              href="/projects"
              className="mono inline-flex items-center gap-2 text-[0.8125rem] text-muted transition-colors duration-200 hover:text-ink"
            >
              <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
              Back to projects
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group inline-flex items-center gap-2 text-[0.875rem] text-muted transition-colors duration-200 hover:text-ink"
            >
              <span className="label-mono">Next</span>
              {next.name}
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </nav>
        </div>
      </article>

      <section
        aria-label="Contact"
        className="border-t border-line py-20 sm:py-24"
      >
        <div className="shell">
          <ContactCTA />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
