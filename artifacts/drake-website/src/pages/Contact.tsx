import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inquiry Sent Successfully",
        description: "A member of our team will contact you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[50vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover opacity-40" alt="Contact Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-16">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            We're Here for You
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-serif text-white leading-tight">
            Get in <span className="text-primary italic">Touch</span>
          </motion.h1>
        </div>
      </section>

      {/* CONTACT FORM + INFO */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Booking & Inquiries</span>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5 bg-card p-8 border border-white/5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm text-white/80">Full Name <span className="text-primary">*</span></Label>
                  <Input id="name" required placeholder="Your full name" className="bg-background border-white/10 h-12 text-white placeholder-white/30" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm text-white/80">Email Address <span className="text-primary">*</span></Label>
                    <Input id="email" type="email" required placeholder="you@example.com" className="bg-background border-white/10 h-12 text-white placeholder-white/30" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm text-white/80">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+251 9X XXX XXXX" className="bg-background border-white/10 h-12 text-white placeholder-white/30" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-white/80">Inquiry Type <span className="text-primary">*</span></Label>
                  <Select required>
                    <SelectTrigger className="bg-background border-white/10 h-12 text-white">
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hotel">Hotel Booking</SelectItem>
                      <SelectItem value="park">Adventure Park Tickets</SelectItem>
                      <SelectItem value="dining">Dining Reservation</SelectItem>
                      <SelectItem value="events">Events & Weddings</SelectItem>
                      <SelectItem value="corporate">Corporate Inquiries</SelectItem>
                      <SelectItem value="investment">Investment & Partnership</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm text-white/80">Message <span className="text-primary">*</span></Label>
                  <Textarea
                    id="message"
                    required
                    placeholder="Tell us how we can help you..."
                    className="bg-background border-white/10 text-white placeholder-white/30 min-h-[140px] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-none uppercase tracking-widest text-sm py-6 h-auto"
                >
                  {loading ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </motion.div>

            {/* INFO */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-10"
            >
              <div>
                <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Find Us</span>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">Contact Information</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-5 bg-card border border-white/5 p-6">
                    <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium mb-1">Address</h4>
                      <address className="not-italic text-muted-foreground text-sm leading-relaxed">
                        Drake Hotel & Adventure Park<br />
                        Mekelle, Tigray Region<br />
                        Federal Democratic Republic of Ethiopia
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 bg-card border border-white/5 p-6">
                    <Phone size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium mb-1">Phone</h4>
                      <a href="tel:+251911234567" className="text-muted-foreground text-sm hover:text-primary transition-colors">+251 91 123 4567</a>
                      <p className="text-muted-foreground text-xs mt-1">Available 24/7</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 bg-card border border-white/5 p-6">
                    <Mail size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium mb-1">Email</h4>
                      <a href="mailto:info@drakehotelethiopia.com" className="text-muted-foreground text-sm hover:text-primary transition-colors">info@drakehotelethiopia.com</a>
                      <p className="text-muted-foreground text-xs mt-1">We respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 bg-card border border-white/5 p-6">
                    <Clock size={20} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium mb-2">Operating Hours</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p><span className="text-white/60">Hotel:</span> 24/7 — 365 days</p>
                        <p><span className="text-white/60">Adventure Park:</span> 9:00 AM – 10:00 PM</p>
                        <p><span className="text-white/60">Fine Dining:</span> 6:30 PM – 11:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white font-medium mb-5">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm" aria-label="Instagram">
                    <Instagram size={18} />
                    <span>Instagram</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm" aria-label="Facebook">
                    <Facebook size={18} />
                    <span>Facebook</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm" aria-label="Twitter">
                    <Twitter size={18} />
                    <span>Twitter</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="py-20 bg-card border-t border-white/5">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Stay Connected</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Join Our Newsletter</h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Receive exclusive offers, event announcements, and updates about Drake Hotel & Adventure Park Ethiopia delivered directly to your inbox.
            </p>
            {subscribed ? (
              <div className="bg-primary/10 border border-primary/20 px-8 py-5 inline-block">
                <p className="text-primary font-serif text-lg">Thank you for subscribing!</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-background border border-white/10 px-5 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-primary/80 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
