import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote } from "lucide-react";

export const FounderSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="founder-section" className="py-20 md:py-32 bg-[#0A2647]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
              alt="Founder"
              className="w-full max-w-md mx-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-[#F4D03F] p-4 max-w-md mx-auto">
              <Quote className="text-[#0A2647] mb-2" size={24} />
              <p className="text-[#0A2647] font-medium italic">
                "Work with integrity, build with purpose."
              </p>
              <p className="text-[#0A2647]/70 text-sm mt-2">— Mr. Dnyaneshwar Arjun Kharpuriya</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              Our Story
            </p>
            <h2 
              className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              The Vision Behind JK Infra
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              Founded in 2011 under the leadership of Mr. Dnyaneshwar Arjun Kharpuriya, 
              JK Infra Builders & Developers stands as an epitome of trust, vision and 
              relentless dedication in the real estate industry.
            </p>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              With a humble beginning and a clear vision, Mr. Kharpuriya transformed 
              JK Infra from a small construction firm into one of Navi Mumbai's most 
              respected builders. His philosophy of transparency, quality, and customer 
              satisfaction continues to guide every project we undertake.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Today, with over 2,400 homes delivered and 15 lakh sq.ft of constructed space, 
              JK Infra continues to build dreams while maintaining the highest standards of 
              integrity and excellence that our founder envisioned.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
