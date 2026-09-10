import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Languages, MapPin } from "lucide-react";

import { philosophy, profile } from "@/data/profile";
import { certifications, education } from "@/data/experience";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CareerProgression } from "@/components/diagrams/CareerProgression";
import { Reveal } from "@/components/Reveal";
import { ContactCTA } from "@/components/ContactCTA";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Faris Alotaibi is an Application & Web Development Specialist in Riyadh working across enterprise applications, .NET development, APIs, healthcare and telecom systems, integration, and workflow automation.",
  path: "/about",
});

export default function AboutPage() {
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
            <p className="label-mono mt-8">{profile.positioning}</p>
            <h1 className="mt-4 max-w-3xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
              {profile.about.heading}
            </h1>
          </Reveal>
        </div>
      </section>

      <section aria-label="About" className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16">
          <Reveal className="max-w-2xl space-y-5">
            {profile.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[0.9375rem] leading-relaxed text-muted sm:text-base"
              >
                {paragraph}
              </p>
            ))}
            <p className="border-l-2 border-accent-line pl-5 text-[1.0625rem] leading-relaxed text-ink">
              {profile.about.closing}
            </p>
            <div className="pt-6">
              <p className="label-mono mb-5">How the work has progressed</p>
              <CareerProgression />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <dl className="space-y-6 rounded-xl border border-line bg-card p-6">
              <div>
                <dt className="label-mono flex items-center gap-2">
                  <MapPin aria-hidden className="h-3.5 w-3.5" />
                  Based in
                </dt>
                <dd className="mt-2 text-[0.9375rem] text-ink">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="label-mono flex items-center gap-2">
                  <Languages aria-hidden className="h-3.5 w-3.5" />
                  Languages
                </dt>
                <dd className="mt-2 text-[0.9375rem] text-ink">
                  {profile.languages.join(" · ")}
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="label-mono">Education</dt>
                {education.map((entry) => (
                  <dd key={entry.institution} className="mt-2">
                    <span className="block text-[0.9375rem] text-ink">
                      {entry.credential}
                    </span>
                    <span className="mt-1 block text-[0.8125rem] text-muted">
                      {entry.institution}, {entry.location}
                    </span>
                    <span className="mono mt-1 block text-[0.75rem] text-faint">
                      {entry.period}
                    </span>
                  </dd>
                ))}
              </div>
              <div className="border-t border-line pt-6">
                <dt className="label-mono">Certifications</dt>
                <dd>
                  <ul className="mt-3 space-y-2.5">
                    {certifications.map((certification) => (
                      <li
                        key={certification.name}
                        className="text-[0.8125rem] leading-snug"
                      >
                        <span className="text-muted">{certification.name}</span>
                        <span className="mono ml-1.5 text-[0.6875rem] text-faint">
                          {certification.issuer}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section
        aria-label="Engineering philosophy"
        className="border-t border-line py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <p className="label-mono">Engineering philosophy</p>
            <h2 className="mt-3 text-[1.75rem] font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Four things I keep coming back to
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {philosophy.map((principle, index) => (
              <Reveal
                as="li"
                key={principle.title}
                delay={index * 70}
                className="bg-card p-6 sm:p-7"
              >
                <span className="mono text-[0.6875rem] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-muted">
                  {principle.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-label="Experience"
        className="border-t border-line py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <p className="label-mono">Experience</p>
            <h2 className="mt-3 text-[1.75rem] font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Where the work has happened
            </h2>
          </Reveal>
          <div className="mt-12">
            <ExperienceTimeline />
          </div>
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
