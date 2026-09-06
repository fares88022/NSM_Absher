import { Section } from "@/components/Section";
import { ContactCTA } from "@/components/ContactCTA";

export function Contact() {
  return (
    <Section id="contact" aria-label="Contact" className="py-24 sm:py-32">
      <ContactCTA />
    </Section>
  );
}
