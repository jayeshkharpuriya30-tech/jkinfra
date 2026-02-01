import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Home, Building2, Briefcase, Wrench, PenTool, ClipboardList, Check } from "lucide-react";
import { SERVICES } from "@/data/constants";

const ICONS = [Home, Building2, Briefcase, Wrench, PenTool, ClipboardList];

export const ServicesSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" data-testid="services-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            What We Offer
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Our Services
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-100 p-8 hover:shadow-xl transition-all group relative overflow-hidden"
                data-testid={`service-card-${index}`}
              >
                <div className="absolute left-0 top-0 w-1 h-0 bg-[#F4D03F] group-hover:h-full transition-all duration-300" />
                <div className="w-14 h-14 bg-[#0A2647] flex items-center justify-center mb-6 group-hover:bg-[#F4D03F] transition-colors">
                  <Icon className="text-[#F4D03F] group-hover:text-[#0A2647] transition-colors" size={28} />
                </div>
                <h3 
                  className="text-xl font-bold text-[#0A2647] uppercase tracking-wide mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-center text-gray-500 text-sm">
                      <Check className="text-[#F4D03F] mr-2 flex-shrink-0" size={16} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
