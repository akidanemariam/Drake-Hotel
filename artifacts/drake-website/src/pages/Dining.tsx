import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

const venues = [
  {
    name: "Lumina Signature Restaurant",
    type: "Fine Dining",
    cuisine: "Modern Ethiopian & International Fusion",
    desc: "A transcendent culinary journey featuring modern interpretations of traditional Ethiopian cuisine paired with international gastronomy. Chef-driven tasting menus and an exceptional wine cellar.",
    hours: "Dinner: 6:30 PM – 11:00 PM | Reservations required",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "The Tigray Table",
    type: "Casual Restaurant",
    cuisine: "Traditional Ethiopian & Regional Cuisine",
    desc: "Authentic injera, rich wats, and tigrayan specialties served in a warmly designed space that celebrates local food culture. Relaxed all-day dining perfect for families.",
    hours: "Daily: 7:00 AM – 10:30 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "The Golden Bean Café",
    type: "Café & Bakery",
    cuisine: "Ethiopian Coffee, Pastries & Light Bites",
    desc: "Serving the world's finest single-origin Ethiopian coffee alongside exquisite artisanal pastries, freshly baked goods, and light café fare. The perfect morning ritual.",
    hours: "Daily: 6:00 AM – 9:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
  },
  {
    name: "Sweet Indulgence",
    type: "Dessert & Pastry Shop",
    cuisine: "Artisan Desserts, Gelato & Chocolates",
    desc: "A paradise for those with a sweet tooth. Hand-crafted chocolates, gourmet gelato, macarons, and decadent cakes — all made fresh daily by our in-house pastry team.",
    hours: "Daily: 10:00 AM – 11:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=2064&auto=format&fit=crop"
  },
  {
    name: "Global Horizons Food Court",
    type: "Food Court",
    cuisine: "World Cuisines — Quick, Fresh & Affordable",
    desc: "A vibrant marketplace of flavors offering quick, high-quality meals from around the world. Perfect for fueling up between park adventures without slowing down the fun.",
    hours: "Daily: 8:00 AM – 10:00 PM | Walk-ins welcome",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Dining() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover opacity-50" alt="Dining Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            Gastronomy
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-4 leading-tight">
            A Feast for the <span className="text-primary italic">Senses</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl font-light">
            Five distinct dining venues — from fine dining to artisanal coffee — offering a world of culinary excellence.
          </motion.p>
        </div>
      </section>

      {/* VENUE CARDS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {venues.map((venue, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col lg:flex-row gap-12 items-stretch ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group relative h-80 lg:h-auto">
                  <img
                    src={venue.img}
                    alt={venue.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[320px]"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs uppercase tracking-widest px-4 py-2 font-bold">
                    {venue.type}
                  </div>
                </div>
                <div className="w-full lg:w-1/2 flex flex-col justify-center py-4">
                  <span className="text-primary text-xs uppercase tracking-widest font-bold mb-3">{venue.cuisine}</span>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-5">{venue.name}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{venue.desc}</p>
                  <div className="border-t border-white/5 pt-5">
                    <p className="text-sm text-muted-foreground">
                      <span className="text-primary font-medium">Hours: </span>{venue.hours}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/contact">
                      <button className="text-primary uppercase tracking-[0.2em] text-xs border-b border-primary pb-1.5 font-bold hover:text-primary/70 transition-colors">
                        Reserve a Table
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Reserve Your Table</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            For reservations at Lumina Signature Restaurant or private dining experiences, contact our dining concierge team.
          </p>
          <Link href="/contact">
            <button className="px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
              Make a Reservation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
