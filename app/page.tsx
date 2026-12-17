import { HeroSection } from "@/components/hero/HeroSection";
import { MindSection } from "@/components/sections/MindSection";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { JourneySection } from "@/components/experience/JourneySection";
import { ToolboxSection } from "@/components/skills/ToolboxSection";
import { NowBuildingSection } from "@/components/sections/NowBuildingSection";
import { NotesPreviewSection } from "@/components/notes/NotesPreviewSection";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MindSection />
      <ProjectsShowcase />
      <JourneySection />
      <ToolboxSection />
      <NowBuildingSection />
      <NotesPreviewSection />
      <ContactSection />
    </>
  );
}
