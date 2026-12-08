import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import SkillsSection from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
