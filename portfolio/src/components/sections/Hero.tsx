import Link from "next/link";
import { ArrowDown, ArrowRight, Github, Linkedin } from "lucide-react";

import { profile } from "@/data/profile";
import { HeroDiagram } from "@/components/diagrams/HeroDiagram";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal } from "@/components/Reveal";

const icons = { github: Github, linkedin: Linkedin } as const;

export function Hero() {
  const socials = profile.socials.filter(
    (social) => social.id !== "email" && social.url,
  );

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[85svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:min-h-[90svh]"
    >
      <div
        aria-hidden
        className="grid-backdrop fade-edges pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <Reveal>
              <p className="label-mono">{profile.heroLabel}</p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[3.25rem] lg:text-[3.75rem]">
                {profile.heroHeadline}
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {profile.heroDescription}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mono mt-5 text-[0.6875rem] leading-relaxed tracking-[0.08em] text-faint">
                {profile.specializationLine}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-[0.875rem] font-medium text-ground transition-opacity duration-200 hover:opacity-90"
                >
                  Explore my work
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="#experience"
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-[0.875rem] text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink"
                >
                  My experience
                </Link>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <StatusBadge label={profile.status} />
                <div className="flex items-center gap-1">
                  {socials.map((social) => {
                    const Icon = icons[social.id as keyof typeof icons];
                    return (
                      <a
                        key={social.id}
                        href={social.url as string}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${profile.name} on ${social.label}`}
                        className="grid h-9 w-9 place-items-center rounded-md text-faint transition-colors duration-200 hover:bg-white/[0.04] hover:text-ink"
                      >
                        <Icon aria-hidden className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <HeroDiagram />
          </Reveal>
        </div>

        <Reveal delay={400} className="mt-16 hidden lg:block">
          <a
            href="#about"
            className="mono inline-flex items-center gap-2 text-[0.6875rem] tracking-[0.14em] text-faint transition-colors duration-200 hover:text-muted"
          >
            <ArrowDown aria-hidden className="h-3.5 w-3.5" />
            SCROLL
          </a>
        </Reveal>
      </div>
    </section>
  );
}
