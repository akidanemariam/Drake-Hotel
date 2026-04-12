import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

const shops = [
  {
    name: "Drake Signature Boutique",
    cat: "Luxury Goods",
    desc: "Curated luxury fashion, accessories, and lifestyle products from global and Ethiopian designers — the destination for the discerning shopper.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Tigray Artisans",
    cat: "Artisan Crafts",
    desc: "Handcrafted textiles, leather goods, traditional jewelry, and ceramics sourced directly from Tigray's master craftspeople. Authentic and unforgettable.",
    img: "https://images.unsplash.com/photo-1610052309197-e317318db4be?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Drake Gift & Souvenir Shop",
    cat: "Gift Shop",
    desc: "From branded keepsakes to Ethiopian coffee kits and curated gift sets — the perfect place to bring a piece of Drake Hotel home for friends and family.",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Avenue Fashion",
    cat: "Boutique Fashion",
    desc: "Contemporary international and Ethiopian fashion for men and women. Resort wear, formalwear, and everyday luxury — styled for the Drake guest.",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop"
  },
];

const featured = [
  { name: "Tigrayan Woven Scarf", price: "From USD 45", img: "https://images.unsplash.com/photo-1515562141207-7a8ea3a116ef?q=80&w=2070&auto=format&fit=crop" },
  { name: "Ethiopian Coffee Set", price: "From USD 60", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" },
  { name: "Drake Branded Luggage Tag", price: "From USD 25", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop" },
  { name: "Artisan Silver Jewelry", price: "From USD 85", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2070&auto=format&fit=crop" },
  { name: "Traditional Leather Bag", price: "From USD 120", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop" },
  { name: "Tigray Ceramic Bowl", price: "From USD 35", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=2070&auto=format&fit=crop" },
];

export default function Shopping() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section ref={heroRef} className="relative h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" className="w-full h-[120%] object-cover opacity-50" alt="Shopping Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 pb-20">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.3em] uppercase text-sm mb-4 block font-bold">
            Retail & Boutiques
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-serif text-white mb-4 leading-tight">
            Shop at <span className="text-primary italic">Drake</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/80 max-w-2xl font-light">
            From Ethiopian artisan crafts to global luxury brands — discover Drake's curated retail experience.
          </motion.p>
        </div>
      </section>

      {/* STORES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Our Stores</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">The Drake Shopping Experience</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shops.map((shop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden bg-card border border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={shop.img}
                    alt={shop.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <span className="text-primary text-xs uppercase tracking-widest font-bold block mb-3">{shop.cat}</span>
                  <h3 className="font-serif text-2xl text-white mb-4">{shop.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{shop.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED ITEMS */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary tracking-[0.3em] uppercase text-xs mb-4 block font-bold">Highlights</span>
            <h2 className="text-4xl font-serif text-white">Featured Products</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featured.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group"
              >
                <div className="aspect-square overflow-hidden mb-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h4 className="text-white text-sm font-medium leading-tight mb-1">{item.name}</h4>
                <span className="text-primary text-xs">{item.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Take a Piece of Ethiopia Home</h2>
          <p className="text-white/75 mb-10 leading-relaxed">
            Our concierge team can arrange personal shopping assistance or custom gift hampers for special occasions.
          </p>
          <Link href="/contact">
            <button className="px-12 py-4 bg-white text-primary font-bold uppercase tracking-widest text-sm hover:bg-white/90 transition-colors">
              Contact Our Concierge
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
