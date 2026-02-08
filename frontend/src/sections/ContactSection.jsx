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
    <section id="contact" data-testid="contact-section" className="py-24 md:py-36 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Get In Touch
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2647] uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Let's Build <span className="text-[#D4AF37]">Together</span>
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] lg:h-auto"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sNavi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "500px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JK Infra Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
            {/* Overlay card */}
            <div className="absolute top-8 left-8 bg-white p-6 shadow-xl max-w-xs">
              <h4 className="text-[#0A2647] font-bold text-lg mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                VISIT OUR OFFICE
              </h4>
              <p className="text-gray-600 text-sm">123 Construction Avenue, Mumbai, Maharashtra 400001</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0A2647] p-10 md:p-14 relative overflow-hidden"
          >
            {/* Decorative pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 border border-[#D4AF37]/10 rotate-45" />
            
            <div className="relative">
              <h3 
                className="text-3xl font-bold text-white uppercase mb-8"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Send Us A <span className="text-[#D4AF37]">Message</span>
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 form-premium" data-testid="contact-form">
                <div>
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    data-testid="contact-name-input"
                    className="rounded-none bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] h-14"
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
                    className="rounded-none bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] h-14"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    data-testid="contact-email-input"
                    className="rounded-none bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] h-14"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    data-testid="contact-message-input"
                    className="rounded-none bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:ring-[#D4AF37] resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="contact-submit-btn"
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#0A2647] hover:from-[#E5C23A] hover:to-[#D4AF37] rounded-none uppercase tracking-widest font-bold h-14 text-base shadow-lg shadow-[#D4AF37]/25"
                >
                  {isSubmitting ? "Sending..." : (
                    <>
                      Send Message
                      <Send className="ml-2" size={18} />
                    </>
                  )}
                </Button>
              </form>

              {/* Contact Info */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors">
                    <Phone className="text-[#D4AF37] group-hover:text-[#0A2647] transition-colors" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Phone</p>
                    <p className="text-white/60 text-sm">+91 98765 43210</p>
                    <p className="text-white/60 text-sm">+91 98765 43211</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors">
                    <Mail className="text-[#D4AF37] group-hover:text-[#0A2647] transition-colors" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Email</p>
                    <p className="text-white/60 text-sm">info@jkinfra.com</p>
                    <p className="text-white/60 text-sm">support@jkinfra.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 group md:col-span-2">
                  <div className="w-12 h-12 bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors">
                    <Clock className="text-[#D4AF37] group-hover:text-[#0A2647] transition-colors" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Working Hours</p>
                    <p className="text-white/60 text-sm">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p className="text-white/60 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
