import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Hotel", path: "/hotel" },
  { name: "Adventure Park", path: "/park" },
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
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-background/97 backdrop-blur-xl border-b border-white/5 shadow-2xl py-3"
            : "bg-gradient-to-b from-black/60 to-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-serif text-xl tracking-widest text-primary">DRAKE</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">Hotel & Adventure Park Ethiopia</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5">
            {links.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[12px] uppercase tracking-wider transition-colors hover:text-primary ${
                  location === link.path ? "text-primary" : "text-white/75"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact">
              <Button variant="default" className="rounded-none uppercase tracking-widest text-xs px-7 py-2.5 h-auto">
                Book Now
              </Button>
            </Link>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:hidden absolute top-full left-0 w-full bg-background/99 backdrop-blur-2xl border-b border-white/5 shadow-2xl py-6 px-6 flex flex-col gap-2"
            >
              {links.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.path}
                    className={`block py-3 text-sm uppercase tracking-widest font-medium border-b border-white/5 transition-colors hover:text-primary ${
                      location === link.path ? "text-primary" : "text-white/70"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4">
                <Link href="/contact">
                  <Button className="w-full rounded-none uppercase tracking-widest text-xs py-3 h-auto">
                    Book Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-background border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <span className="font-serif text-2xl tracking-widest text-primary block mb-2">DRAKE</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-5">Hotel & Adventure Park Ethiopia</span>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Ethiopia's first integrated five-star luxury hotel and adventure park. Located in the heart of Mekelle, Tigray.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-white/40 hover:text-primary transition-colors" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href="#" className="text-white/40 hover:text-primary transition-colors" aria-label="Facebook">
                  <Facebook size={18} />
                </a>
                <a href="#" className="text-white/40 hover:text-primary transition-colors" aria-label="Twitter">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-primary mb-5">Hotel</h4>
              <ul className="space-y-3">
                {links.slice(0, 4).map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-primary mb-5">Experiences</h4>
              <ul className="space-y-3">
                {links.slice(4).map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-primary mb-5">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                  <address className="not-italic text-sm text-muted-foreground leading-snug">
                    Mekelle, Tigray<br />Ethiopia
                  </address>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={14} className="text-primary shrink-0" />
                  <a href="tel:+251911234567" className="text-muted-foreground hover:text-primary text-sm transition-colors">+251 91 123 4567</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={14} className="text-primary shrink-0" />
                  <a href="mailto:info@drakehotelethiopia.com" className="text-muted-foreground hover:text-primary text-sm transition-colors">info@drakehotelethiopia.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-white/25 text-xs">&copy; {new Date().getFullYear()} Drake Hotel & Adventure Park Ethiopia. All rights reserved.</p>
            <p className="text-white/25 text-xs">The first of its kind in Ethiopia — Mekelle, Tigray</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
