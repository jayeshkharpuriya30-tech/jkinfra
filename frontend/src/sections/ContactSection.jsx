import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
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
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Contact Us
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="h-[400px] lg:h-auto"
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
