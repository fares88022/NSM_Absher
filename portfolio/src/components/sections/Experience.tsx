import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export function Experience() {
  return (
    <Section id="experience" aria-label="Experience" className="bg-surface/30">
      <SectionHeading
        index="02"
        label="Experience"
        title="From healthcare applications to telecom platforms"
        description="Two environments, one direction: starting inside the application and steadily working outward towards the systems, integrations and processes it depends on."
      />
      <div className="mt-14">
        <ExperienceTimeline />
      </div>
    </Section>
  );
}
