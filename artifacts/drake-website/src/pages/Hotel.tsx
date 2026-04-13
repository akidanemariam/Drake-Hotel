import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";

const rooms = [
  {
    name: "Standard Room",
    tag: "From USD 180 / Night",
    desc: "Elegantly appointed with modern Ethiopian design touches. Perfect for solo travelers and couples seeking comfort and style without compromise.",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    features: ["King or Twin Beds", "City View Balcony", "Smart 65\" TV", "Complimentary Breakfast", "High-Speed Wi-Fi"]
  },
  {
    name: "Deluxe Room",
    tag: "From USD 280 / Night",
    desc: "Premium furnishings, a walk-in rain shower, and sweeping views of the Mekelle cityscape. A step above in every sense of the word.",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop",
    features: ["King Bed", "Park or City Panoramic View", "Rain Shower & Soaking Bath", "Private Lounge Corner", "Premium Minibar"]
  },
  {
    name: "Executive Suite",
    tag: "From USD 480 / Night",
    desc: "A generously proportioned sanctuary with a separate living area, grand soaking tub, and exclusive access to the Executive Lounge and butler service.",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop",
    features: ["Separate Living Room", "Grand Soaking Tub", "Executive Lounge Access", "Butler on Request", "VIP Park Access"]
  },
  {
    name: "Presidential Suite",
    tag: "From USD 950 / Night",
    desc: "Our most opulent offering. 2,000+ sq ft of pure luxury featuring panoramic views of the adventure park and Mekelle skyline, a private dining room, and a dedicated butler.",
    img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
    features: ["Private Dining Room", "Dedicated Butler 24/7", "Grand Wraparound Balcony", "VIP Park Fast-Track Access", "Limousine Airport Transfer"]
  }
];

const amenities = [
  { name: "Infinity Pool", desc: "A breathtaking zero-edge pool overlooking the adventure park and Tigray highlands — best enjoyed at golden hour.", img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop" },
  { name: "World-Class Spa", desc: "Holistic wellness therapies blending Ethiopian healing traditions with modern treatments. Steam rooms, hammam, and private suites.", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" },
  { name: "Fitness & Wellness Center", desc: "State-of-the-art equipment, certified personal trainers, yoga studio, and dedicated meditation spaces available 24/7.", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" },
  { name: "Grand Event Spaces", desc: "Ballrooms and conference suites with world-class AV for weddings, corporate retreats, and private celebrations of all sizes.", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop" },
  { name: "Sky Rooftop Terrace", desc: "An elevated open-air lounge with panoramic views across Mekelle. Perfect for cocktail events or private sunset dinners.", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" },
  { name: "VIP Park Access", desc: "Fast-track entry, reserved seating, and premium cabana rentals at the adventure park — exclusively for hotel guests.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" },
];

const fineTouches = [
  "24-Hour Concierge", "Limousine Airport Transfer", "Helicopter Landing Pad",
  "In-Suite Private Dining", "Sommelier on Call", "Custom Pillow Menu",
  "Complimentary Minibar", "Ethiopian Coffee Ceremony", "Nightly Turndown Service",
  "Bespoke Toiletries", "Personalized Welcome Gifts", "Laundry & Valet"
];

export default function Hotel() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">

      {/* HERO */}
      <section ref={heroRef} className="relative h-[75vh] lg:h-[85vh] xl:h-[90vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-[120%] object-cover"
            alt="Hotel Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        </motion.div>

        {/* Corner decorations */}
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />
        <div className="absolute top-24 right-8 w-12 h-12 border-t border-r border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Five-Star Luxury</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-[0.9]">
            Drake<br /><span className="text-primary italic">Hotel</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 max-w-xl font-light leading-relaxed mb-10">
            World-class accommodation, impeccable service, and the warmth of Ethiopian soul — in the heart of Mekelle, Tigray.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <button className="group flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Reserve Your Stay
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ROOMS */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Accommodations</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">
              Rooms &<br /><span className="text-primary italic">Suites</span>
            </h2>
          </motion.div>

          <div className="space-y-24">
            {rooms.map((room, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col lg:flex-row gap-0 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2 overflow-hidden group relative h-[260px] md:h-[340px] lg:h-auto lg:min-h-[420px] xl:min-h-[520px]">
                  <img
                    src={room.img}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-2">{room.tag}</span>
                  </div>
                </div>

                <div className={`w-full lg:w-1/2 flex flex-col justify-center py-14 ${i % 2 !== 0 ? "lg:pr-16 xl:pr-24 lg:pl-8" : "lg:pl-16 xl:pl-24 lg:pr-8"} px-6`}>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-6 leading-tight">{room.name}</h3>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">{room.desc}</p>
                  <ul className="space-y-3 mb-10 border-t border-white/5 pt-8">
                    {room.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-sm text-white/70">
                        <Check size={12} className="text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <button className="group inline-flex items-center gap-2.5 text-primary text-xs font-bold uppercase tracking-widest border-b border-primary/50 pb-1.5 hover:border-primary transition-colors">
                      Enquire & Book
                      <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-14 md:py-20 lg:py-28 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Facilities</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                World-Class<br /><span className="text-primary italic">Amenities</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed text-sm">
              Every detail of the Drake Hotel experience is designed to exceed expectation and leave an impression that lasts a lifetime.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {amenities.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group overflow-hidden bg-background border border-white/5 hover:border-primary/20 transition-colors duration-500"
              >
                <div className="overflow-hidden h-52">
                  <img
                    src={a.img}
                    alt={a.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-lg text-white mb-3">{a.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINE TOUCHES */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="h-px w-8 bg-primary/50" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">The Details</span>
              <div className="h-px w-8 bg-primary/50" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-4">The Details That<br /><span className="text-primary italic">Define Excellence</span></h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {fineTouches.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="bg-card border border-white/5 p-5 text-center hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group"
              >
                <span className="w-1 h-1 rounded-full bg-primary mx-auto mb-3 block group-hover:scale-150 transition-transform duration-300" />
                <p className="text-sm text-white/80 font-medium leading-snug">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GalleryGrid />

      {/* BOOKING CTA */}
      <section className="relative py-14 md:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-20" alt="" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-8 bg-white/30" />
            <span className="text-white/60 tracking-[0.4em] uppercase text-[10px] font-bold">Reserve</span>
            <div className="h-px w-8 bg-white/30" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Begin Your<br />Drake Hotel Experience</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            Our reservations team is available around the clock. Contact us to book your room, arrange special amenities, or plan a bespoke itinerary tailored exclusively for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors">
                Book Now <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <a href="tel:+251911234567">
              <button className="px-12 py-4 border border-white/25 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                Call Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
