import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "A visionary project that fundamentally changes the landscape of luxury tourism in Ethiopia. Absolutely breathtaking in its ambition and execution.",
    author: "Elias T.",
    role: "International Tourism Investor",
    initial: "E"
  },
  {
    quote: "I never thought I'd see a world-class roller coaster steps away from a five-star suite in Mekelle, Tigray. This is a dream brought to life for all of Ethiopia.",
    author: "Sarah M.",
    role: "Senior Travel Journalist",
    initial: "S"
  },
  {
    quote: "The attention to detail, the cultural pride, and the sheer scale of this destination make it a must-visit. Drake Hotel is writing a new chapter for East Africa.",
    author: "David K.",
    role: "International Hospitality Expert",
    initial: "D"
  },
  {
    quote: "Drake Hotel represents a bold new era for Tigray. The facilities are impeccable and the warmth of service is unmatched anywhere in the region.",
    author: "Mekdes A.",
    role: "Director, Ethiopian Tourism Board",
    initial: "M"
  },
  {
    quote: "From the rides to the fine dining, every element has been crafted with world-class ambition. Ethiopia and all of Africa should be proud of what is being built here.",
    author: "James R.",
    role: "Adventure Travel Magazine Editor",
    initial: "J"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  };

  return (
    <section className="py-14 md:py-20 lg:py-28 bg-card border-y border-white/5 relative overflow-hidden">
      {/* Decorative watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-serif text-[18vw] text-white/[0.018] leading-none">"</span>
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary/50" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">Testimonials</span>
            <div className="h-px w-8 bg-primary/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            What the World<br /><span className="text-primary italic">Is Saying</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 80 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-3xl mx-auto"
            >
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-serif text-xl text-primary mx-auto mb-8">
                {testimonials[current].initial}
              </div>

              <p className="text-xl md:text-2xl lg:text-3xl font-serif text-white/90 leading-relaxed mb-10 italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>

              <div>
                <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] block mb-1">
                  {testimonials[current].author}
                </span>
                <span className="text-muted-foreground text-xs uppercase tracking-widest">
                  {testimonials[current].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-8 mt-14">
            <button
              onClick={prev}
              className="w-10 h-10 border border-white/10 hover:border-primary/50 hover:text-primary text-white/40 flex items-center justify-center transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-px transition-all duration-400 ${
                    i === current ? "w-8 bg-primary" : "w-3 bg-white/20"
                  }`}
                  aria-label={`Go to ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-white/10 hover:border-primary/50 hover:text-primary text-white/40 flex items-center justify-center transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
