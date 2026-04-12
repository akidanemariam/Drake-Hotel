import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Instagram, Facebook, Twitter, Mail, MapPin, Phone, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Hotel", path: "/hotel" },
  { name: "Park", path: "/park" },
  { name: "Dining", path: "/dining" },
  { name: "Shopping", path: "/shopping" },
  { name: "Events", path: "/events" },
  { name: "Contact", path: "/contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  React.useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">

      {/* ─── NAVBAR ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/98 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group shrink-0">
            <span className="font-serif text-xl md:text-2xl tracking-[0.15em] text-primary transition-opacity group-hover:opacity-80">DRAKE</span>
            <span className="text-[8px] uppercase tracking-[0.25em] text-white/35 mt-0.5">Hotel & Adventure Park Ethiopia</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`relative text-[11px] uppercase tracking-wider px-3.5 py-2 transition-colors hover:text-primary ${
                  location === link.path ? "text-primary" : "text-white/60"
                }`}
              >
                {link.name}
                {location === link.path && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-3 right-3 h-px bg-primary"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-5">
            <Link href="/contact">
              <button className="flex items-center gap-2.5 px-7 py-2.5 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Book Now
              </button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="xl:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div key="x" initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={20} className="text-white" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -45, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={20} className="text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* ─── Mobile menu ─── */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden fixed inset-0 top-16 bg-background/99 backdrop-blur-2xl z-40 flex flex-col"
            >
              <nav className="flex flex-col flex-1 container mx-auto px-6 pt-8 pb-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={link.path}
                      className={`flex items-center justify-between py-5 border-b border-white/5 text-base font-medium uppercase tracking-wider transition-colors hover:text-primary ${
                        location === link.path ? "text-primary" : "text-white/70"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={14} className={location === link.path ? "text-primary" : "text-white/20"} />
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55 }}
                  className="mt-8"
                >
                  <Link href="/contact">
                    <button className="w-full py-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                      Book Your Stay
                    </button>
                  </Link>
                </motion.div>
              </nav>
              <div className="container mx-auto px-6 pb-10">
                <p className="text-white/20 text-[10px] uppercase tracking-widest">Mekelle · Tigray · Ethiopia</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ─── PAGE ─── */}
      <main className="flex-1">
        {children}
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="bg-background border-t border-white/5">
        {/* Top strip */}
        <div className="bg-primary/10 border-b border-primary/10 py-5">
          <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <span className="text-white text-sm font-serif">Drake Hotel & Adventure Park Ethiopia</span>
              <span className="text-muted-foreground text-xs ml-3">— Mekelle, Tigray, Ethiopia</span>
            </div>
            <div className="flex gap-5">
              <a href="#" aria-label="Instagram" className="text-white/30 hover:text-primary transition-colors"><Instagram size={16} /></a>
              <a href="#" aria-label="Facebook" className="text-white/30 hover:text-primary transition-colors"><Facebook size={16} /></a>
              <a href="#" aria-label="Twitter" className="text-white/30 hover:text-primary transition-colors"><Twitter size={16} /></a>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <span className="font-serif text-3xl tracking-[0.15em] text-primary block mb-1">DRAKE</span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/30 block mb-6">Hotel & Adventure Park Ethiopia</span>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-xs">
                Ethiopia's first integrated five-star luxury hotel and adventure park. Redefining tourism and entertainment for East Africa — built with pride in Mekelle, Tigray.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <MapPin size={13} className="text-primary shrink-0" />
                  <span className="text-muted-foreground text-xs">Mekelle, Tigray Region, Ethiopia</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={13} className="text-primary shrink-0" />
                  <a href="tel:+251911234567" className="text-muted-foreground text-xs hover:text-primary transition-colors">+251 91 123 4567</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={13} className="text-primary shrink-0" />
                  <a href="mailto:info@drakehotelethiopia.com" className="text-muted-foreground text-xs hover:text-primary transition-colors">info@drakehotelethiopia.com</a>
                </div>
              </div>
            </div>

            {/* Nav links */}
            <div>
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-primary mb-6">Discover</h4>
              <ul className="space-y-3">
                {navLinks.slice(0, 4).map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1.5 group">
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 h-px bg-primary shrink-0" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-primary mb-6">Experiences</h4>
              <ul className="space-y-3">
                {navLinks.slice(4).map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1.5 group">
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 h-px bg-primary shrink-0" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[9px] uppercase tracking-widest font-bold text-primary mb-6">Hours</h4>
              <ul className="space-y-3 text-xs text-muted-foreground">
                <li><span className="text-white/50 block text-[9px] uppercase tracking-wider mb-0.5">Hotel</span>24/7 — 365 Days</li>
                <li><span className="text-white/50 block text-[9px] uppercase tracking-wider mb-0.5">Adventure Park</span>9:00 AM – 10:00 PM</li>
                <li><span className="text-white/50 block text-[9px] uppercase tracking-wider mb-0.5">Fine Dining</span>6:30 PM – 11:00 PM</li>
                <li><span className="text-white/50 block text-[9px] uppercase tracking-wider mb-0.5">Café & Retail</span>6:00 AM – 9:00 PM</li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-[10px] tracking-wide">&copy; {new Date().getFullYear()} Drake Hotel & Adventure Park Ethiopia. All rights reserved.</p>
            <p className="text-white/15 text-[10px] tracking-wider uppercase">The First of Its Kind in Ethiopia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
