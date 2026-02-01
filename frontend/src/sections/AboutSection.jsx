import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { STATS } from "@/data/constants";

export const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" data-testid="about-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              About Us
            </p>
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-6 relative pb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              About JK Infra Builders
              <span className="absolute bottom-0 left-0 w-16 h-1 bg-[#F4D03F]"></span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6 mt-10">
              With over 25 years of experience, JK Infra Builders is a trusted name in infrastructure, 
              commercial, and residential projects. We deliver high-quality construction with a focus 
              on innovation, sustainability, and client satisfaction.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our skilled team ensures every project meets the highest standards of quality and safety. 
              From conception to completion, we are committed to building not just structures, 
              but lasting relationships with our clients.
            </p>
            
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat, index) => (
                <div key={index} className="bg-[#F8FAFC] p-4 text-center group hover:bg-[#0A2647] transition-colors duration-300">
                  <div className="text-3xl md:text-4xl font-bold text-[#0A2647] group-hover:text-[#F4D03F] transition-colors">
                    {inView && (
                      <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mt-1 group-hover:text-white transition-colors">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
              alt="Construction Site"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#F4D03F] p-6">
              <p className="text-[#0A2647] font-bold text-4xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>25+</p>
              <p className="text-[#0A2647] font-medium">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
