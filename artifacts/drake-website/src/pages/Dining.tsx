import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock } from "lucide-react";

const venues = [
  {
    name: "Lumina Signature Restaurant",
    type: "Fine Dining",
    badge: "Flagship Venue",
    cuisine: "Modern Ethiopian & International Fusion",
    desc: "A transcendent culinary journey — modern interpretations of traditional Ethiopian cuisine paired with international gastronomy. Chef-driven tasting menus, an exceptional wine cellar, and impeccable tableside service in an opulent setting.",
    hours: "Dinner: 6:30 PM – 11:00 PM | Reservations required",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop",
    highlight: true
  },
  {
    name: "The Tigray Table",
    type: "Casual Restaurant",
    badge: "Authentic Ethiopian",
    cuisine: "Traditional Ethiopian & Regional Tigrayan Cuisine",
    desc: "Authentic injera, rich wats, tigrayan specialty dishes, and legendary Ethiopian hospitality — served in a warmly designed space that celebrates local food culture. Perfect for families and long, leisurely meals.",
    hours: "Daily: 7:00 AM – 10:30 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop",
    highlight: false
  },
  {
    name: "The Golden Bean Café",
    type: "Café & Bakery",
    badge: "Artisan Coffee",
    cuisine: "Single-Origin Ethiopian Coffee, Pastries & Light Bites",
    desc: "Serving the world's finest single-origin Ethiopian coffee alongside exquisite artisanal pastries, freshly baked breads, and café fare. The perfect morning ritual — or midday sanctuary.",
    hours: "Daily: 6:00 AM – 9:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
    highlight: false
  },
  {
    name: "Sweet Indulgence",
    type: "Dessert & Pastry Shop",
    badge: "Artisan Patisserie",
    cuisine: "Hand-Crafted Desserts, Gelato & Chocolates",
    desc: "A paradise for those with a sweet tooth. Hand-crafted chocolates, gourmet gelato, French macarons, and decadent celebration cakes — all made fresh daily by our in-house pastry team.",
    hours: "Daily: 10:00 AM – 11:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=2064&auto=format&fit=crop",
    highlight: false
  },
  {
    name: "Global Horizons Food Court",
    type: "Food Court",
    badge: "World Cuisines",
    cuisine: "International Quick-Serve & Fresh Foods",
    desc: "A vibrant marketplace of flavors featuring curated stalls offering high-quality meals from around the world. The ideal spot for a quick, satisfying meal between park adventures — without compromising on quality.",
    hours: "Daily: 8:00 AM – 10:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
    highlight: false
  }
];

export default function Dining() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] lg:h-[80vh] xl:h-[85vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover" alt="Dining Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Gastronomy</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[0.9] mb-6">
            A Feast for<br />the <span className="text-primary italic">Senses</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 max-w-xl font-light leading-relaxed mb-10">
            Five distinct dining venues — from fine dining to artisan coffee — offering a world of culinary excellence in the heart of Mekelle.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Link href="/contact">
              <button className="group flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Reserve a Table <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* VENUES */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Our Restaurants</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">
              Five Ways to<br /><span className="text-primary italic">Dine at Drake</span>
            </h2>
          </motion.div>

          <div className="space-y-24">
            {venues.map((venue, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col lg:flex-row gap-0 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group relative h-[260px] md:h-[340px] lg:h-auto lg:min-h-[400px] xl:min-h-[500px]">
                  <img
                    src={venue.img}
                    alt={venue.name}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-6 left-6 flex gap-2">
                    <span className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-2">{venue.badge}</span>
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <span className="text-white/60 text-[10px] uppercase tracking-widest">{venue.type}</span>
                  </div>
                </div>

                <div className={`w-full lg:w-1/2 flex flex-col justify-center py-14 ${i % 2 !== 0 ? "lg:pr-16 xl:pr-24 lg:pl-8" : "lg:pl-16 xl:pl-24 lg:pr-8"} px-6`}>
                  <span className="text-primary text-[10px] uppercase tracking-widest font-bold block mb-4">{venue.cuisine}</span>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-6 leading-tight">{venue.name}</h3>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">{venue.desc}</p>
                  <div className="border-t border-white/5 pt-6 mb-8 flex items-start gap-3">
                    <Clock size={14} className="text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{venue.hours}</p>
                  </div>
                  <Link href="/contact">
                    <button className="group inline-flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/50 pb-1.5 hover:border-primary transition-colors">
                      Reserve a Table
                      <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 md:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-15" alt="" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Reserve Your Table<br />at Lumina</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            For reservations at our Lumina Signature Restaurant or private dining experiences, contact our dining concierge team today.
          </p>
          <Link href="/contact">
            <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors mx-auto">
              Make a Reservation <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
