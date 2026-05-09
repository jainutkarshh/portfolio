import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { TechStackSection } from "@/components/sections/tech-stack";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects";
import { ExperienceSection } from "@/components/sections/experience";
import { PatentSection } from "@/components/sections/patent";
import { EducationSection } from "@/components/sections/education";
import { ContactSection, Footer } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-hidden">
      <HeroSection />
      <AboutSection />
      <TechStackSection />
      <FeaturedProjectsSection />
      <ExperienceSection />
      <PatentSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
