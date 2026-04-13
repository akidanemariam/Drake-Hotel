import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import Marquee from "@/components/Marquee";
import GalleryGrid from "@/components/GalleryGrid";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const pillars = [
  {
    num: "01",
    title: "Five-Star Hotel",
    tag: "Accommodations",
    desc: "Opulent suites, butler service, an infinity pool, and world-class spa — every detail perfected for the most discerning guests.",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
    link: "/hotel",
    cta: "Explore Hotel"
  },
  {
    num: "02",
    title: "Adventure Park",
    tag: "Entertainment",
    desc: "Ethiopia's first roller coaster, wave pool, observation wheel, and 20+ thrilling attractions spanning four distinct zones.",
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
    link: "/park",
    cta: "See the Park"
  },
  {
    num: "03",
    title: "World-Class Dining",
    tag: "Gastronomy",
    desc: "Five curated dining venues — from Lumina fine dining to artisan coffee, authentic Ethiopian cuisine to international food court.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop",
    link: "/dining",
    cta: "View Dining"
  },
  {
    num: "04",
    title: "Luxury Retail",
    tag: "Shopping",
    desc: "Curated boutiques, Tigrayan artisan crafts, international fashion, and Drake-branded lifestyle products under one roof.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    link: "/shopping",
    cta: "Explore Shops"
  },
];

const splitFeatures = [
  {
    label: "Luxury Redefined",
    tag: "The Hotel",
    headline: "A Five-Star Sanctuary in the Heart of Tigray",
    body: "Drake Hotel rises above everything that has come before it in northern Ethiopia. Marble lobbies, bespoke Ethiopian art, panoramic suites, and a spa that rivals any in the world. Every element speaks to a single truth: you deserve the extraordinary.",
    sub: "Suites from USD 180 · Infinity Pool · World-Class Spa · 24-hr Butler Service",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop",
    link: "/hotel",
    cta: "Reserve a Room",
    side: "right",
  },
  {
    label: "Thrills Without Borders",
    tag: "The Park",
    headline: "Ethiopia's First — and Africa's Most Exciting — Amusement Park",
    body: "Imagine the roar of a roller coaster echoing across the Tigray highlands. Drake Adventure Park brings world-class rides, a massive wave pool, family zones, and a soaring observation wheel — creating a landmark experience that transforms Mekelle into a tourism powerhouse.",
    sub: "20+ Attractions · Roller Coaster · Wave Pool · Kids Zone · Sky Wheel",
    img: "https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?q=80&w=2070&auto=format&fit=crop",
    link: "/park",
    cta: "Explore the Park",
    side: "left",
  },
];

const heroWords = ["Ethiopia's", "First", "Luxury", "Destination"];

const stats = [
  { value: "5★", label: "Hotel Rating", desc: "International luxury standard" },
  { value: "20+", label: "Attractions", desc: "Rides, zones & experiences" },
  { value: "5", label: "Dining Venues", desc: "From fine dining to café" },
  { value: "1st", label: "In Ethiopia", desc: "Roller coaster & integrated resort" },
];

const experiences = [
  {
    title: "Romantic Escape",
    desc: "Sunset suites, candlelit dinners, spa rituals, and private balcony views over Mekelle.",
    img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
    tag: "For Couples"
  },
  {
    title: "Family Adventure",
    desc: "Rides, splash zones, kid-friendly dining, and memories that last a lifetime.",
    img: "https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?q=80&w=2070&auto=format&fit=crop",
    tag: "For Families"
  },
  {
    title: "Corporate Events",
    desc: "World-class conference halls, hybrid AV, and team-building in the adventure park.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    tag: "For Business"
  },
  {
    title: "Cultural Immersion",
    desc: "Guided tours to Tigray's ancient rock-hewn churches and historic Aksumite sites.",
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop",
    tag: "For Explorers"
  },
];

