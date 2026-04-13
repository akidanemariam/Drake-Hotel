import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const shops = [
  {
    name: "Drake Signature Boutique",
    cat: "Luxury Goods",
    badge: "Flagship Store",
    desc: "Curated luxury fashion, accessories, and lifestyle products from both global and Ethiopian designers — the ultimate destination for the discerning shopper.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    wide: true
  },
  {
    name: "Tigray Artisans",
    cat: "Artisan Crafts",
    badge: "Authentic Ethiopian",
    desc: "Handcrafted textiles, leather goods, traditional jewelry, and ceramics sourced directly from Tigray's master craftspeople. Authentic, unique, and unforgettable.",
    img: "https://images.unsplash.com/photo-1610052309197-e317318db4be?q=80&w=2070&auto=format&fit=crop",
    wide: false
  },
  {
    name: "Drake Gift Shop",
    cat: "Gifts & Souvenirs",
    badge: "Take Drake Home",
    desc: "From branded keepsakes to premium Ethiopian coffee kits and curated gift sets — everything you need to bring a piece of Drake Hotel to those who couldn't be there.",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop",
    wide: false
  },
  {
    name: "Avenue Fashion",
    cat: "Boutique Fashion",
    badge: "Resort Wear",
    desc: "Contemporary international and Ethiopian fashion for men and women. Resort wear, formalwear, and everyday luxury — curated with the Drake guest in mind.",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
    wide: true
  },
];

const featured = [
  { name: "Tigrayan Woven Scarf", price: "From USD 45", img: "https://images.unsplash.com/photo-1515562141207-7a8ea3a116ef?q=80&w=2070&auto=format&fit=crop" },
  { name: "Ethiopian Coffee Set", price: "From USD 60", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" },
  { name: "Drake Branded Gift Box", price: "From USD 25", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" },
  { name: "Artisan Silver Jewelry", price: "From USD 85", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2070&auto=format&fit=crop" },
  { name: "Traditional Leather Bag", price: "From USD 120", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop" },
  { name: "Tigray Ceramic Art", price: "From USD 35", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=2070&auto=format&fit=crop" },
];

export default function Shopping() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[65vh] lg:h-[75vh] xl:h-[80vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover" alt="Shopping Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        </motion.div>
        <div className="absolute top-24 left-8 w-12 h-12 border-t border-l border-primary/30 pointer-events-none" />

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-6 relative z-10 pb-24">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Retail & Boutiques</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[0.9] mb-6">
            Shop at<br /><span className="text-primary italic">Drake</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg text-white/60 max-w-xl font-light leading-relaxed">
            From authentic Ethiopian artisan crafts to global luxury brands — Drake's curated retail experience brings the best of the world to Mekelle.
          </motion.p>
        </motion.div>
      </section>

      {/* STORES GRID */}
      <section className="py-14 md:py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Our Stores</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
              The Drake<br /><span className="text-primary italic">Shopping Experience</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {shops.map((shop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group overflow-hidden bg-card border border-white/5 hover:border-primary/20 transition-all duration-500 ${shop.wide && i === 0 ? "lg:col-span-2" : ""} ${shop.wide && i === 3 ? "lg:col-span-2" : ""}`}
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={shop.img}
                    alt={shop.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-2">{shop.badge}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest">{shop.cat}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl text-white mb-4 leading-tight">{shop.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{shop.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED ITEMS */}
      <section className="py-14 md:py-20 lg:py-28 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Featured</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                Highlighted<br /><span className="text-primary italic">Products</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-xs leading-relaxed text-sm">
              Handpicked selections representing the best of what Drake Hotel's retail experience has to offer.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featured.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group cursor-default"
              >
                <div className="aspect-square overflow-hidden mb-3 bg-card border border-white/5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>
                <h4 className="text-white text-xs font-medium leading-tight mb-1">{item.name}</h4>
                <span className="text-primary text-[11px] font-bold">{item.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-14 md:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-15" alt="" />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">Take Ethiopia Home<br />With You</h2>
          <p className="text-white/70 mb-12 leading-relaxed font-light">
            Our concierge team can arrange personal shopping assistance, custom gift hampers, or shipping for international guests.
          </p>
          <Link href="/contact">
            <button className="group flex items-center gap-2.5 px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors mx-auto">
              Contact Our Concierge <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
