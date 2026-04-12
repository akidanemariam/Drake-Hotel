import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

const values = [
  { num: "01", title: "Excellence", desc: "We hold every facet of the guest experience to the highest global standard — from the architecture to the last detail of service." },
  { num: "02", title: "Heritage", desc: "We celebrate Tigray's cultural richness and ensure our destination honors and uplifts the stories of this ancient land." },
  { num: "03", title: "Innovation", desc: "From Ethiopia's first roller coaster to world-class hospitality technology, we bring firsts that inspire the nation." },
  { num: "04", title: "Community", desc: "We invest in Mekelle's future — creating jobs, attracting tourism, and building a destination that serves all Ethiopians." },
];

const leadership = [
  { initials: "DT", name: "Daniel Tesfaye", role: "Founder & CEO", bio: "A visionary entrepreneur whose ambition to create Ethiopia's first integrated luxury resort became the defining project of a generation.", color: "bg-amber-900/30 text-amber-400" },
  { initials: "HA", name: "Hiwot Araya", role: "Chief Operating Officer", bio: "20+ years in luxury hospitality across Africa and Europe, Hiwot brings world-class operational expertise to every department.", color: "bg-blue-900/30 text-blue-400" },
  { initials: "KM", name: "Kaleb Meles", role: "Director of Experiences", bio: "Former park director at a leading European resort, Kaleb designed and oversees the entire adventure park operations and guest experience.", color: "bg-emerald-900/30 text-emerald-400" },
  { initials: "SF", name: "Sara Fissaha", role: "Head of Hospitality", bio: "A Tigray native who trained in London and Dubai, Sara ensures the warmth of Ethiopian culture is woven into every guest interaction.", color: "bg-rose-900/30 text-rose-400" },
];

const milestones = [
  { year: "First", title: "Roller Coaster in Ethiopia", desc: "A full-size thrill coaster bringing world-class adventure to East Africa." },
  { year: "First", title: "Integrated Resort Complex", desc: "Hotel, park, dining, shopping, and events — all under one iconic roof." },
  { year: "First", title: "Wave Pool in Tigray", desc: "A 1,000 sq meter ocean-quality wave pool in landlocked Ethiopia." },
  { year: "First", title: "Five-Star Destination in Mekelle", desc: "Redefining what luxury hospitality means for northern Ethiopia." },
];

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[80vh] flex items-end overflow-hidden pt-20">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop"
            alt="Tigray Landscape"
            className="w-full h-[120%] object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary tracking-[0.3em] uppercase text-sm mb-6 block font-bold"
          >
            The Vision
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif text-white leading-tight max-w-4xl"
          >
            A Monument to <span className="text-primary italic">Ambition</span> & Pride
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground leading-relaxed font-light max-w-2xl mt-6"
          >
            Drake Hotel & Adventure Park is a pioneering development in Mekelle, Tigray — built to become Ethiopia's defining luxury destination.
          </motion.p>
        </div>
      </section>

      {/* FIRSTS IN ETHIOPIA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Milestones</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Firsts for Ethiopia</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/5 p-8 hover:border-primary/30 transition-colors"
              >
                <span className="text-primary text-xs uppercase tracking-widest font-bold block mb-3">{m.year}</span>
                <h3 className="font-serif text-xl text-white mb-3">{m.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Our Foundation</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">The Values We Build On</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <span className="font-serif text-4xl text-primary/30 leading-none shrink-0">{v.num}</span>
                <div>
                  <h3 className="font-serif text-xl text-white mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION NARRATIVE */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Our Story</span>
            <h2 className="text-4xl font-serif text-white mb-8">Born from a Dream for Ethiopia</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Drake Hotel & Adventure Park began as a vision — a bold belief that Mekelle, the ancient capital of Tigray, deserves a world-class destination that reflects the region's historic greatness and cultural pride.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              The Tigray region is home to some of Africa's most remarkable history — the ancient Aksumite Empire, hundreds of rock-hewn churches, and a people of extraordinary resilience and warmth. Drake Hotel is our tribute to that legacy, built to the highest global standards.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our mission is simple: to build the destination that makes Ethiopians proud and shows the world what this nation is truly capable of.
            </p>
          </motion.div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-24 bg-card border-t border-white/5">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">The People Behind the Vision</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background border border-white/5 p-8 text-center hover:border-primary/30 transition-colors"
              >
                <div className={`w-16 h-16 rounded-full ${person.color} flex items-center justify-center text-xl font-serif font-bold mx-auto mb-5`}>
                  {person.initials}
                </div>
                <h3 className="font-serif text-lg text-white mb-1">{person.name}</h3>
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold block mb-4">{person.role}</span>
                <p className="text-muted-foreground text-sm leading-relaxed">{person.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Ready to Experience Drake Hotel?</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Book your stay, plan your visit to the adventure park, or reach out to discuss investment and partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="px-10 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
                Contact Us
              </button>
            </Link>
            <Link href="/hotel">
              <button className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">
                Explore Hotel
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
