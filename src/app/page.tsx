import HeaderSection from "@/components/sections/HeaderSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";
import HeroVideo from "@/components/sections/HeroVideo";
import ExperienceSection2 from "@/components/sections/ExperienceSection2";


export default function Home() {
  return (
    <main className="min-h-screen font-helvetica relative">
      {/* 🔥 HERO VIDEO TOP SECTION */}
      <HeroVideo />

      {/* PAGE CONTENT */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20 space-y-12 sm:space-y-20">
        <HeaderSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
        <ExperienceSection2 />

      </div>

      <FooterSection />
    </main>
  );
}
