import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const zones = [
  {
    label: "Thrill Zone",
    accent: "border-red-500/30 text-red-400",
    dot: "bg-red-500",
    attractions: [
      {
        name: "The Tigray Thunder",
        badge: "Ethiopia's #1 Ride",
        desc: "Ethiopia's first full-size steel roller coaster — a thundering 900-meter track with loops, inversions, and speeds up to 90 km/h. The most exhilarating ride in East Africa.",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.2m | Thrill Level: Extreme"
      },
      {
        name: "Freefall Tower",
        badge: "60-Meter Drop",
        desc: "Ascend 60 meters above Mekelle, taking in panoramic views of the city and highlands — then plunge in a heart-stopping freefall.",
        img: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.3m | Thrill Level: Intense"
      }
    ]
  },
  {
    label: "Family Zone",
    accent: "border-green-500/30 text-green-400",
    dot: "bg-green-500",
    attractions: [
      {
        name: "Sky Wheel",
        badge: "50-Meter Observation",
        desc: "A magnificent 50-meter observation wheel offering panoramic views of Mekelle and the Tigray highlands. Truly spectacular at golden hour.",
        img: "https://images.unsplash.com/photo-1534430480872-3498386e7856?q=80&w=2070&auto=format&fit=crop",
        note: "All ages welcome | Duration: 12 minutes"
      },
      {
        name: "Adventure River Ride",
        badge: "Family Splash",
        desc: "Drift along a scenic rafting course through beautifully themed environments. A gentle splash adventure the whole family will love.",
        img: "https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.0m | All ages"
      }
    ]
  },
  {
    label: "Kids Zone",
    accent: "border-yellow-500/30 text-yellow-400",
    dot: "bg-yellow-500",
    attractions: [
      {
        name: "Safari Splash Waterpark",
        badge: "Under-10s Paradise",
        desc: "A massive interactive water play area with slides, splash pads, and shallow pools — designed with safety and joy for younger guests.",
        img: "https://images.unsplash.com/photo-1592853539215-4bbb0af2e72c?q=80&w=2070&auto=format&fit=crop",
        note: "Ages 2–10 | Lifeguards on duty"
      },
      {
        name: "Mini Rides & Carousel",
        badge: "First Adventures",
        desc: "Gentler versions of the big rides, scaled perfectly for little adventurers. Let children experience the magic at their own pace.",
        img: "https://images.unsplash.com/photo-1601608814495-f3a39a1d6e43?q=80&w=2070&auto=format&fit=crop",
        note: "All children welcome"
      }
    ]
  },
  {
    label: "Water Experiences",
    accent: "border-cyan-500/30 text-cyan-400",
    dot: "bg-cyan-500",
    attractions: [
      {
        name: "Wave Pool",
        badge: "1,000 sq. m. Ocean Waves",
        desc: "A massive 1,000 sq meter wave pool generating beach-quality waves — bringing an ocean experience to landlocked Ethiopia.",
        img: "https://images.unsplash.com/photo-1618520246395-b9dada85d921?q=80&w=2070&auto=format&fit=crop",
        note: "Height min: 1.1m unsupervised | Lifeguards on duty"
      },
      {
        name: "Lazy River & Cabanas",
        badge: "VIP Experience",
        desc: "Float serenely along a 400m lazy river with VIP poolside cabanas and cocktail service — the most indulgent way to spend an afternoon.",
        img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop",
        note: "All ages | Cabanas available for hotel guests"
      }
    ]
  }
];

const stats = [
  { value: "20+", label: "Attractions", desc: "Rides & experiences" },
  { value: "4", label: "Themed Zones", desc: "Thrill, Family, Kids, Water" },
  { value: "1st", label: "In Ethiopia", desc: "Full-size roller coaster" },
  { value: "10K+", label: "Daily Capacity", desc: "Guests per day" },
];

export default function Park() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[75vh] lg:h-[85vh] xl:h-[90vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" className="w-full h-[120%] object-cover" alt="Park Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Ethiopia's First</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[0.9] mb-6">
            Drake Adventure<br /><span className="text-primary italic">Park</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 max-w-xl font-light leading-relaxed mb-10">
            East Africa's most thrilling entertainment destination — 20+ attractions spanning four worlds of excitement in the heart of Mekelle.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-4">
            <Link href="/contact">
              <button className="group flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Get Tickets <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-12 md:py-16 lg:py-24 bg-card border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <AnimatedCounter value={s.value} label={s.label} description={s.desc} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ZONES */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">The Attractions</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">
              Four Worlds of<br /><span className="text-primary italic">Adventure</span>
            </h2>
          </motion.div>

          {zones.map((zone, zi) => (
            <div key={zi} className="mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`inline-flex items-center gap-3 border ${zone.accent} px-5 py-2.5 mb-10`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${zone.dot}`} />
                <span className={`text-[10px] uppercase tracking-widest font-bold ${zone.accent.split(" ")[1]}`}>{zone.label}</span>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {zone.attractions.map((attr, ai) => (
                  <motion.div
                    key={ai}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: ai * 0.1 }}
                    className="group overflow-hidden bg-card border border-white/5 hover:border-primary/20 transition-all duration-500"
                  >
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={attr.img}
                        alt={attr.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <span className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-1.5">{attr.badge}</span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h3 className="font-serif text-xl text-white mb-3">{attr.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{attr.desc}</p>
                      <div className="border-t border-white/5 pt-4">
                        <span className="text-muted-foreground text-xs uppercase tracking-widest">{attr.note}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="py-10 md:py-14 lg:py-16 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: "Park Hours", detail: "Daily 9:00 AM – 10:00 PM" },
              { title: "Hotel Guests", detail: "Complimentary VIP access included" },
              { title: "Tickets", detail: "Day passes & multi-day packages" }
            ].map((info, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <span className="text-[9px] uppercase tracking-widest text-primary font-bold block mb-2">{info.title}</span>
                <p className="text-white text-base font-medium">{info.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 md:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover opacity-15" alt="" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Ready for the<br />Ride of Your Life?</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            Hotel guests receive complimentary VIP park access. Day visitors can purchase tickets at the gate or in advance through our concierge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors">
                Get Tickets <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/hotel">
              <button className="px-12 py-4 border border-white/25 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                Stay at the Hotel
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
