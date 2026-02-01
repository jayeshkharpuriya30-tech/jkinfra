import "@/App.css";
import { Toaster } from "sonner";
import { Navigation } from "@/sections/Navigation";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { FounderSection } from "@/sections/FounderSection";
import { MissionVisionSection } from "@/sections/MissionVisionSection";
import { AchievementsSection } from "@/sections/AchievementsSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { WhyChooseUsSection } from "@/sections/WhyChooseUsSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { ContactSection } from "@/sections/ContactSection";
import { Footer } from "@/sections/Footer";
import { WhatsAppButton, ScrollToTop } from "@/sections/FloatingButtons";

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FounderSection />
      <MissionVisionSection />
      <AchievementsSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}

export default App;
