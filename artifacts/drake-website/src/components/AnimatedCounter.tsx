import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
  value: string;
  label: string;
  description?: string;
}

export function AnimatedCounter({ value, label, description }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const isNumeric = /^\d+/.test(value);
    if (!isNumeric) {
      setDisplayed(value);
      return;
    }
    const numPart = parseInt(value.match(/\d+/)?.[0] || "0");
    const suffix = value.replace(/^\d+/, "");
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = numPart / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numPart) {
        setDisplayed(value);
        clearInterval(timer);
      } else {
        setDisplayed(Math.floor(start) + suffix);
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center group">
      <span className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary block mb-3 tabular-nums leading-none">
        {displayed}
      </span>
      <span className="text-white text-sm uppercase tracking-[0.2em] font-bold block mb-2">{label}</span>
      {description && (
        <p className="text-muted-foreground text-xs leading-relaxed max-w-[160px] mx-auto">{description}</p>
      )}
    </div>
  );
}
