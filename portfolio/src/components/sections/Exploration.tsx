import { exploration, profile } from "@/data/profile";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";

export function Exploration() {
  return (
    <Section
      id="exploration"
      aria-label="Current exploration"
      className="bg-surface/30"
    >
      <SectionHeading
        index="07"
        label="Current exploration"
        title="Currently exploring"
        description="Open threads rather than finished work — the things taking up the evenings right now."
      />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2">
        {exploration.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 70}>
            <div className="flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-colors duration-300 hover:border-line-strong hover:bg-card-hover">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
                />
                <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {item.body}
              </p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <TechnologyBadge>{tag}</TechnologyBadge>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal
        delay={120}
        className="mt-14 max-w-2xl rounded-xl border border-line bg-card p-6 sm:p-8"
      >
        <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em] text-ink">
          {profile.personal.heading}
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
          {profile.personal.body}
        </p>
      </Reveal>
    </Section>
  );
}
