import { MapPin, Phone, Mail } from "lucide-react";
import { NAV_LINKS, SERVICES } from "@/data/constants";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_infrabuilders/artifacts/oxcehhtx_JK_infra_Logo_4-removebg-preview.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer data-testid="footer" className="bg-[#0A2647] relative overflow-hidden">
      {/* Gold line */}
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img src={LOGO_URL} alt="JK Infra Logo" className="h-20 mb-6" />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Building dreams and crafting legacy for over 25 years. 
              Your trusted partner in premium construction and development in Navi Mumbai.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] group transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0A2647]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] group transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0A2647]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] group transition-colors">
                <svg className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0A2647]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-[#D4AF37] group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Our Services
            </h4>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((service, index) => (
                <li key={index}>
                  <span className="text-white/60 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#D4AF37]" />
                    {service.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#D4AF37]" size={18} />
                </div>
                <span className="text-white/60 text-sm">123 Construction Avenue, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#D4AF37]" size={18} />
                </div>
                <div>
                  <p className="text-white/60 text-sm">+91 98765 43210</p>
                  <p className="text-white/60 text-sm">+91 98765 43211</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#D4AF37]" size={18} />
                </div>
                <div>
                  <p className="text-white/60 text-sm">info@jkinfra.com</p>
                  <p className="text-white/60 text-sm">support@jkinfra.com</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-white/40 text-sm gap-4">
            <p>© {currentYear} JK Infra Builders & Developers. All rights reserved.</p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D4AF37]" />
              Crafting Excellence in Navi Mumbai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
