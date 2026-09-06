import { roles } from "@/data/experience";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";

export function ExperienceTimeline() {
  return (
    <ol className="relative">
      {roles.map((role, index) => (
        <Reveal as="li" key={role.id} delay={index * 80} className="relative">
          <div className="grid gap-6 pb-12 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-10 lg:gap-16">
            <div className="relative sm:text-right">
              <p className="mono text-[0.75rem] tracking-wide text-accent">
                {role.period}
              </p>
              <p className="label-mono mt-2">{role.track}</p>
              {role.current && (
                <p className="mono mt-3 inline-flex items-center gap-2 text-[0.6875rem] text-muted sm:flex-row-reverse">
                  <span
                    aria-hidden
                    className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  Current
                </p>
              )}
            </div>

            <div className="relative border-l border-line pl-6 sm:pl-8">
              <span
                aria-hidden
                className="absolute -left-[4.5px] top-2 h-2 w-2 rounded-full border border-accent-line bg-ground"
              />
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                {role.title}
              </h3>
              <p className="mono mt-1 text-[0.8125rem] text-muted">
                {role.company}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                {role.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[0.875rem] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-white/25"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {role.focus.map((item) => (
                  <TechnologyBadge key={item}>{item}</TechnologyBadge>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
