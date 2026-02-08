import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { ACHIEVEMENTS } from "@/data/constants";

export const AchievementsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      data-testid="achievements-section"
      className="py-24 md:py-32 bg-cover bg-center bg-fixed relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0A2647]/95" />
      
      {/* Gold accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-[#D4AF37]/20 rotate-45" />
      <div className="absolute bottom-20 right-20 w-48 h-48 border border-[#D4AF37]/10 rotate-12" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Our Track Record
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Milestones <span className="text-[#D4AF37]">Achieved</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37] bg-white/5 backdrop-blur-sm transition-all duration-300 group hover:bg-[#D4AF37]/10"
            >
              <div 
                className="text-4xl md:text-5xl font-bold text-[#D4AF37] mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {inView && <CountUp end={item.value} duration={2.5} suffix={item.suffix} />}
              </div>
              <p className="text-white/70 text-sm uppercase tracking-wider group-hover:text-white transition-colors">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
