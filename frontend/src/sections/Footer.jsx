import { MapPin, Phone, Mail } from "lucide-react";
import { NAV_LINKS, SERVICES } from "@/data/constants";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-[#0A2647] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div 
              className="text-white font-bold text-2xl mb-4"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              <span className="font-extrabold">JK</span>
              <span className="text-[#F4D03F]"> INFRA</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Building dreams and crafting reality for over 25 years. 
              Your trusted partner in construction and development.
            </p>
          </div>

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
