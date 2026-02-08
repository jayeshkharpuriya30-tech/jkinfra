import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { STATS } from "@/data/constants";

export const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" data-testid="about-section" className="py-24 md:py-36 bg-white luxury-pattern relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#0A2647]/5 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
                About Us
              </span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2647] uppercase tracking-tight mb-8"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Building Excellence<br />
              <span className="text-[#D4AF37]">Since 2011</span>
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              With over <span className="text-[#0A2647] font-semibold">25 years of experience</span>, JK Infra Builders is a trusted name in infrastructure, 
              commercial, and residential projects. We deliver high-quality construction with a focus 
              on innovation, sustainability, and client satisfaction.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Our skilled team ensures every project meets the highest standards of quality and safety. 
              From conception to completion, we are committed to building not just structures, 
              but lasting relationships with our clients.
            </p>
            
            {/* Premium Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className="counter-premium p-6 text-center group"
                >
                  <div 
                    className="text-3xl md:text-4xl font-bold text-[#0A2647] group-hover:text-[#D4AF37] transition-colors"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {inView && (
                      <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                    )}
                  </div>
                  <p className="text-gray-500 text-sm mt-2 uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Premium frame effect */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#D4AF37]/30" />
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
                alt="Construction Site"
                className="w-full h-[550px] object-cover"
              />
              {/* Floating stat card */}
              <div className="absolute -bottom-8 -right-8 bg-[#0A2647] p-8 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#D4AF37] flex items-center justify-center">
                    <span className="text-[#0A2647] font-bold text-2xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>25+</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg uppercase tracking-wider">Years of</p>
                    <p className="text-[#D4AF37] font-bold text-xl uppercase">Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
