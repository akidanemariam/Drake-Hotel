import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

const events = [
  {
    title: "Weddings & Celebrations",
    desc: "Say 'I do' in our spectacular Grand Ballroom or amidst our lush private gardens. Our dedicated wedding planners handle every detail — flowers, catering, entertainment, and honeymoon suite — to create the most unforgettable day of your life.",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
    features: ["Grand Ballroom (800 guests)", "Garden Ceremony Venue", "Bridal Suite", "In-House Wedding Planner", "Custom Catering Menus"]
  },
  {
    title: "Corporate Conferences & Retreats",
    desc: "State-of-the-art conference facilities with high-speed connectivity, AV equipment, and breakout rooms — paired with unforgettable team-building experiences in the adventure park.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    features: ["Main Conference Hall (500 seats)", "8 Breakout Rooms", "Hybrid AV Setup", "Team-Building Packages", "On-Site Catering"]
  },
  {
    title: "Birthday & Private Parties",
    desc: "From intimate birthday dinners to spectacular milestone celebrations — Drake Hotel creates tailor-made birthday experiences with private rooms, custom decor, and exclusive park access for your group.",
    img: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop",
    features: ["Private Event Spaces", "Custom Cakes & Catering", "Exclusive Park Access", "Group Hotel Rates", "Dedicated Event Host"]
  },
  {
    title: "Family Events & Celebrations",
    desc: "Reunions, anniversaries, communions, and milestone family gatherings — Drake Hotel can accommodate groups of all sizes with bespoke family packages that span the hotel, park, and dining.",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2069&auto=format&fit=crop",
    features: ["Multi-Room Bookings", "Family Park Packages", "Children's Activity Program", "Group Dining Menus", "Shuttle Service"]
  },
  {
    title: "Tourism & Heritage Packages",
    desc: "Guided excursions from the hotel to the ancient rock-hewn churches, dramatic landscapes, and historic sites of Tigray — blending five-star luxury with authentic cultural immersion.",
    img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop",
    features: ["Professional Guide Service", "4x4 Excursions", "Historical Site Access", "Cultural Dinner Experiences", "Flexible Itineraries"]
  },
  {
    title: "Seasonal Festivals & Nights",
    desc: "Drake Hotel hosts spectacular seasonal events throughout the year — Ethiopian New Year galas, Timkat celebrations, summer festival nights with live music, and New Year's Eve countdowns.",
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    features: ["Live Entertainment", "Themed Decor & Lighting", "Special Menus", "Priority Reservations for Hotel Guests", "VIP Tables Available"]
  }
];

export default function Events() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop" className="w-full h-[120%] object-cover opacity-50" alt="Events Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            Events & Occasions
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-4 leading-tight">
            Unforgettable <span className="text-primary italic">Moments</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl font-light">
            From grand weddings to intimate celebrations — Drake Hotel is the ultimate venue for every occasion.
          </motion.p>
        </div>
      </section>

      {/* EVENTS LIST */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-12 items-stretch ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group h-72 lg:h-auto">
                  <img
                    src={event.img}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[300px]"
                  />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col justify-center py-4">
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-5">{event.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{event.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {event.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-sm text-white/70">
                        <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <button className="text-primary uppercase tracking-[0.2em] text-xs border-b border-primary pb-1.5 font-bold hover:text-primary/70 transition-colors w-fit">
                      Enquire Now
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Plan Your Event at Drake Hotel</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Our dedicated events team is ready to help you create an extraordinary experience. Contact us to discuss your event requirements and receive a custom proposal.
          </p>
          <Link href="/contact">
            <button className="px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
              Get in Touch
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
