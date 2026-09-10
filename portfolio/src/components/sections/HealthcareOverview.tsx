import { profile } from "@/data/profile";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { CapabilityTree } from "@/components/diagrams/CapabilityTree";
import { Reveal } from "@/components/Reveal";

export function HealthcareOverview() {
  const { heading, body } = profile.healthcareOverview;

  return (
    <Section
      id="healthcare"
      aria-label="Healthcare experience"
      className="bg-surface/30"
    >
      <SectionHeading
        index="03"
        label="Healthcare technology"
        title={heading}
        description={body}
      />
      <Reveal delay={80} className="mt-12">
        <CapabilityTree />
      </Reveal>
    </Section>
  );
}
