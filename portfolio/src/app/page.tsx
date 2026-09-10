import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { HealthcareOverview } from "@/components/sections/HealthcareOverview";
import { Work } from "@/components/sections/Work";
import { Playground } from "@/components/sections/Playground";
import { Skills } from "@/components/sections/Skills";
import { Exploration } from "@/components/sections/Exploration";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <HealthcareOverview />
      <Work />
      <Playground />
      <Skills />
      <Exploration />
      <Contact />
    </>
  );
}
