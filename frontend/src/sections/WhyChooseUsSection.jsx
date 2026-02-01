import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/constants";

export const WhyChooseUsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="why-choose-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
              alt="Construction Excellence"
              className="w-full h-[500px] object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              Our Strengths
            </p>
            <h2 
              className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-8 relative pb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Why Choose Us
              <span className="absolute bottom-0 left-0 w-16 h-1 bg-[#F4D03F]"></span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {WHY_CHOOSE_US.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#F4D03F] flex items-center justify-center flex-shrink-0">
                    <Check className="text-[#0A2647]" size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0A2647]">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
