import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const zones = [
  {
    label: "Thrill Zone",
    color: "text-red-400 border-red-400/30",
    attractions: [
      {
        name: "The Tigray Thunder",
        desc: "Ethiopia's first full-size steel roller coaster — a thundering 900-meter track with loops, drops, and speeds of up to 90 km/h. The most thrilling ride in East Africa.",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.2m"
      },
      {
        name: "Freefall Tower",
        desc: "Ascend 60 meters above Mekelle, then plunge in a breathtaking freefall for an experience unlike anything else in Ethiopia.",
        img: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.3m"
      }
    ]
  },
  {
    label: "Family Zone",
    color: "text-green-400 border-green-400/30",
    attractions: [
      {
        name: "Sky Wheel",
        desc: "A magnificent 50-meter observation wheel offering panoramic views of Mekelle city and the Tigray highlands. Breathtaking at sunset.",
        img: "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2070&auto=format&fit=crop",
        note: "All ages welcome"
      },
      {
        name: "Adventure River Ride",
        desc: "Drift along a scenic rafting course through lush, themed environments. A gentle splash adventure perfect for the whole family.",
        img: "https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.0m"
      }
    ]
  },
  {
    label: "Kids Zone",
    color: "text-yellow-400 border-yellow-400/30",
    attractions: [
      {
        name: "Safari Splash Waterpark",
        desc: "A massive interactive water play area with slides, splash pads, and shallow pools designed specifically for younger guests.",
        img: "https://images.unsplash.com/photo-1592853539215-4bbb0af2e72c?q=80&w=2070&auto=format&fit=crop",
        note: "Ages 2–10 focus area"
      },
      {
        name: "Mini Coaster & Carousel",
        desc: "Gentler versions of the big rides, perfectly scaled for little adventurers. Let children experience the thrill at their own pace.",
        img: "https://images.unsplash.com/photo-1601608814495-f3a39a1d6e43?q=80&w=2070&auto=format&fit=crop",
        note: "All children welcome"
      }
    ]
  },
  {
    label: "Water Experiences",
    color: "text-cyan-400 border-cyan-400/30",
    attractions: [
      {
        name: "Wave Pool",
        desc: "A massive 1,000 sq meter wave pool generating beach-quality waves — an ocean experience in the heart of landlocked Ethiopia.",
        img: "https://images.unsplash.com/photo-1618520246395-b9dada85d921?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.1m (unsupervised)"
      },
      {
        name: "Lazy River & Cabanas",
        desc: "Float serenely along a 400m lazy river, with VIP poolside cabanas and cocktail service available for hotel guests.",
        img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop",
        note: "All ages welcome"
      }
    ]
  }
];

const highlights = [
  { stat: "20+", label: "Attractions & Rides" },
  { stat: "4", label: "Themed Zones" },
  { stat: "10,000+", label: "Daily Capacity" },
  { stat: "1st", label: "Roller Coaster in Ethiopia" },
];

export default function Park() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[80vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" className="w-full h-[120%] object-cover opacity-60" alt="Park Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            Ethiopia's First
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Drake Adventure <span className="text-primary italic">Park</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-4">
            <Link href="/contact">
              <Button size="lg" className="rounded-none uppercase tracking-widest px-10 py-6 text-sm bg-primary text-primary-foreground hover:bg-primary/90">
                Buy Tickets
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-card border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="text-5xl font-serif text-primary block mb-2">{h.stat}</span>
                <span className="text-muted-foreground text-xs uppercase tracking-widest">{h.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ZONES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">The Attractions</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Four Worlds of Adventure</h2>
          </motion.div>

          {zones.map((zone, zi) => (
            <div key={zi} className="mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`inline-flex items-center gap-3 border px-4 py-2 mb-10 ${zone.color}`}
              >
                <span className={`text-xs uppercase tracking-widest font-bold ${zone.color.split(" ")[0]}`}>{zone.label}</span>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {zone.attractions.map((attr, ai) => (
                  <motion.div
                    key={ai}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ai * 0.1 }}
                    className="group overflow-hidden bg-card border border-white/5 hover:border-primary/30 transition-colors"
                  >
                    <div className="h-56 overflow-hidden">
                      <img
                        src={attr.img}
                        alt={attr.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-xl text-white mb-3">{attr.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{attr.desc}</p>
                      <span className="text-primary text-xs uppercase tracking-widest font-bold">{attr.note}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Ready for Adventure?</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Hotel guests receive complimentary VIP park access. Day visitors can purchase tickets at the gate or in advance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
                Get Tickets
              </button>
            </Link>
            <Link href="/hotel">
              <button className="px-12 py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">
                Stay at the Hotel
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
