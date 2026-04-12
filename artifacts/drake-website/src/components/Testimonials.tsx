import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "A visionary project that fundamentally changes the landscape of luxury tourism in Ethiopia. Absolutely breathtaking.",
    author: "Elias T.",
    role: "International Investor"
  },
  {
    quote: "I never thought I'd see a world-class roller coaster steps away from a five-star suite in Mekelle. A dream realized.",
    author: "Sarah M.",
    role: "Travel Journalist"
  },
  {
    quote: "The attention to detail, the cultural pride, and the sheer scale of this destination make it a must-visit for anyone traveling to East Africa.",
    author: "David K.",
    role: "Hospitality Expert"
  },
  {
    quote: "Drake Hotel represents a bold new chapter for Tigray. The facilities are impeccable and the warmth of service is unmatched anywhere in the region.",
    author: "Mekdes A.",
    role: "Tourism Board Director"
  },
  {
    quote: "From the rides to the restaurants, every element has been crafted with world-class ambition. Ethiopia should be proud.",
    author: "James R.",
    role: "Adventure Travel Writer"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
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
    <section className="py-24 bg-card border-y border-white/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">What People Are Saying</h2>
        </motion.div>

        <div className="relative">
          <div className="flex justify-center mb-8">
            <Quote size={40} className="text-primary/30" />
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center"
            >
              <p className="text-xl md:text-2xl font-serif text-white/90 leading-relaxed mb-8 italic">
                "{testimonials[current].quote}"
              </p>
              <div>
                <span className="text-primary font-bold text-sm uppercase tracking-widest block">{testimonials[current].author}</span>
                <span className="text-muted-foreground text-sm">{testimonials[current].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-6 mt-10">
            <button onClick={prev} className="text-white/40 hover:text-primary transition-colors p-2" aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-white/20"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="text-white/40 hover:text-primary transition-colors p-2" aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
