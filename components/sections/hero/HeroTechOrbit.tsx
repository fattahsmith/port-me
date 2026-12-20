"use client";

import type React from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { TechOrbitLogo, type OrbitTechId } from "./TechOrbitLogos";
import "./hero-orbit.css";

type OrbitItem = {
  id: OrbitTechId;
  name: string;
  positionClass: string;
  sizeClass: string;
  iconSizeClass: string;
  cardBgClass: string;
  floatVariant: "a" | "b";
  rotationDeg: number;
  floatDuration: string;
  floatDelay: string;
  driftX: string;
  driftY: string;
  parallaxStrength: number;
  entranceDelay: number;
  tooltipAlign: "bottom" | "top";
};

const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: "figma",
    name: "Figma",
    positionClass: "top-3 left-3 md:top-[11%] md:left-4 lg:top-[12%] lg:left-6 xl:left-10",
    sizeClass: "h-11 w-11 md:h-13 md:w-13 lg:h-14 lg:w-14",
    iconSizeClass: "h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7",
    cardBgClass: "bg-card",
    floatVariant: "a",
    rotationDeg: -6,
    floatDuration: "6.4s",
    floatDelay: "-0.6s",
    driftX: "5px",
    driftY: "9px",
    parallaxStrength: 18,
    entranceDelay: 0.25,
    tooltipAlign: "bottom",
  },
  {
    id: "nextjs",
    name: "Next.js",
    positionClass: "top-3 right-3 md:top-[12%] md:right-4 lg:top-[13%] lg:right-6 xl:right-10",
    sizeClass: "h-11 w-11 md:h-13 md:w-13 lg:h-15 lg:w-15",
    iconSizeClass: "h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8",
    cardBgClass: "bg-lime",
    floatVariant: "b",
    rotationDeg: 5,
    floatDuration: "7.2s",
    floatDelay: "-1.9s",
    driftX: "6px",
    driftY: "8px",
    parallaxStrength: 24,
    entranceDelay: 0.34,
    tooltipAlign: "bottom",
  },
  {
    id: "react",
    name: "React",
    positionClass: "hidden md:block md:bottom-[14%] md:left-4 lg:bottom-auto lg:top-[46%] lg:left-3 xl:left-7",
    sizeClass: "h-12 w-12 lg:h-14 lg:w-14",
    iconSizeClass: "h-6 w-6 lg:h-7 lg:w-7",
    cardBgClass: "bg-card",
    floatVariant: "b",
    rotationDeg: 4,
    floatDuration: "7.8s",
    floatDelay: "-2.7s",
    driftX: "5px",
    driftY: "10px",
    parallaxStrength: 14,
    entranceDelay: 0.43,
    tooltipAlign: "bottom",
  },
  {
    id: "typescript",
    name: "TypeScript",
    positionClass: "hidden md:block md:bottom-[14%] md:right-4 lg:bottom-auto lg:top-[44%] lg:right-3 xl:right-7",
    sizeClass: "h-12 w-12 lg:h-13 lg:w-13",
    iconSizeClass: "h-6 w-6 lg:h-7 lg:w-7",
    cardBgClass: "bg-pink/35",
    floatVariant: "a",
    rotationDeg: -5,
    floatDuration: "6.9s",
    floatDelay: "-1.2s",
    driftX: "6px",
    driftY: "7px",
    parallaxStrength: 20,
    entranceDelay: 0.52,
    tooltipAlign: "bottom",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    positionClass: "hidden lg:block lg:bottom-[14%] lg:left-8 xl:left-14",
    sizeClass: "h-13 w-13",
    iconSizeClass: "h-7 w-7",
    cardBgClass: "bg-purple/20",
    floatVariant: "a",
    rotationDeg: -4,
    floatDuration: "8.1s",
    floatDelay: "-3.1s",
    driftX: "4px",
    driftY: "8px",
    parallaxStrength: 26,
    entranceDelay: 0.61,
    tooltipAlign: "top",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    positionClass: "hidden lg:block lg:bottom-[15%] lg:right-8 xl:right-14",
    sizeClass: "h-12 w-12 xl:h-14 xl:w-14",
    iconSizeClass: "h-6 w-6 xl:h-7 xl:w-7",
    cardBgClass: "bg-card",
    floatVariant: "b",
    rotationDeg: 6,
    floatDuration: "7.4s",
    floatDelay: "-2.1s",
    driftX: "5px",
    driftY: "9px",
    parallaxStrength: 16,
    entranceDelay: 0.7,
    tooltipAlign: "top",
  },
];

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

