import { profile } from "@/data/profile";

/**
 * The career arc as a progression strip. Each step is a capability that
 * carried into the next, so the order is meaningful — it reads left to right
 * on wide screens and top to bottom on narrow ones.
 */
export function CareerProgression() {
  const steps = profile.progression;

  return (
    <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-stretch">
      {steps.map((step, index) => (
        <li key={step.id} className="flex items-center gap-2 md:flex-1">
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-3 transition-colors duration-300 hover:border-line-strong md:flex-col md:items-start md:gap-2">
            <span className="mono shrink-0 text-[0.625rem] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mono text-[0.6875rem] leading-snug tracking-[0.06em] text-ink">
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <span
              aria-hidden
              className="mono shrink-0 text-white/25 max-md:rotate-90"
            >
              &rarr;
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
