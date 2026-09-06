import type { SkillGroupData } from "@/data/skills";
import { TechnologyBadge } from "@/components/TechnologyBadge";

export function SkillGroup({ group }: { group: SkillGroupData }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-colors duration-300 hover:border-line-strong hover:bg-card-hover">
      <h3 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-ink">
        {group.title}
      </h3>
      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-faint">
        {group.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {group.items.map((item) => (
          <li key={item}>
            <TechnologyBadge>{item}</TechnologyBadge>
          </li>
        ))}
      </ul>
    </div>
  );
}
