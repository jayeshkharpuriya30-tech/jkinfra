import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Home, Building2, Briefcase, Wrench, PenTool, ClipboardList, Check } from "lucide-react";

const services = [
  {
    icon: "home",
    title: "Residential Construction",
    description: "Premium residential projects with modern amenities and quality construction.",
    points: ["Custom Home Design", "Apartment Complexes", "Villa Projects", "Affordable Housing"]
  },
  {
    icon: "building",
    title: "Commercial Projects",
    description: "State-of-the-art commercial spaces designed for business success.",
    points: ["Office Buildings", "Shopping Complexes", "Retail Spaces", "Business Parks"]
  },
  {
    icon: "briefcase",
    title: "Infrastructure Development",
    description: "Large-scale infrastructure projects that shape the urban landscape.",
    points: ["Bridges & Flyovers", "Road Construction", "Public Facilities", "Urban Development"]
  },
  {
    icon: "wrench",
    title: "Renovation & Maintenance",
    description: "Comprehensive renovation services to transform existing structures.",
    points: ["Building Renovation", "Structural Repairs", "Facade Upgrades", "Maintenance Contracts"]
  },
  {
    icon: "pen",
    title: "Architectural Design",
    description: "Innovative architectural solutions that blend form and function.",
    points: ["Concept Design", "3D Visualization", "Interior Planning", "Landscape Design"]
  },
  {
    icon: "clipboard",
    title: "Project Management",
    description: "End-to-end project management ensuring timely and quality delivery.",
    points: ["Cost Estimation", "Timeline Planning", "Quality Control", "Risk Management"]
  },
];

const ServiceIcon = ({ iconName, className }) => {
  switch(iconName) {
    case "home": return <Home className={className} size={28} />;
    case "building": return <Building2 className={className} size={28} />;
    case "briefcase": return <Briefcase className={className} size={28} />;
    case "wrench": return <Wrench className={className} size={28} />;
    case "pen": return <PenTool className={className} size={28} />;
    case "clipboard": return <ClipboardList className={className} size={28} />;
    default: return <Home className={className} size={28} />;
  }
};

export const ServicesSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" data-testid="services-section" className="py-24 md:py-32 bg-[#0d3259] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              What We Offer
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Our <span className="text-[#D4AF37]">Services</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="premium-card p-8 group"
              data-testid={`service-card-${index}`}
            >
              <div className="w-14 h-14 bg-[#D4AF37] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ServiceIcon iconName={service.icon} className="text-[#0A2647]" />
              </div>
              <h3 
                className="text-xl font-bold text-white uppercase tracking-wide mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="text-white/60 mb-5 text-sm">{service.description}</p>
              <ul className="space-y-2">
                <li className="flex items-center text-white/50 text-sm">
                  <Check className="text-[#D4AF37] mr-2 flex-shrink-0" size={14} />
                  {service.points[0]}
                </li>
                <li className="flex items-center text-white/50 text-sm">
                  <Check className="text-[#D4AF37] mr-2 flex-shrink-0" size={14} />
                  {service.points[1]}
                </li>
                <li className="flex items-center text-white/50 text-sm">
                  <Check className="text-[#D4AF37] mr-2 flex-shrink-0" size={14} />
                  {service.points[2]}
                </li>
                <li className="flex items-center text-white/50 text-sm">
                  <Check className="text-[#D4AF37] mr-2 flex-shrink-0" size={14} />
                  {service.points[3]}
                </li>
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
