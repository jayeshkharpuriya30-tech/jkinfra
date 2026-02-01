import "@/App.css";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { 
  Building2, 
  Home, 
  Briefcase, 
  Wrench, 
  PenTool, 
  ClipboardList,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  Menu,
  X,
  ArrowUp,
  Check,
  Quote,
  MessageCircle
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Toaster, toast } from "sonner";

// Constants
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

const ACHIEVEMENTS = [
  { value: 15, suffix: "+", label: "Years of Perfection" },
  { value: 16, suffix: "+", label: "Completed Projects" },
  { value: 15, suffix: "L+", label: "Sq.Ft Completed" },
  { value: 2, suffix: "", label: "Ongoing Projects" },
  { value: 2400, suffix: "+", label: "Homes Delivered" },
  { value: 1, suffix: "", label: "Upcoming Project" },
];

const SERVICES = [
  {
    icon: Home,
    title: "Residential Construction",
    description: "Premium residential projects with modern amenities and quality construction.",
    points: ["Custom Home Design", "Apartment Complexes", "Villa Projects", "Affordable Housing"]
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description: "State-of-the-art commercial spaces designed for business success.",
    points: ["Office Buildings", "Shopping Complexes", "Retail Spaces", "Business Parks"]
  },
  {
    icon: Briefcase,
    title: "Infrastructure Development",
    description: "Large-scale infrastructure projects that shape the urban landscape.",
    points: ["Bridges & Flyovers", "Road Construction", "Public Facilities", "Urban Development"]
  },
  {
    icon: Wrench,
    title: "Renovation & Maintenance",
    description: "Comprehensive renovation services to transform existing structures.",
    points: ["Building Renovation", "Structural Repairs", "Facade Upgrades", "Maintenance Contracts"]
  },
  {
    icon: PenTool,
    title: "Architectural Design",
    description: "Innovative architectural solutions that blend form and function.",
    points: ["Concept Design", "3D Visualization", "Interior Planning", "Landscape Design"]
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "End-to-end project management ensuring timely and quality delivery.",
    points: ["Cost Estimation", "Timeline Planning", "Quality Control", "Risk Management"]
  },
];

const PROJECTS = [
  {
    id: 1,
    name: "JK Heights",
    category: "Residential",
    location: "Ambernath",
    specs: "60 Flats • 45,000 sq.ft",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/6k06vytn_bui1.jpeg"
  },
  {
    id: 2,
    name: "JK Plaza",
    category: "Commercial",
    location: "Badlapur",
    specs: "12 Floors • 25,000 sq.ft",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/ylx4iro0_bui2%20%281%29.jpeg"
  },
  {
    id: 3,
    name: "JK Residency",
    category: "Residential",
    location: "Ambernath",
    specs: "48 Flats • 38,000 sq.ft",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/9wy9fg50_bui3%20%281%29.jpeg"
  },
  {
    id: 4,
    name: "JK Villa",
    category: "Residential",
    location: "Panvel",
    specs: "15 Villas • 20,000 sq.ft",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/y35kq2cn_bui3%20%282%29.jpeg"
  },
  {
    id: 5,
    name: "JK Mall",
    category: "Commercial",
    location: "Kharghar",
    specs: "50 Shops • 30,000 sq.ft",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/mbrza7b7_bui3%20%283%29.jpeg"
  },
  {
    id: 6,
    name: "JK Prime",
    category: "Commercial",
    location: "Badlapur",
    specs: "Commercial Complex",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/cio824v5_bui3%20%284%29.jpeg"
  },
  {
    id: 7,
    name: "Sunrise Apartments",
    category: "Residential",
    location: "Badlapur",
    specs: "Premium Apartments",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/xvzb9jkw_bui3.jpeg"
  },
  {
    id: 8,
    name: "Panvel Plaza",
    category: "Commercial",
    location: "Panvel",
    specs: "Commercial Hub",
    image: "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/oux4x5dr_bui4.jpeg"
  },
];

