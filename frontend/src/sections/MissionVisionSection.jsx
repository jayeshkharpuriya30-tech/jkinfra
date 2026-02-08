import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Building2, PenTool, Target, Eye } from "lucide-react";

export const MissionVisionSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="mission-vision-section" className="py-24 md:py-36 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              What Drives Us
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2647] uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Mission & <span className="text-[#D4AF37]">Vision</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 md:p-14 shadow-xl relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-[#D4AF37] to-[#B8960C] group-hover:h-full transition-all duration-500" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-20 h-20 bg-[#0A2647] flex items-center justify-center mb-8 group-hover:bg-[#D4AF37] transition-colors duration-300">
              <Target className="text-[#D4AF37] group-hover:text-[#0A2647] transition-colors" size={36} />
            </div>
            <h3 
              className="text-3xl md:text-4xl font-bold text-[#0A2647] uppercase mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Our Mission
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To develop exclusive and quality projects by demonstrating complete transparency, 
              delivering on commitments, and ensuring every client experiences the joy of owning 
              their dream space. We strive to exceed expectations through innovation and 
              unwavering dedication to excellence.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-10 md:p-14 shadow-xl relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-[#D4AF37] to-[#B8960C] group-hover:h-full transition-all duration-500" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl" />
            
            <div className="w-20 h-20 bg-[#D4AF37] flex items-center justify-center mb-8">
              <Eye className="text-[#0A2647]" size={36} />
            </div>
            <h3 
              className="text-3xl md:text-4xl font-bold text-white uppercase mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Our Vision
            </h3>
            <p className="text-white/70 text-lg leading-relaxed">
              To serve our customers with products that go beyond value for money, 
              creating sustainable living spaces that enhance quality of life. We envision 
              becoming the most trusted name in construction, known for transforming 
              landscapes while preserving communities and the environment.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
