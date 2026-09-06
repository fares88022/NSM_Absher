import { skillGroups } from "@/data/skills";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillGroup } from "@/components/SkillGroup";
import { SystemDiagram } from "@/components/diagrams/SystemDiagram";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <Section id="skills" aria-label="Skills">
      <SectionHeading
        index="05"
        label="Skills"
        title="Organised by what it is for, not by how good I claim to be"
        description="No percentage bars. A number next to a technology tells a reader nothing they can act on."
      />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal as="li" key={group.id} delay={Math.min(index, 4) * 60}>
            <SkillGroup group={group} />
          </Reveal>
        ))}
      </ul>

      <div className="mt-20 border-t border-line pt-14">
        <SectionHeading
          label="System map"
          title="How I think about systems"
          description="A request does not stop at a layer boundary, so neither does the debugging."
        />
        <div className="mt-10">
          <SystemDiagram />
        </div>
      </div>
    </Section>
  );
}
