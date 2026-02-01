import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { ACHIEVEMENTS } from "@/data/constants";

export const AchievementsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      data-testid="achievements-section"
      className="py-20 md:py-32 bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(10, 38, 71, 0.95), rgba(10, 38, 71, 0.85)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Our Track Record
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Company Achievements
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 border border-white/20 hover:border-[#F4D03F] transition-colors"
            >
              <div 
                className="text-4xl md:text-5xl font-bold text-[#F4D03F] mb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {inView && <CountUp end={item.value} duration={2.5} suffix={item.suffix} />}
              </div>
              <p className="text-white/80 text-sm uppercase tracking-wider">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
