import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";

const events = [
  {
    title: "Weddings & Celebrations",
    tag: "Love & Ceremony",
    desc: "Say 'I do' in our spectacular Grand Ballroom or amidst our lush private gardens. Our dedicated wedding planners handle every detail — florals, catering, entertainment, and honeymoon suite — to create the most unforgettable day of your life.",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
    features: ["Grand Ballroom (800 guests)", "Garden Ceremony Venue", "Bridal Suite", "In-House Wedding Planner", "Custom Catering Menus"]
  },
  {
    title: "Corporate Conferences & Retreats",
    tag: "Business & Leadership",
    desc: "State-of-the-art conference facilities with high-speed connectivity, professional AV equipment, and breakout rooms — paired with unforgettable team-building experiences in the adventure park.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    features: ["Main Conference Hall (500 seats)", "8 Breakout Rooms", "Hybrid AV & Streaming Setup", "Team-Building Packages", "On-Site Catering & Coffee Breaks"]
  },
  {
    title: "Birthday & Private Parties",
    tag: "Milestone Moments",
    desc: "From intimate birthday dinners to spectacular milestone celebrations — Drake Hotel creates tailor-made experiences with private rooms, custom decor, bespoke menus, and exclusive park access for your group.",
    img: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop",
    features: ["Private Event Spaces", "Custom Cakes & Catering", "Exclusive Park Access", "Group Hotel Rates", "Dedicated Event Host"]
  },
  {
    title: "Family Reunions & Gatherings",
    tag: "Family & Heritage",
    desc: "Reunions, anniversaries, communions, and milestone family gatherings — Drake Hotel accommodates groups of all sizes with bespoke family packages spanning hotel, park, and dining.",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2069&auto=format&fit=crop",
    features: ["Multi-Room Block Bookings", "Family Park Packages", "Children's Activity Program", "Group Dining Menus", "Private Shuttle Service"]
  },
  {
    title: "Tourism & Heritage Packages",
    tag: "Culture & Exploration",
    desc: "Guided excursions from the hotel to ancient rock-hewn churches, dramatic landscapes, and historic Aksumite sites of Tigray — blending five-star luxury with authentic cultural immersion.",
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop",
    features: ["Professional Guide Service", "4x4 Luxury Excursions", "UNESCO Site Access", "Cultural Dinner Experiences", "Fully Flexible Itineraries"]
  },
  {
    title: "Seasonal Festivals & Entertainment",
    tag: "Events & Nightlife",
    desc: "Drake Hotel hosts spectacular seasonal events throughout the year — Ethiopian New Year galas, Timkat celebrations, summer festival nights with live music, and iconic New Year's Eve countdowns.",
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    features: ["Live Entertainment & Performances", "Themed Decor & Lighting Rigs", "Special Festival Menus", "Priority Access for Hotel Guests", "VIP Tables Available"]
  }
];

export default function Events() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] lg:h-[80vh] xl:h-[85vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" className="w-full h-[120%] object-cover" alt="Events Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Events & Occasions</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[0.9] mb-6">
            Unforgettable<br /><span className="text-primary italic">Moments</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 max-w-xl font-light leading-relaxed mb-10">
            From grand weddings to intimate celebrations — Drake Hotel is the ultimate venue for every occasion and milestone in Mekelle.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Link href="/contact">
              <button className="group flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Plan Your Event <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* EVENTS */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">What We Host</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
              Every Occasion<br /><span className="text-primary italic">Deserves Drake</span>
            </h2>
          </motion.div>

          <div className="space-y-24">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col lg:flex-row gap-0 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group relative h-[260px] md:h-[340px] lg:h-auto lg:min-h-[380px] xl:min-h-[480px]">
                  <img
                    src={event.img}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-2">{event.tag}</span>
                  </div>
                </div>

                <div className={`w-full lg:w-1/2 flex flex-col justify-center py-14 ${i % 2 !== 0 ? "lg:pr-16 xl:pr-24 lg:pl-8" : "lg:pl-16 xl:pl-24 lg:pr-8"} px-6`}>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-6 leading-tight">{event.title}</h3>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">{event.desc}</p>
                  <ul className="space-y-3 mb-10 border-t border-white/5 pt-8">
                    {event.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-sm text-white/70">
                        <Check size={12} className="text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <button className="group inline-flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/50 pb-1.5 hover:border-primary transition-colors">
                      Enquire Now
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
          <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover opacity-15" alt="" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Plan Your Event<br />at Drake Hotel</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            Our dedicated events team is ready to help you create an extraordinary experience. Contact us to discuss your requirements and receive a bespoke proposal.
          </p>
          <Link href="/contact">
            <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors mx-auto">
              Get in Touch <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
