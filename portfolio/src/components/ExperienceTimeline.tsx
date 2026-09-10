import { phases, roles } from "@/data/experience";
import { TechnologyBadge } from "@/components/TechnologyBadge";
import { Reveal } from "@/components/Reveal";

export function ExperienceTimeline() {
  return (
    <div className="flex flex-col gap-12">
      {phases.map((phase) => {
        const phaseRoles = roles.filter((role) => role.phase === phase.label);
        if (!phaseRoles.length) return null;

        return (
          <section key={phase.id} aria-label={phase.label}>
            <Reveal className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-4">
              <h3 className="mono text-[0.75rem] tracking-[0.14em] text-accent">
                {phase.label.toUpperCase()}
              </h3>
              <p className="text-[0.8125rem] text-faint">{phase.note}</p>
            </Reveal>

            <ol className="relative">
              {phaseRoles.map((role, index) => (
                <Reveal
                  as="li"
                  key={role.id}
                  delay={index * 80}
                  className="relative"
                >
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
                          Current position
                        </p>
                      )}
                    </div>

                    <div className="relative border-l border-line pl-6 sm:pl-8">
                      <span
                        aria-hidden
                        className="absolute -left-[4.5px] top-2 h-2 w-2 rounded-full border border-accent-line bg-ground"
                      />
                      <h4 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                        {role.title}
                      </h4>
                      {role.company && (
                        <p className="mono mt-1 text-[0.8125rem] text-muted">
                          {role.company}
                        </p>
                      )}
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

                      {role.systems && (
                        <div className="mt-6 rounded-lg border border-line bg-white/[0.02] p-4">
                          <p className="label-mono">Selected systems</p>
                          <ul className="mt-3 flex flex-wrap gap-1.5">
                            {role.systems.map((system) => (
                              <li key={system}>
                                <TechnologyBadge tone="accent">
                                  {system}
                                </TechnologyBadge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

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
          </section>
        );
      })}
    </div>
  );
}
