import { motion } from "framer-motion";
import { ChevronRight, Award, Shield, Clock } from "lucide-react";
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
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/6k06vytn_bui1.jpeg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A2647]/95 via-[#0A2647]/85 to-[#1a3a5c]/80" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A2647] to-transparent" />
      
      {/* Gold accent line */}
      <div className="absolute left-0 top-1/4 w-1 h-48 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Premium badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-4 py-2 mb-6"
            >
              <Award className="text-[#D4AF37]" size={18} />
              <span className="text-[#D4AF37] font-semibold tracking-wider text-sm uppercase">
                Navi Mumbai's Premier Builder
              </span>
            </motion.div>

            <h1 
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-white uppercase tracking-tight leading-[1.1] mb-8"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Building Dreams,<br />
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#F4E4BC] to-[#D4AF37] bg-clip-text text-transparent">
                Crafting Legacy
              </span>
            </h1>
            
            <p className="text-white/70 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              With over <span className="text-[#D4AF37] font-semibold">25 years</span> of excellence, 
              we deliver premium residential, commercial, and infrastructure projects across Navi Mumbai.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                onClick={scrollToProjects}
                data-testid="hero-view-projects-btn"
                className="bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#0A2647] hover:from-[#E5C23A] hover:to-[#D4AF37] rounded-none uppercase tracking-widest font-bold px-10 py-7 text-base shadow-lg shadow-[#D4AF37]/25 hover:shadow-xl hover:shadow-[#D4AF37]/30 transition-all duration-300 group"
              >
                Explore Projects
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button
                onClick={scrollToContact}
                data-testid="hero-contact-btn"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-none uppercase tracking-widest font-bold px-10 py-7 text-base bg-transparent backdrop-blur-sm transition-all duration-300"
              >
                Get In Touch
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center">
                  <Award className="text-[#D4AF37]" size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">500+</p>
                  <p className="text-white/50 text-sm">Projects Delivered</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center">
                  <Shield className="text-[#D4AF37]" size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">2400+</p>
                  <p className="text-white/50 text-sm">Happy Families</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center">
                  <Clock className="text-[#D4AF37]" size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">25+</p>
                  <p className="text-white/50 text-sm">Years Legacy</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-[#D4AF37]/20 to-transparent blur-3xl" />
            <div className="relative border-2 border-[#D4AF37]/30 p-8">
              <img
                src="https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/ylx4iro0_bui2%20%281%29.jpeg"
                alt="JK Infra Project"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] px-6 py-4">
                <p className="text-[#0A2647] font-bold text-3xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>15L+</p>
                <p className="text-[#0A2647]/70 text-sm uppercase tracking-wider">Sq.Ft Built</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
