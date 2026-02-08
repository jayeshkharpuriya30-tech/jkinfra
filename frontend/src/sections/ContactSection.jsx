import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const ContactSection = () => {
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
    
    setTimeout(() => {
      toast.success("Thank you for reaching out!", {
        description: "Our team will contact you within 24 hours.",
      });
      setFormData({ name: "", phone: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32 bg-[#0d3259] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Get In Touch
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Let's Build <span className="text-[#D4AF37]">Together</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] lg:h-auto min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sNavi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JK Infra Location"
              className="grayscale-[50%] hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-10 md:p-12 relative"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl" />
            
            <h3 
              className="text-2xl font-bold text-white uppercase mb-8 relative"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Send Us A <span className="text-[#D4AF37]">Message</span>
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5 form-dark relative" data-testid="contact-form">
              <Input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="contact-name-input"
                className="rounded-none h-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  data-testid="contact-phone-input"
                  className="rounded-none h-12"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  data-testid="contact-email-input"
                  className="rounded-none h-12"
                />
              </div>
              <Textarea
                placeholder="Your Message..."
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                data-testid="contact-message-input"
                className="rounded-none resize-none"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                data-testid="contact-submit-btn"
                className="w-full bg-[#D4AF37] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold h-12"
              >
                {isSubmitting ? "Sending..." : (
                  <>Send Message <Send className="ml-2" size={16} /></>
                )}
              </Button>
            </form>

            {/* Contact Info */}
            <div className="mt-10 grid grid-cols-2 gap-6 relative">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#D4AF37]" size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Phone</p>
                  <p className="text-white/60 text-xs">+91 93243 89304</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#D4AF37]" size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Email</p>
                  <p className="text-white/60 text-xs">info@jkinfra.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 col-span-2">
                <div className="w-10 h-10 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-[#D4AF37]" size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Working Hours</p>
                  <p className="text-white/60 text-xs">Mon - Sat: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
