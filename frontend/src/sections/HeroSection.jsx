import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10, 38, 71, 0.85), rgba(10, 38, 71, 0.75)), url('https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/6k06vytn_bui1.jpeg')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Navi Mumbai's Premier Builder
          </p>
          <h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Building Dreams,<br />
            <span className="text-[#F4D03F]">Crafting Reality</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
            With over 25 years of excellence, we deliver premium residential, commercial, 
            and infrastructure projects across Navi Mumbai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToProjects}
              data-testid="hero-view-projects-btn"
              className="bg-[#F4D03F] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold px-8 py-6 text-base"
            >
              View Projects
              <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={scrollToContact}
              data-testid="hero-contact-btn"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A2647] rounded-none uppercase tracking-widest font-bold px-8 py-6 text-base bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#F4D03F] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
