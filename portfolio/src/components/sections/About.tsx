import { MapPin, Languages } from "lucide-react";

import { philosophy, profile } from "@/data/profile";
import { CareerProgression } from "@/components/diagrams/CareerProgression";
import { certifications, education } from "@/data/experience";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <Section id="about" aria-label="About">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16">
        <div>
          <SectionHeading
            index="01"
            label="About"
            title={profile.about.heading}
          />

          <Reveal delay={80} className="mt-8 max-w-2xl space-y-5">
            {profile.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[0.9375rem] leading-relaxed text-muted sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal
            delay={160}
            className="mt-8 max-w-2xl border-l-2 border-accent-line pl-5"
          >
            <p className="text-[1.0625rem] leading-relaxed text-ink">
              {profile.about.closing}
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-12">
            <p className="label-mono mb-5">How the work has progressed</p>
            <CareerProgression />
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:pt-2">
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

      <div className="mt-20 border-t border-line pt-14">
        <SectionHeading
          label="Engineering philosophy"
          title="Four things I keep coming back to"
        />
        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {philosophy.map((principle, index) => (
            <Reveal
              as="li"
              key={principle.title}
              delay={index * 70}
              className="bg-card p-6 transition-colors duration-300 hover:bg-card-hover sm:p-7"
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
    </Section>
  );
}