interface OrbitNodeProps {
  item: OrbitItem;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  parallaxEnabled: boolean;
  shouldReduceMotion: boolean;
}

function OrbitNode({
  item,
  mouseX,
  mouseY,
  parallaxEnabled,
  shouldReduceMotion,
}: OrbitNodeProps) {
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);

  const rawParallaxX = useTransform(mouseX, (v) =>
    parallaxEnabled ? v * item.parallaxStrength : 0
  );
  const rawParallaxY = useTransform(mouseY, (v) =>
    parallaxEnabled ? v * item.parallaxStrength * 0.85 : 0
  );
  const parallaxX = useSpring(rawParallaxX, { stiffness: 110, damping: 20 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 110, damping: 20 });

  const showTooltip = hovered || tapped;

  const floatVars = {
    "--orbit-rot": `${item.rotationDeg}deg`,
    "--orbit-dur": item.floatDuration,
    "--orbit-delay": item.floatDelay,
    "--orbit-dx": item.driftX,
    "--orbit-dy": item.driftY,
  } as React.CSSProperties;

  return (
    <motion.div
      className={cn("hero-orbit-item pointer-events-auto absolute", item.positionClass)}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, scale: 0.7, y: 18 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.55,
              delay: item.entranceDelay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      <motion.div
        style={parallaxEnabled ? { x: parallaxX, y: parallaxY } : undefined}
      >
        <div
          className={
            item.floatVariant === "a"
              ? "hero-orbit-float-a"
              : "hero-orbit-float-b"
          }
          style={floatVars}
        >
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => {
                setHovered(false);
                setTapped(false);
              }}
              onFocus={() => setHovered(true)}
              onBlur={() => {
                setHovered(false);
                setTapped(false);
              }}
              onClick={() => setTapped((prev) => !prev)}
              aria-label={`${item.name} technology`}
              className={cn(
                "theme-transition flex items-center justify-center brutal-border brutal-shadow-sm cursor-pointer focus-brutal transition-all duration-200",
                item.sizeClass,
                item.cardBgClass,
                !shouldReduceMotion &&
                  "hover:scale-110 hover:rotate-3 hover:shadow-[5px_5px_0_0_var(--shadow)] focus-visible:scale-110 focus-visible:shadow-[5px_5px_0_0_var(--shadow)]"
              )}
            >
              <TechOrbitLogo id={item.id} className={item.iconSizeClass} />
            </button>

            {/* Technology Name Tooltip */}
            <div
              role="tooltip"
              className={cn(
                "pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap border-[2px] border-border bg-card px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0_0_var(--shadow)] transition-all duration-150",
                item.tooltipAlign === "top"
                  ? "bottom-[calc(100%+8px)]"
                  : "top-[calc(100%+8px)]",
                showTooltip
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-1 scale-95"
              )}
            >
              {item.name}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface HeroTechOrbitProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export function HeroTechOrbit({ mouseX, mouseY }: HeroTechOrbitProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setHasFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const shouldReduceMotion = isClient && Boolean(reduceMotion);
  const parallaxEnabled = isClient && hasFinePointer && !shouldReduceMotion;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      aria-label="Core technology stack orbit"
    >
      {ORBIT_ITEMS.map((item) => (
        <OrbitNode
          key={item.id}
          item={item}
          mouseX={mouseX}
          mouseY={mouseY}
          parallaxEnabled={parallaxEnabled}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </div>
  );
}
