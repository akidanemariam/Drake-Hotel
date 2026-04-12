import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import GalleryGrid from "@/components/GalleryGrid";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";

const highlights = [
  { title: "Five-Star Hotel", desc: "Opulent suites and world-class service in the heart of Mekelle.", img: "https://images.unsplash.com/photo-1542314831-c6a4d142481f?q=80&w=2070&auto=format&fit=crop", link: "/hotel" },
  { title: "Adventure Park", desc: "Ethiopia's first roller coaster and thrilling rides for all ages.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop", link: "/park" },
  { title: "Fine Dining", desc: "From world-class fine dining to artisanal coffee and pastries.", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop", link: "/dining" },
  { title: "Luxury Retail", desc: "Exclusive boutiques and authentic Ethiopian artisan crafts.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop", link: "/shopping" },
];

const experiences = [
  { title: "Romantic Getaway", desc: "A breathtaking backdrop for couples — sunset dinners, spa retreats, and private balconies.", img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop" },
  { title: "Family Adventure", desc: "Unforgettable rides, splash zones, and kid-friendly dining for the whole family.", img: "https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?q=80&w=2070&auto=format&fit=crop" },
  { title: "Corporate Events", desc: "State-of-the-art conference facilities with team-building in the adventure park.", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop" },
  { title: "Cultural Immersion", desc: "Explore Tigray's ancient rock-hewn churches and vibrant heritage through guided tours.", img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop" },
];

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="flex flex-col">
      {/* HERO with parallax */}
      <section ref={heroRef} className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1542314831-c6a4d142481f?q=80&w=2070&auto=format&fit=crop"
            alt="Drake Hotel Exterior"
            className="w-full h-[120%] object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
        </motion.div>

        <div className="container relative z-10 px-4 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-primary tracking-[0.4em] uppercase text-sm mb-6 block font-medium">Mekelle, Tigray, Ethiopia</span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-6 drop-shadow-2xl leading-tight">
              Ethiopia's First<br />Luxury Destination
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              A world-class five-star hotel and adventure park in the heart of Mekelle — where luxury meets adventure.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/hotel">
              <Button size="lg" className="rounded-none uppercase tracking-widest px-10 py-6 text-sm">
                Explore the Hotel
              </Button>
            </Link>
            <Link href="/park">
              <Button size="lg" variant="outline" className="rounded-none uppercase tracking-widest px-10 py-6 text-sm border-white/30 text-white hover:bg-white/10">
                Adventure Park
              </Button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* HIGHLIGHTS GRID */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">The Experience</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white">One Destination.<br />Endless Experiences.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link href={h.link} className="block group relative overflow-hidden aspect-[3/4]">
                  <img
                    src={h.img}
                    alt={h.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-serif text-white mb-2">{h.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{h.desc}</p>
                    <span className="text-primary text-xs uppercase tracking-widest font-bold mt-4 block group-hover:underline">
                      Discover More
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[
              { stat: "5★", label: "Hotel Rating" },
              { stat: "20+", label: "Park Attractions" },
              { stat: "5", label: "Dining Venues" },
              { stat: "1st", label: "In Ethiopia" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="text-5xl md:text-6xl font-serif text-primary block mb-2">{item.stat}</span>
                <span className="text-muted-foreground text-sm uppercase tracking-widest">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">For Every Guest</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">What Brings You Here?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative overflow-hidden group h-64"
              >
                <img
                  src={exp.img}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-serif text-white mb-2">{exp.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GalleryGrid />
      <Testimonials />
      <FAQSection />

      {/* NEWSLETTER SIGNUP BANNER */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-foreground/70 tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Stay Updated</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Join Our Inner Circle</h2>
            <p className="text-white/75 mb-10 leading-relaxed">
              Be the first to know about exclusive offers, park openings, seasonal events, and special packages at Drake Hotel & Adventure Park Ethiopia.
            </p>
            {subscribed ? (
              <div className="bg-white/10 border border-white/20 px-8 py-5 inline-block">
                <p className="text-white font-serif text-lg">Thank you for subscribing!</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-white/10 border border-white/20 px-5 py-3.5 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors"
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
