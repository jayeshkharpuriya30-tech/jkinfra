import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/data/constants";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/oxcehhtx_JK_infra_Logo_4-removebg-preview.png";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      data-testid="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2" 
          : "bg-gradient-to-b from-black/50 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}
            className="flex items-center"
            data-testid="nav-logo"
          >
            <img 
              src={LOGO_URL} 
              alt="JK Infra Logo" 
              className={`transition-all duration-300 ${isScrolled ? "h-12 md:h-14" : "h-14 md:h-16"}`}
            />
          </a>

          <div className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                data-testid={`nav-link-${link.id}`}
                className={`relative font-medium text-sm tracking-wider uppercase transition-all duration-300 group ${
                  isScrolled ? "text-[#0A2647]" : "text-white"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              data-testid="nav-cta-button"
              className="bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#0A2647] hover:from-[#E5C23A] hover:to-[#D4AF37] rounded-none uppercase tracking-widest font-bold px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#D4AF37]/30"
            >
              Get Quote
            </Button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
            className={`md:hidden p-2 ${isScrolled ? "text-[#0A2647]" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white shadow-lg"
            data-testid="mobile-menu"
          >
            <div className="px-4 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left py-2 text-[#0A2647] font-medium uppercase tracking-wider"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#0A2647] hover:from-[#E5C23A] hover:to-[#D4AF37] rounded-none uppercase tracking-widest font-bold"
              >
                Get Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
