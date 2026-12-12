"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface GitHubAnimatedStatProps {
  label: string;
  value: number;
  index: number;
}

export function GitHubAnimatedStat({
  label,
  value,
  index,
}: GitHubAnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const hasAnimatedRef = useRef(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion || !inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const duration = 850;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out for natural deceleration toward final figure
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduceMotion, value]);

  const displayedValue = reduceMotion ? value : count;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="theme-transition brutal-border bg-card p-3 sm:p-4"
      aria-label={`${value} ${label}`}
    >
      <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
        {label}
      </p>
      <p
        className="mt-1 text-xl font-bold tabular-nums sm:text-2xl"
        aria-hidden="true"
      >
        {displayedValue}
      </p>
    </motion.div>
  );
}