const WHY_CHOOSE_US = [
  { title: "Timely Delivery", desc: "Projects completed on schedule, every time" },
  { title: "Complete Transparency", desc: "Clear communication throughout the process" },
  { title: "Quality Materials", desc: "Only the finest materials from trusted suppliers" },
  { title: "Experienced Engineers", desc: "Skilled professionals with decades of expertise" },
  { title: "Customer First", desc: "Your vision and satisfaction are our priority" },
  { title: "Sustainable Construction", desc: "Eco-friendly practices for a better tomorrow" },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    role: "Homeowner, JK Heights",
    text: "JK Infra exceeded all our expectations. The quality of construction and attention to detail in our apartment is remarkable. They delivered on time and the after-sales service is excellent.",
    rating: 5
  },
  {
    name: "Priya Mehta",
    role: "Business Owner, JK Plaza",
    text: "Our commercial space at JK Plaza is exactly what we envisioned. The team was professional, responsive, and made the entire process smooth. Highly recommended for commercial projects.",
    rating: 5
  },
  {
    name: "Amit Patel",
    role: "Investor",
    text: "I've invested in multiple JK Infra projects and have always seen excellent returns. Their commitment to quality and timely delivery makes them a trustworthy partner for real estate investments.",
    rating: 5
  },
];

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      data-testid="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "nav-solid py-3" : "nav-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollToSection("home"); }}
            className="flex items-center space-x-2"
            data-testid="nav-logo"
          >
            <div className={`font-bold text-2xl md:text-3xl tracking-tight ${isScrolled ? "text-[#0A2647]" : "text-white"}`}>
              <span className="font-extrabold">JK</span>
              <span className="text-[#F4D03F]"> INFRA</span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                data-testid={`nav-link-${link.id}`}
                className={`font-medium text-sm tracking-wider uppercase transition-colors hover:text-[#F4D03F] ${
                  isScrolled ? "text-[#0A2647]" : "text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              data-testid="nav-cta-button"
              className="bg-[#F4D03F] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold px-6 py-2"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
            className={`md:hidden p-2 ${isScrolled ? "text-[#0A2647]" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white shadow-lg"
            data-testid="mobile-menu"
          >
            <div className="px-4 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left py-2 text-[#0A2647] font-medium uppercase tracking-wider"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-[#F4D03F] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold"
              >
                Get Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center hero-parallax"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(10, 38, 71, 0.85), rgba(10, 38, 71, 0.75)), url('https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/6k06vytn_bui1.jpeg')`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Navi Mumbai's Premier Builder
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-none mb-6">
            Building Dreams,<br />
            <span className="text-[#F4D03F]">Crafting Reality</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
            With over 25 years of excellence, we deliver premium residential, commercial, 
            and infrastructure projects across Navi Mumbai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToProjects}
              data-testid="hero-view-projects-btn"
              className="bg-[#F4D03F] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold px-8 py-6 text-base"
            >
              View Projects
              <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={scrollToContact}
              data-testid="hero-contact-btn"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#0A2647] rounded-none uppercase tracking-widest font-bold px-8 py-6 text-base bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#F4D03F] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" data-testid="about-section" className="py-20 md:py-32 bg-white texture-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              About Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-6 accent-bar">
              About JK Infra Builders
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
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((stat, index) => (
                <div key={index} className="counter-box bg-[#F8FAFC] p-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#0A2647]">
                    {inView && (
                      <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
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
              <p className="text-[#0A2647] font-bold text-4xl">25+</p>
              <p className="text-[#0A2647] font-medium">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Founder Story Section
const FounderSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="founder-section" className="py-20 md:py-32 bg-[#0A2647]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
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

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              Our Story
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-6">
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

// Mission Vision Section
const MissionVisionSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="mission-vision-section" className="py-20 md:py-32 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            What Drives Us
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight">
            Mission & Vision
          </h2>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 border-l-4 border-[#F4D03F] hover-lift"
          >
            <div className="w-16 h-16 bg-[#0A2647] flex items-center justify-center mb-6">
              <Building2 className="text-[#F4D03F]" size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#0A2647] uppercase mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To develop exclusive and quality projects by demonstrating complete transparency, 
              delivering on commitments, and ensuring every client experiences the joy of owning 
              their dream space. We strive to exceed expectations through innovation and 
              unwavering dedication to excellence.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-8 md:p-12 border-l-4 border-[#F4D03F] hover-lift"
          >
            <div className="w-16 h-16 bg-[#F4D03F] flex items-center justify-center mb-6">
              <PenTool className="text-[#0A2647]" size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4">
              Our Vision
            </h3>
            <p className="text-white/80 text-lg leading-relaxed">
              To serve our customers with products that go beyond value for money, 
              creating sustainable living spaces that enhance quality of life. We envision 
              becoming the most trusted name in construction, known for transforming 
              landscapes while preserving communities and the environment.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Achievements Section
const AchievementsSection = () => {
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
          <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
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
              <div className="text-4xl md:text-5xl font-bold text-[#F4D03F] mb-2">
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

// Services Section
const ServicesSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" data-testid="services-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            What We Offer
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight">
            Our Services
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card bg-white border border-gray-100 p-8 hover:shadow-xl transition-shadow group"
              data-testid={`service-card-${index}`}
            >
              <div className="w-14 h-14 bg-[#0A2647] flex items-center justify-center mb-6 group-hover:bg-[#F4D03F] transition-colors">
                <service.icon className="text-[#F4D03F] group-hover:text-[#0A2647] transition-colors" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0A2647] uppercase tracking-wide mb-3">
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
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filters = ["All", "Residential", "Commercial"];
  
  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" data-testid="projects-section" className="py-20 md:py-32 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Our Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-8">
            Featured Projects
          </h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`filter-btn-${f.toLowerCase()}`}
                className={`filter-btn px-6 py-2 font-semibold uppercase tracking-wider text-sm transition-colors ${
                  filter === f 
                    ? "text-[#0A2647] active" 
                    : "text-gray-500 hover:text-[#0A2647]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="project-card group relative overflow-hidden aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedProject(project)}
                data-testid={`project-card-${project.id}`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="project-card-overlay absolute inset-0 flex flex-col justify-end p-6">
                  <span className="text-[#F4D03F] text-xs uppercase tracking-wider mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-white text-xl font-bold">{project.name}</h3>
                  <p className="text-white/70 text-sm">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Lightbox */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden rounded-none" data-testid="project-lightbox">
          <DialogTitle className="sr-only">
            {selectedProject?.name || "Project Details"}
          </DialogTitle>
          {selectedProject && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="w-full h-64 md:h-full object-cover"
              />
              <div className="p-8 bg-white">
                <span className="text-[#F4D03F] text-xs uppercase tracking-wider font-semibold">
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl font-bold text-[#0A2647] uppercase mt-2 mb-4">
                  {selectedProject.name}
                </h3>
                <div className="space-y-3 text-gray-600">
                  <p className="flex items-center">
                    <MapPin className="mr-2 text-[#F4D03F]" size={18} />
                    {selectedProject.location}
                  </p>
                  <p className="flex items-center">
                    <Building2 className="mr-2 text-[#F4D03F]" size={18} />
                    {selectedProject.specs}
                  </p>
                </div>
                <Button
                  onClick={() => setSelectedProject(null)}
                  className="mt-8 bg-[#0A2647] text-white hover:bg-[#0A2647]/90 rounded-none uppercase tracking-widest font-bold"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

// Why Choose Us Section
const WhyChooseUsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="why-choose-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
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

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
              Our Strengths
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-8 accent-bar">
              Why Choose Us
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

// Testimonials Section
const TestimonialsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section data-testid="testimonials-section" className="py-20 md:py-32 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            What Clients Say
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight">
            Testimonials
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="testimonial-card bg-white p-8 border border-gray-100 hover-lift"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-[#F4D03F]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-bold text-[#0A2647]">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success("Thank you! We'll contact you soon.", {
        description: "Your message has been received.",
      });
      setFormData({ name: "", phone: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight">
            Contact Us
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="map-container h-[400px] lg:h-auto"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sNavi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JK Infra Location"
            />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="contact-name-input"
                  className="rounded-none border-gray-600 bg-white/10 text-white placeholder:text-white/50 focus:border-[#F4D03F] focus:ring-[#F4D03F]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  data-testid="contact-phone-input"
                  className="rounded-none border-gray-600 bg-white/10 text-white placeholder:text-white/50 focus:border-[#F4D03F] focus:ring-[#F4D03F]"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="contact-email-input"
                  className="rounded-none border-gray-600 bg-white/10 text-white placeholder:text-white/50 focus:border-[#F4D03F] focus:ring-[#F4D03F]"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  data-testid="contact-message-input"
                  className="rounded-none border-gray-600 bg-white/10 text-white placeholder:text-white/50 focus:border-[#F4D03F] focus:ring-[#F4D03F] resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                data-testid="contact-submit-btn"
                className="w-full bg-[#F4D03F] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold py-6"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
              <div className="flex items-start space-x-4">
                <MapPin className="text-[#F4D03F] flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-white/70 text-sm">123 Construction Avenue, Mumbai, Maharashtra 400001</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="text-[#F4D03F] flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-white/70 text-sm">+91 98765 43210</p>
                  <p className="text-white/70 text-sm">+91 98765 43211</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="text-[#F4D03F] flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-white/70 text-sm">info@jkinfra.com</p>
                  <p className="text-white/70 text-sm">support@jkinfra.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="text-[#F4D03F] flex-shrink-0" size={20} />
                <div>
                  <p className="font-semibold">Working Hours</p>
                  <p className="text-white/70 text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-white/70 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-[#0A2647] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="text-white font-bold text-2xl mb-4">
              <span className="font-extrabold">JK</span>
              <span className="text-[#F4D03F]"> INFRA</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Building dreams and crafting reality for over 25 years. 
              Your trusted partner in construction and development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-white/70 hover:text-[#F4D03F] text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {SERVICES.slice(0, 5).map((service, index) => (
                <li key={index}>
                  <span className="text-white/70 text-sm">{service.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="text-[#F4D03F] flex-shrink-0 mt-0.5" size={16} />
                <span>123 Construction Avenue, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="text-[#F4D03F]" size={16} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="text-[#F4D03F]" size={16} />
                <span>info@jkinfra.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
            <p>© {currentYear} JK Infra Builders & Developers. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              Designed with excellence in Navi Mumbai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// WhatsApp Button
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-button"
      className="fixed bottom-6 right-6 z-50 whatsapp-pulse"
    >
      <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
        <MessageCircle className="text-white" size={28} />
      </div>
    </a>
  );
};

// Scroll to Top Button
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          data-testid="scroll-to-top"
          className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-[#0A2647] text-white flex items-center justify-center shadow-lg hover:bg-[#F4D03F] hover:text-[#0A2647] transition-colors"
        >
          <ArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FounderSection />
      <MissionVisionSection />
      <AchievementsSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}

export default App;
