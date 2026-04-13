import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, ArrowRight, Send } from "lucide-react";
import { AnimatePresence } from "framer-motion";

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inquiry Sent Successfully",
        description: "A member of our team will respond within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) { setSubscribed(true); setNewsletterEmail(""); }
  };

  const contactInfo = [
    { Icon: MapPin, title: "Address", content: "Drake Hotel & Adventure Park\nMekelle, Tigray Region\nFederal Democratic Republic of Ethiopia" },
    { Icon: Phone, title: "Phone", content: "+251 91 123 4567", href: "tel:+251911234567", sub: "Available 24 hours, 7 days a week" },
    { Icon: Mail, title: "Email", content: "info@drakehotelethiopia.com", href: "mailto:info@drakehotelethiopia.com", sub: "We respond within 24 hours" },
  ];

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[65vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover" alt="Contact Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/25" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">We're Here for You</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl font-serif text-white leading-[0.9]">
            Get in<br /><span className="text-primary italic">Touch</span>
          </motion.h1>
        </motion.div>
      </section>

      {/* FORM + INFO */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 max-w-7xl mx-auto">

            {/* FORM — 3 cols */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Booking & Inquiries</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-10 leading-tight">
                Send Us<br /><span className="text-primary italic">a Message</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-xs text-white/60 uppercase tracking-wider">Full Name <span className="text-primary">*</span></Label>
                  <Input id="name" required placeholder="Your full name" className="bg-card border-white/8 h-13 py-4 text-white placeholder-white/25 focus-visible:ring-primary/30 rounded-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs text-white/60 uppercase tracking-wider">Email <span className="text-primary">*</span></Label>
                    <Input id="email" type="email" required placeholder="you@example.com" className="bg-card border-white/8 h-13 py-4 text-white placeholder-white/25 focus-visible:ring-primary/30 rounded-none" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs text-white/60 uppercase tracking-wider">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+251 9X XXX XXXX" className="bg-card border-white/8 h-13 py-4 text-white placeholder-white/25 focus-visible:ring-primary/30 rounded-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs text-white/60 uppercase tracking-wider">Inquiry Type <span className="text-primary">*</span></Label>
                  <Select>
                    <SelectTrigger className="bg-card border-white/8 h-13 py-4 text-white rounded-none focus:ring-primary/30">
                      <SelectValue placeholder="Select inquiry type" className="text-white/25" />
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
                  <Label htmlFor="message" className="text-xs text-white/60 uppercase tracking-wider">Message <span className="text-primary">*</span></Label>
                  <Textarea
                    id="message"
                    required
                    placeholder="Tell us how we can help you..."
                    className="bg-card border-white/8 text-white placeholder-white/25 min-h-[160px] resize-none focus-visible:ring-primary/30 rounded-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full flex items-center justify-center gap-3 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors disabled:opacity-60"
                >
                  {loading ? "Sending..." : (
                    <>
                      Send Inquiry
                      <Send size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* INFO — 2 cols */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Find Us</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-8 leading-tight">
                  Contact<br /><span className="text-primary italic">Information</span>
                </h2>
              </div>

              <div className="space-y-4">
                {contactInfo.map(({ Icon, title, content, href, sub }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex gap-5 bg-card border border-white/5 p-6 hover:border-primary/20 transition-colors duration-400 group"
                  >
                    <Icon size={18} className="text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-primary font-bold block mb-2">{title}</span>
                      {href ? (
                        <a href={href} className="text-white/80 text-sm hover:text-primary transition-colors leading-relaxed whitespace-pre-line block">
                          {content}
                        </a>
                      ) : (
                        <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{content}</p>
                      )}
                      {sub && <p className="text-muted-foreground text-xs mt-1">{sub}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex gap-5 bg-card border border-white/5 p-6"
              >
                <Clock size={18} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-primary font-bold block mb-3">Operating Hours</span>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40 text-xs uppercase tracking-wider">Hotel</span>
                      <span className="text-white/80">24 / 7</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40 text-xs uppercase tracking-wider">Park</span>
                      <span className="text-white/80">9 AM – 10 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40 text-xs uppercase tracking-wider">Fine Dining</span>
                      <span className="text-white/80">6:30 – 11 PM</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Social */}
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
                <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold block mb-4">Follow Drake</span>
                <div className="flex gap-4">
                  {[{ Icon: Instagram, label: "Instagram" }, { Icon: Facebook, label: "Facebook" }, { Icon: Twitter, label: "Twitter" }].map(({ Icon, label }) => (
                    <a key={label} href="#" aria-label={label} className="flex items-center gap-2 text-white/30 hover:text-primary transition-colors text-sm group">
                      <Icon size={16} />
                      <span className="text-xs">{label}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative py-12 md:py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1542314831-c6a4d142481f?q=80&w=2070&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-8 bg-white/30" />
              <span className="text-white/60 tracking-[0.4em] uppercase text-[10px] font-bold">Newsletter</span>
              <div className="h-px w-8 bg-white/30" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4 leading-tight">Join Our Inner Circle</h2>
            <p className="text-white/70 mb-10 leading-relaxed font-light text-sm">
              Receive priority updates, exclusive offers, and pre-opening news directly to your inbox.
            </p>
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="border border-white/20 bg-white/10 px-8 py-4 inline-block">
                  <p className="text-white font-serif">You're on the list. Thank you.</p>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-0 max-w-sm mx-auto">
                  <input type="email" required value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="Your email address" className="flex-1 bg-white/10 border border-white/20 border-r-0 px-5 py-4 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors text-sm" />
                  <button type="submit" className="px-6 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors whitespace-nowrap">
                    Join
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
