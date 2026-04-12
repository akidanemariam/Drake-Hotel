import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import GalleryGrid from "@/components/GalleryGrid";

const rooms = [
  {
    name: "Standard Room",
    tag: "From USD 180 / night",
    desc: "Elegantly appointed with modern Ethiopian design touches, offering all the comfort you need for a superb stay. Perfect for solo travelers and couples.",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    features: ["King or Twin Beds", "City View", "Smart TV", "Complimentary Breakfast"]
  },
  {
    name: "Deluxe Room",
    tag: "From USD 280 / night",
    desc: "A step up in space and luxury — featuring premium furnishings, a rain shower, and sweeping views of the Mekelle cityscape.",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop",
    features: ["King Bed", "Park or City View", "Rain Shower", "Lounge Corner", "Minibar"]
  },
  {
    name: "Executive Suite",
    tag: "From USD 480 / night",
    desc: "A generously proportioned sanctuary featuring a separate living area, soaking tub, and direct access to the Executive Lounge.",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop",
    features: ["Separate Living Room", "Soaking Tub", "Executive Lounge Access", "Butler on Request"]
  },
  {
    name: "Presidential Suite",
    tag: "From USD 950 / night",
    desc: "Our most opulent offering. Spanning over 2,000 sq ft with panoramic views of the adventure park and Mekelle skyline, private dining, and dedicated butler service.",
    img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
    features: ["Private Dining Room", "Dedicated Butler", "Grand Balcony", "VIP Park Access", "Limousine Transfer"]
  }
];

const amenities = [
  { name: "Infinity Pool", desc: "A breathtaking zero-edge pool overlooking the adventure park and Tigray highlands.", img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop" },
  { name: "World-Class Spa", desc: "Holistic wellness therapies blending Ethiopian healing traditions with modern treatments.", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" },
  { name: "Fitness Center", desc: "State-of-the-art equipment, personal trainers, and yoga studio available 24/7.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" },
  { name: "Event Spaces", desc: "Ballrooms and conference suites for weddings, corporate events, and private celebrations.", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop" },
  { name: "Rooftop Terrace", desc: "An elevated open-air lounge with panoramic views and a curated cocktail menu.", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" },
  { name: "VIP Park Access", desc: "Fast-track entry and reserved seating for all hotel guests at the Adventure Park.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" },
];

export default function Hotel() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[80vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1542314831-c6a4d142481f?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-[120%] object-cover opacity-60"
            alt="Hotel Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            Five-Star Luxury
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Drake <span className="text-primary italic">Hotel</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl font-light">
            World-class accommodation, exceptional service, and Ethiopian soul — in the heart of Mekelle, Tigray.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-4 mt-8">
            <Link href="/contact">
              <Button size="lg" className="rounded-none uppercase tracking-widest px-10 py-6 text-sm">
                Book Your Stay
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ROOMS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Accommodations</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Rooms & Suites</h2>
          </motion.div>
          <div className="space-y-16">
            {rooms.map((room, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col lg:flex-row gap-10 items-stretch ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group h-72 lg:h-auto">
                  <img
                    src={room.img}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 min-h-[300px]"
                  />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col justify-center py-4">
                  <span className="text-primary text-xs uppercase tracking-widest font-bold mb-3">{room.tag}</span>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-5">{room.name}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{room.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {room.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-sm text-white/70">
                        <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <button className="text-primary uppercase tracking-[0.2em] text-xs border-b border-primary pb-1.5 font-bold hover:text-primary/70 transition-colors w-fit">
                      Enquire & Book
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Hotel Facilities</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">World-Class Amenities</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden"
              >
                <div className="overflow-hidden h-52">
                  <img
                    src={a.img}
                    alt={a.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="bg-background border border-white/5 border-t-0 p-6 hover:border-primary/20 transition-colors">
                  <h3 className="font-serif text-lg text-white mb-2">{a.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINE DETAILS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-serif text-white mb-4">The Details That Define Excellence</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "24-Hour Concierge", "Limousine Service", "Helicopter Landing Pad",
              "Private Dining In-Suite", "Sommelier on Call", "Custom Pillow Menu",
              "Complimentary Minibar", "Ethiopian Coffee Ceremony"
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-white/5 p-6 text-center hover:border-primary/40 transition-colors"
              >
                <p className="text-sm text-white font-medium leading-snug">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GalleryGrid />

      {/* BOOKING CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <span className="text-white/60 tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Reserve Your Stay</span>
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Begin Your Drake Hotel Experience</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Our reservations team is available around the clock. Contact us to book your room, arrange special amenities, or plan a bespoke itinerary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
                Book Now
              </button>
            </Link>
            <a href="tel:+251911234567">
              <button className="px-12 py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">
                Call Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
