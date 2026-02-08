import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote } from "lucide-react";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/oxcehhtx_JK_infra_Logo_4-removebg-preview.png";

export const FounderSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="founder-section" className="py-24 md:py-36 bg-[#0A2647] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
      <div className="absolute top-20 right-20 w-64 h-64 border border-[#D4AF37]/10 rotate-45" />
      <div className="absolute bottom-20 left-20 w-32 h-32 border border-[#D4AF37]/10 rotate-45" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto">
              {/* Gold frame */}
              <div className="absolute -inset-4 border-2 border-[#D4AF37]/30" />
              
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
                alt="Founder"
                className="w-full relative z-10"
              />
              
              {/* Quote card */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#D4AF37] to-[#B8960C] p-6 shadow-2xl z-20 max-w-xs">
                <Quote className="text-[#0A2647] mb-3" size={28} />
                <p className="text-[#0A2647] font-medium italic text-lg leading-relaxed">
                  "Work with integrity, build with purpose."
                </p>
                <p className="text-[#0A2647]/70 text-sm mt-3 font-semibold">— Mr. Dnyaneshwar Arjun Kharpuriya</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-[2px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
                Our Story
              </span>
            </div>
            
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight mb-8"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              The Vision Behind<br />
              <span className="text-[#D4AF37]">JK Infra</span>
            </h2>
            
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Founded in <span className="text-[#D4AF37] font-semibold">2011</span> under the leadership of Mr. Dnyaneshwar Arjun Kharpuriya, 
              JK Infra Builders & Developers stands as an epitome of trust, vision and 
              relentless dedication in the real estate industry.
            </p>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              With a humble beginning and a clear vision, Mr. Kharpuriya transformed 
              JK Infra from a small construction firm into one of Navi Mumbai's most 
              respected builders. His philosophy of transparency, quality, and customer 
              satisfaction continues to guide every project we undertake.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              Today, with over <span className="text-[#D4AF37] font-semibold">2,400 homes</span> delivered and <span className="text-[#D4AF37] font-semibold">15 lakh sq.ft</span> of constructed space, 
              JK Infra continues to build dreams while maintaining the highest standards of 
              integrity and excellence that our founder envisioned.
            </p>

            {/* Logo watermark */}
            <div className="mt-12 opacity-30">
              <img src={LOGO_URL} alt="JK Infra" className="h-16" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
