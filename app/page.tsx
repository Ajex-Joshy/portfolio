import { HeroSection } from "@/components/hero/HeroSection";
import { MindSection } from "@/components/sections/MindSection";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MindSection />
      <ProjectsShowcase />
      <ContactSection />
    </>
  );
}
