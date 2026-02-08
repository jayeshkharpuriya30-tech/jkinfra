import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TESTIMONIALS } from "@/data/constants";

export const TestimonialsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="testimonials-section" className="py-24 md:py-32 bg-[#0A2647] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Client Feedback
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            What Our <span className="text-[#D4AF37]">Clients Say</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="premium-card p-8 relative"
              data-testid={`testimonial-card-${index}`}
            >
              <span 
                className="absolute top-4 left-6 text-7xl text-[#D4AF37] opacity-20 font-serif"
              >
                "
              </span>
              
              <div className="flex mb-4 relative z-10">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-[#D4AF37]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-white/70 mb-6 relative z-10 leading-relaxed">"{testimonial.text}"</p>
              
              <div className="border-t border-white/10 pt-4 relative z-10">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-[#D4AF37] text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
