import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { STATS } from "@/data/constants";

export const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" data-testid="about-section" className="py-24 md:py-32 bg-[#0d3259] relative overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      {/* Decorative */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
                About Us
              </span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight mb-8"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Building Excellence<br />
              <span className="text-[#D4AF37]">Since 2011</span>
            </h2>
            
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              With over <span className="text-[#D4AF37] font-semibold">25 years of experience</span>, JK Infra Builders is a trusted name in infrastructure, 
              commercial, and residential projects. We deliver high-quality construction with a focus 
              on innovation, sustainability, and client satisfaction.
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Our skilled team ensures every project meets the highest standards of quality and safety. 
              From conception to completion, we are committed to building not just structures, 
              but lasting relationships with our clients.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className="counter-box p-6 text-center"
                >
                  <div 
                    className="text-3xl md:text-4xl font-bold text-[#D4AF37]"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {inView && <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />}
                  </div>
                  <p className="text-white/60 text-sm mt-2 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF37]/30" />
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
              alt="Construction Site"
              className="w-full h-[500px] object-cover relative"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] p-6">
              <p className="text-[#0A2647] font-bold text-4xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>25+</p>
              <p className="text-[#0A2647]/80 font-medium">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
