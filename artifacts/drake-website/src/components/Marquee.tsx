import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, wrap } from "framer-motion";

const items = [
  "FIRST ROLLER COASTER IN ETHIOPIA",
  "FIVE-STAR LUXURY HOTEL",
  "MEKELLE · TIGRAY · ETHIOPIA",
  "WORLD-CLASS ENTERTAINMENT",
  "AUTHENTIC ETHIOPIAN PRIDE",
  "FIRST INTEGRATED RESORT IN ETHIOPIA",
];

function MarqueeRow({ speed = 30, reverse = false }: { speed?: number; reverse?: boolean }) {
  const baseX = useMotionValue(0);
  const xRef = useRef(0);

  useAnimationFrame((t, delta) => {
    const moveBy = (speed * delta) / 1000;
    xRef.current -= reverse ? -moveBy : moveBy;
    baseX.set(xRef.current);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div className="flex whitespace-nowrap overflow-hidden">
      <motion.div style={{ x }} className="flex shrink-0 gap-0">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-6 px-8">
            <span className="text-[11px] uppercase tracking-[0.3em] font-bold">{item}</span>
            <span className="text-primary text-lg font-light">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="py-4 bg-primary text-primary-foreground overflow-hidden">
      <MarqueeRow speed={35} />
    </div>
  );
}
