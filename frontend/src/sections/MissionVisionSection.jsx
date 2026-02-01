import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Building2, PenTool } from "lucide-react";

export const MissionVisionSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="mission-vision-section" className="py-20 md:py-32 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            What Drives Us
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Mission & Vision
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 border-l-4 border-[#F4D03F] hover:shadow-xl transition-shadow"
          >
            <div className="w-16 h-16 bg-[#0A2647] flex items-center justify-center mb-6">
              <Building2 className="text-[#F4D03F]" size={32} />
            </div>
            <h3 
              className="text-2xl md:text-3xl font-bold text-[#0A2647] uppercase mb-4"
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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-8 md:p-12 border-l-4 border-[#F4D03F] hover:shadow-xl transition-shadow"
          >
            <div className="w-16 h-16 bg-[#F4D03F] flex items-center justify-center mb-6">
              <PenTool className="text-[#0A2647]" size={32} />
            </div>
            <h3 
              className="text-2xl md:text-3xl font-bold text-white uppercase mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Our Vision
            </h3>
            <p className="text-white/80 text-lg leading-relaxed">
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
