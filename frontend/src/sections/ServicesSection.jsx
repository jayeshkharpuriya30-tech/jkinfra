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
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-100 p-8 hover:shadow-xl transition-all group relative overflow-hidden"
              data-testid={`service-card-${index}`}
            >
              <div className="absolute left-0 top-0 w-1 h-0 bg-[#F4D03F] group-hover:h-full transition-all duration-300" />
              <div className="w-14 h-14 bg-[#0A2647] flex items-center justify-center mb-6 group-hover:bg-[#F4D03F] transition-colors">
                <ServiceIcon iconName={service.icon} className="text-[#F4D03F] group-hover:text-[#0A2647] transition-colors" />
              </div>
              <h3 
                className="text-xl font-bold text-[#0A2647] uppercase tracking-wide mb-3"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-500 text-sm">
                  <Check className="text-[#F4D03F] mr-2 flex-shrink-0" size={16} />
                  {service.points[0]}
                </li>
                <li className="flex items-center text-gray-500 text-sm">
                  <Check className="text-[#F4D03F] mr-2 flex-shrink-0" size={16} />
                  {service.points[1]}
                </li>
                <li className="flex items-center text-gray-500 text-sm">
                  <Check className="text-[#F4D03F] mr-2 flex-shrink-0" size={16} />
                  {service.points[2]}
                </li>
                <li className="flex items-center text-gray-500 text-sm">
                  <Check className="text-[#F4D03F] mr-2 flex-shrink-0" size={16} />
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
