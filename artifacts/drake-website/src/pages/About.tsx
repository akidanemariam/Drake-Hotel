import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const values = [
  { num: "01", title: "Excellence", desc: "We hold every facet of the guest experience to the highest global standard — from the architecture to the last detail of service." },
  { num: "02", title: "Heritage", desc: "We celebrate Tigray's cultural richness and ensure our destination honors and uplifts the stories of this ancient land." },
  { num: "03", title: "Innovation", desc: "From Ethiopia's first roller coaster to world-class hospitality technology, we bring firsts that inspire a nation." },
  { num: "04", title: "Community", desc: "We invest in Mekelle's future — creating jobs, attracting tourism, and building a destination that serves all Ethiopians." },
];

const leadership = [
  { initials: "DT", name: "Daniel Tesfaye", role: "Founder & CEO", bio: "A visionary entrepreneur whose ambition to create Ethiopia's first integrated luxury resort became the defining project of a generation.", accent: "bg-amber-900/30 text-amber-400 border-amber-800/30" },
  { initials: "HA", name: "Hiwot Araya", role: "Chief Operating Officer", bio: "20+ years in luxury hospitality across Africa and Europe. Hiwot brings world-class operational expertise to every department.", accent: "bg-blue-900/30 text-blue-400 border-blue-800/30" },
  { initials: "KM", name: "Kaleb Meles", role: "Director of Experiences", bio: "Former park director at a leading European resort, Kaleb designed and oversees the entire adventure park operations.", accent: "bg-emerald-900/30 text-emerald-400 border-emerald-800/30" },
  { initials: "SF", name: "Sara Fissaha", role: "Head of Hospitality", bio: "A Tigray native who trained in London and Dubai. Sara ensures the warmth of Ethiopian culture is woven into every guest interaction.", accent: "bg-rose-900/30 text-rose-400 border-rose-800/30" },
];

const milestones = [
  { year: "First", title: "Roller Coaster in Ethiopia", desc: "A full-size thrill coaster bringing world-class adventure to East Africa for the first time." },
  { year: "First", title: "Integrated Resort Complex", desc: "Hotel, park, dining, shopping, and events — all seamlessly under one iconic destination." },
  { year: "First", title: "Wave Pool in Tigray", desc: "A 1,000 sq meter ocean-quality wave pool creating a beach experience in landlocked Ethiopia." },
  { year: "First", title: "Five-Star Destination in Mekelle", desc: "Redefining what luxury hospitality means for all of northern Ethiopia and beyond." },
];

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] lg:h-[80vh] xl:h-[85vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop"
            alt="Tigray Landscape"
            className="w-full h-[120%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">The Vision</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[0.9] max-w-4xl mb-6">
            A Monument to<br /><span className="text-primary italic">Ambition & Pride</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 font-light max-w-2xl leading-relaxed">
            Drake Hotel & Adventure Park is a pioneering development in Mekelle, Tigray — built to become Ethiopia's defining luxury destination.
          </motion.p>
        </motion.div>
      </section>

      {/* FIRSTS IN ETHIOPIA */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Milestones</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
              Firsts for<br /><span className="text-primary italic">Ethiopia</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/5 p-8 hover:border-primary/30 hover:bg-card/80 transition-all duration-400 group"
              >
                <span className="font-serif text-5xl text-primary/10 block mb-1 leading-none group-hover:text-primary/20 transition-colors">#</span>
                <span className="text-primary text-[9px] uppercase tracking-widest font-bold block mb-4">{m.year}</span>
                <h3 className="font-serif text-xl text-white mb-4 leading-tight">{m.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY SPLIT */}
      <section className="bg-card border-y border-white/5">
        <div className="flex flex-col lg:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 h-[50vw] min-h-[400px] lg:min-h-[600px] overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
              alt="Drake Hotel"
              className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 flex items-center py-16 px-8 lg:px-16 xl:px-24"
          >
            <div className="max-w-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Our Story</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                Born from a Dream<br /><span className="text-primary italic">for Ethiopia</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5 text-base">
                Drake Hotel & Adventure Park began as a vision — a bold belief that Mekelle, the ancient capital of Tigray, deserves a world-class destination that reflects the region's historic greatness and cultural pride.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5 text-base">
                The Tigray region is home to some of Africa's most remarkable history — the ancient Aksumite Empire, hundreds of rock-hewn churches, and a people of extraordinary resilience and warmth.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base">
                Our mission: to build the destination that makes Ethiopians proud and shows the world what this nation is truly capable of.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Our Foundation</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
              The Values We<br /><span className="text-primary italic">Build On</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 group"
              >
                <span className="font-serif text-5xl md:text-6xl text-primary/15 leading-none shrink-0 group-hover:text-primary/25 transition-colors duration-500">{v.num}</span>
                <div className="pt-2">
                  <h3 className="font-serif text-2xl text-white mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-14 md:py-20 lg:py-28 bg-card border-t border-white/5">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Leadership</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">
              The People Behind<br /><span className="text-primary italic">The Vision</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadership.map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background border border-white/5 p-8 text-center hover:border-primary/20 transition-colors duration-400 group"
              >
                <div className={`w-16 h-16 rounded-full ${person.accent} border flex items-center justify-center text-xl font-serif font-bold mx-auto mb-6`}>
                  {person.initials}
                </div>
                <h3 className="font-serif text-lg text-white mb-1">{person.name}</h3>
                <span className="text-[9px] uppercase tracking-widest text-primary font-bold block mb-5">{person.role}</span>
                <p className="text-muted-foreground text-sm leading-relaxed">{person.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 md:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-15" alt="" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Ready to Experience<br />Drake Hotel?</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            Book your stay, plan your visit to the adventure park, or reach out to discuss investment and partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors">
                Contact Us <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/hotel">
              <button className="px-12 py-4 border border-white/25 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                Explore Hotel
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