function HeroWord({ word, delay }: { word: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 60, rotateX: -30 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className="block"
    >
      {word}
    </motion.span>
  );
}

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.6], [1, 0]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="flex flex-col overflow-x-hidden">

      {/* ═══════════════════════════════════ HERO ═══════════════════════════════════ */}
      <section ref={heroRef} className="relative h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
            alt="Drake Hotel"
            className="w-full h-[120%] object-cover"
          />
          <div className="absolute inset-0 bg-background/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </motion.div>

        {/* Decorative corner lines */}
        <div className="absolute top-24 left-8 w-16 h-16 border-t border-l border-primary/30 pointer-events-none" />
        <div className="absolute top-24 right-8 w-16 h-16 border-t border-r border-primary/30 pointer-events-none" />
        <div className="absolute bottom-20 left-8 w-16 h-16 border-b border-l border-primary/30 pointer-events-none" />
        <div className="absolute bottom-20 right-8 w-16 h-16 border-b border-r border-primary/30 pointer-events-none" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-primary/60" />
            <span className="text-primary tracking-[0.4em] uppercase text-xs font-bold">Mekelle · Tigray · Ethiopia</span>
            <div className="h-px w-12 bg-primary/60" />
          </motion.div>

          <h1 className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl 2xl:text-[8rem] font-serif text-white leading-[0.95] mb-8 perspective-1000">
            {heroWords.map((word, i) => (
              <HeroWord key={i} word={word} delay={0.15 + i * 0.12} />
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-base md:text-lg text-white/60 max-w-xl mx-auto leading-relaxed mb-12 font-light tracking-wide"
          >
            A world-class five-star hotel and adventure park — where luxury hospitality meets East Africa's most thrilling entertainment destination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/hotel">
              <button className="group flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-all duration-300">
                Explore Hotel
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/park">
              <button className="flex items-center gap-3 px-10 py-4 border border-white/20 text-white/80 font-bold uppercase tracking-widest text-xs hover:border-primary/50 hover:text-primary transition-all duration-300">
                Adventure Park
              </button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown size={18} className="text-white/30" />
          </motion.div>
          <span className="text-white/25 text-[9px] uppercase tracking-[0.3em]">Discover</span>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════ MARQUEE ═══════════════════════════════════ */}
      <Marquee />

      {/* ═══════════════════════════════════ BRAND PILLARS ═══════════════════════════════════ */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 xl:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 md:mb-16 gap-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">The Experience</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
                One Destination.<br />
                <span className="text-primary italic">Every Experience.</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed text-sm md:text-base">
              Drake Hotel & Adventure Park brings together four world-class experiences in a single landmark destination in Mekelle, Tigray.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                <Link href={p.link} className="block group relative overflow-hidden h-[320px] md:h-[400px] lg:h-[460px] xl:h-[520px]">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                  {/* Number badge */}
                  <div className="absolute top-5 left-5">
                    <span className="font-serif text-5xl text-white/10 leading-none select-none">{p.num}</span>
                  </div>

                  {/* Tag */}
                  <div className="absolute top-5 right-5">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-primary/80 border border-primary/30 px-3 py-1.5">
                      {p.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-7">
                    <h3 className="text-2xl font-serif text-white mb-3 leading-tight">{p.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-0 group-hover:max-h-32 overflow-hidden">
                      {p.desc}
                    </p>
                    <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
                      <span>{p.cta}</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Bottom border reveal on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════ MANIFESTO ═══════════════════════════════════ */}
      <section ref={manifestoRef} className="relative py-14 md:py-20 lg:py-28 bg-card border-y border-white/5 overflow-hidden">
        {/* Decorative watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-serif text-[20vw] text-white/[0.02] leading-none whitespace-nowrap">DRAKE</span>
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-primary/50" />
              <span className="text-primary tracking-[0.4em] uppercase text-[10px] font-bold">Our Vision</span>
              <div className="h-px w-16 bg-primary/50" />
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-8">
              Born from a Dream<br />
              <span className="text-primary italic">for Ethiopia</span>
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-6 font-light">
              Drake Hotel & Adventure Park is not simply a resort. It is a statement — that Ethiopia deserves world-class. That Mekelle, the ancient capital of Tigray, can be a name known in every luxury traveler's itinerary.
            </p>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-12 font-light">
              We are building the destination that makes a nation proud. A place where the warmth of Ethiopian hospitality meets the ambition of a global vision.
            </p>
            <Link href="/about">
              <button className="group inline-flex items-center gap-3 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/50 pb-1.5 hover:border-primary transition-colors">
                Our Story
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════ SPLIT FEATURES ═══════════════════════════════════ */}
      {splitFeatures.map((feat, i) => (
        <section key={i} className="relative bg-background overflow-hidden">
          <div className={`flex flex-col ${feat.side === "right" ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: feat.side === "right" ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/2 h-[55vw] lg:h-auto min-h-[500px] relative overflow-hidden group"
            >
              <img
                src={feat.img}
                alt={feat.headline}
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent lg:bg-none" />

              {/* Label overlay on image */}
              <div className="absolute bottom-6 left-6 right-6 lg:hidden">
                <span className="text-primary text-xs uppercase tracking-widest font-bold">{feat.label}</span>
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div
              initial={{ opacity: 0, x: feat.side === "right" ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/2 flex items-center justify-center py-16 px-8 lg:px-16 xl:px-24"
            >
              <div className="max-w-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">{feat.tag}</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
                  {feat.headline}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  {feat.body}
                </p>
                <div className="border-t border-white/5 pt-6 mb-8">
                  <p className="text-xs text-muted-foreground tracking-widest uppercase leading-relaxed">
                    {feat.sub}
                  </p>
                </div>
                <Link href={feat.link}>
                  <button className="group flex items-center gap-3 px-8 py-3.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300">
                    {feat.cta}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* ═══════════════════════════════════ STATS ═══════════════════════════════════ */}
      <section className="py-14 md:py-20 lg:py-28 bg-card border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
          <span className="font-serif text-[30vw] text-white/[0.015] leading-none">★</span>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-8 bg-primary/50" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">By the Numbers</span>
              <div className="h-px w-8 bg-primary/50" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white">A Landmark in Every Sense</h2>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 max-w-5xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <AnimatedCounter value={s.value} label={s.label} description={s.desc} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════ EXPERIENCES ═══════════════════════════════════ */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 md:mb-16 gap-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">For Every Guest</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">
                What Brings<br /><span className="text-primary italic">You Here?</span>
              </h2>
            </div>
            <Link href="/contact">
              <button className="group flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/50 pb-1.5 hover:border-primary transition-colors shrink-0">
                Plan Your Visit
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative overflow-hidden group h-72 md:h-80 cursor-default"
              >
                <img
                  src={exp.img}
                  alt={exp.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Tag badge */}
                <div className="absolute top-5 left-5">
                  <span className="text-[9px] uppercase tracking-widest font-bold bg-primary/20 border border-primary/40 text-primary px-3 py-1.5">
                    {exp.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <h3 className="text-2xl font-serif text-white mb-2">{exp.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════ GALLERY ═══════════════════════════════════ */}
      <GalleryGrid />

      {/* ═══════════════════════════════════ TESTIMONIALS ═══════════════════════════════════ */}
      <Testimonials />

      {/* ═══════════════════════════════════ FAQ ═══════════════════════════════════ */}
      <FAQSection />

      {/* ═══════════════════════════════════ NEWSLETTER ═══════════════════════════════════ */}
      <section className="relative py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-c6a4d142481f?q=80&w=2070&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>

        {/* Decorative lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10 bg-white/30" />
              <span className="text-white/60 tracking-[0.4em] uppercase text-[10px] font-bold">Inner Circle</span>
              <div className="h-px w-10 bg-white/30" />
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 leading-tight">
              Be the First to Know
            </h2>
            <p className="text-white/70 mb-12 leading-relaxed text-base font-light">
              Join our exclusive mailing list for pre-opening offers, seasonal events, investment updates, and priority booking access at Drake Hotel & Adventure Park Ethiopia.
            </p>
            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="border border-white/20 bg-white/10 px-8 py-5 inline-block backdrop-blur-sm"
                >
                  <p className="text-white font-serif text-lg">You're on the list. Thank you.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-white/10 border border-white/20 border-r-0 px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors text-sm"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors whitespace-nowrap border border-transparent"
                  >
                    Subscribe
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
