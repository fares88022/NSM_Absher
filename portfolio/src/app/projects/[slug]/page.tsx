import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { getProject, projects } from "@/data/projects";
import { ProjectArchitecture } from "@/components/diagrams/ProjectArchitecture";
import { WorkflowDiagram } from "@/components/diagrams/WorkflowDiagram";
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
  if (!project) {
    return buildMetadata({
      title: "Case study not found",
      path: `/projects/${slug}`,
    });
  }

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

function Bullets({
  items,
  tone = "accent",
}: {
  items: string[];
  tone?: "accent" | "muted";
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
        >
          <span
            aria-hidden
            className={`mt-[0.55rem] h-1 w-1 shrink-0 rounded-full ${
              tone === "accent" ? "bg-accent" : "bg-white/25"
            }`}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((entry) => entry.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const related = (project.related ?? [])
    .map((relatedSlug) => getProject(relatedSlug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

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
            className="grid-backdrop fade-edges pointer-events-none absolute inset-0"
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
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="label-mono">{project.category}</p>
                {project.org && (
                  <span className="mono rounded border border-line px-1.5 py-0.5 text-[0.625rem] tracking-wide text-faint">
                    {project.org}
                  </span>
                )}
              </div>
              <h1 className="mt-4 max-w-3xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.75rem]">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                {project.summary}
              </p>
            </Reveal>

            {project.scale && (
              <Reveal delay={100}>
                <div className="mt-8 inline-flex items-baseline gap-4 rounded-xl border border-accent-line bg-accent-soft px-6 py-4">
                  <span className="text-4xl font-semibold tracking-[-0.03em] text-accent sm:text-5xl">
                    {project.scale.value}
                  </span>
                  <span className="text-[0.9375rem] text-muted">
                    {project.scale.label}
                  </span>
                </div>
              </Reveal>
            )}

            <Reveal delay={140} className="mt-8 flex flex-wrap gap-1.5">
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
                  {project.overview}
                </p>
              </Reveal>

              <Block label="Problem" title="What made this hard">
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  {project.problem}
                </p>
              </Block>

              {project.constraints && (
                <Block label="Constraints" title="What could not be changed">
                  <Bullets items={project.constraints} />
                </Block>
              )}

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

              {project.challenge && (
                <Block label="Challenges" title={project.challenge.title}>
                  <p className="text-[0.9375rem] leading-relaxed text-muted">
                    {project.challenge.body}
                  </p>
                </Block>
              )}

              {project.solution && (
                <Block label="Solution" title="What resolved it">
                  <p className="text-[0.9375rem] leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </Block>
              )}

              {project.slug === "enterprise-workflow-automation" && (
                <Reveal as="section" className="border-t border-line pt-10">
                  <p className="label-mono">Workflow shape</p>
                  <h2 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                    What an automated process looks like
                  </h2>
                  <div className="mt-6">
                    <WorkflowDiagram />
                  </div>
                </Reveal>
              )}

              {project.learned && (
                <Block label="What I learned" title="Takeaways">
                  <Bullets items={project.learned} tone="muted" />
                </Block>
              )}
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

              {related.length > 0 && (
                <div className="rounded-xl border border-line bg-card p-6">
                  <p className="label-mono">Related work</p>
                  <ul className="mt-4 space-y-3">
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <Link
                          href={`/projects/${entry.slug}`}
                          className="group flex items-baseline gap-2 text-[0.875rem] leading-snug text-muted transition-colors duration-200 hover:text-ink"
                        >
                          <ArrowRight
                            aria-hidden
                            className="mt-1 h-3 w-3 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                          {entry.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
