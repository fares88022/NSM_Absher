import { profile } from "@/data/profile";

/**
 * The breadth of the healthcare-era work, drawn as a set of grouped branches.
 * Rendered with real list semantics so it reads correctly to a screen reader
 * rather than as ASCII art.
 */
export function CapabilityTree() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
      {profile.healthcareOverview.groups.map((group) => (
        <li key={group.id} className="bg-card p-6">
          <p className="mono text-[0.6875rem] tracking-[0.14em] text-accent">
            {group.label.toUpperCase()}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {group.items.map((item) => (
              <li key={item} className="flex items-baseline gap-3">
                <span
                  aria-hidden
                  className="mono shrink-0 text-[0.6875rem] text-white/25"
                >
                  &#9500;&#9472;
                </span>
                <span className="text-[0.875rem] leading-snug text-muted">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
