"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { PixelCatSprite } from "@/components/pixel-animals/PixelCatSprite";
import { PixelSpeechBubble } from "@/components/pixel-animals/PixelSpeechBubble";
import "@/components/pixel-animals/pixel-animal.css";

interface ContactPixelCompanionProps {
  isSectionHovered: boolean;
}

type CompanionState = "walking" | "idle" | "looking" | "waving";

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const INTERACTION_MESSAGES = [
  "Let's build something!",
  "Say hello anytime!",
  "Open for new projects!",
] as const;

export function ContactPixelCompanion({
  isSectionHovered,
}: ContactPixelCompanionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const spriteFlipRef = useRef<HTMLDivElement>(null);

  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const [catState, setCatState] = useState<CompanionState>("walking");
  const [isMobile, setIsMobile] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);

  const stateRef = useRef<CompanionState>("walking");
  const posXRef = useRef(32);
  const dirRef = useRef<1 | -1>(1);
  const lookAngleRef = useRef(0);
  const hoveredRef = useRef(isSectionHovered);
  const lastHoverBubbleAtRef = useRef(0);
  const msgIdxRef = useRef(0);

  const dismissBubble = useCallback(() => setBubble(null), []);

  // Track mobile breakpoint for crisp sprite scale
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Sync hover interaction cleanly: wave + speech bubble -> resume walking
  useEffect(() => {
    hoveredRef.current = isSectionHovered;
    if (shouldReduceMotion) return;

    if (isSectionHovered) {
      stateRef.current = "waving";
      lookAngleRef.current = 0;

      const now = Date.now();
      const canShowBubble = now - lastHoverBubbleAtRef.current > 4500;
      const t = setTimeout(() => {
        setCatState("waving");
        if (canShowBubble) {
          lastHoverBubbleAtRef.current = now;
          const msg = INTERACTION_MESSAGES[msgIdxRef.current % INTERACTION_MESSAGES.length];
          msgIdxRef.current += 1;
          setBubble(msg);
        }
      }, 0);
      return () => clearTimeout(t);
    }

    const resumeTimer = setTimeout(() => {
      if (!hoveredRef.current) {
        stateRef.current = "walking";
        setCatState("walking");
      }
    }, 600);
    return () => clearTimeout(resumeTimer);
  }, [isSectionHovered, shouldReduceMotion]);

  // Periodic idle & upward-looking pauses when not hovered
  useEffect(() => {
    if (shouldReduceMotion) return;

    let cycleTimer: ReturnType<typeof setTimeout>;
    let resumeTimer: ReturnType<typeof setTimeout>;

    const schedulePause = () => {
      const waitMs = 4500 + Math.random() * 4000;
      cycleTimer = setTimeout(() => {
        if (!hoveredRef.current && stateRef.current === "walking") {
          const nextState: CompanionState = Math.random() < 0.55 ? "looking" : "idle";
          stateRef.current = nextState;
          lookAngleRef.current = nextState === "looking" ? -9 : 0;
          setCatState(nextState);

          if (nextState === "looking" && Math.random() < 0.45) {
            setBubble("Let's build something!");
          }

          resumeTimer = setTimeout(() => {
            if (!hoveredRef.current) {
              stateRef.current = "walking";
              lookAngleRef.current = 0;
              setCatState("walking");
            }
            schedulePause();
          }, 2200);
        } else {
          schedulePause();
        }
      }, waitMs);
    };

    schedulePause();
    return () => {
      clearTimeout(cycleTimer);
      clearTimeout(resumeTimer);
    };
  }, [shouldReduceMotion]);

  // Smooth horizontal walk loop along bottom edge (zero React re-renders per frame)
  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);

      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      const cat = catRef.current;
      if (!track || !cat) return;

      const maxW = Math.max(40, track.clientWidth - (isMobile ? 42 : 58));

      if (stateRef.current === "walking") {
        const speed = isMobile ? 34 : 48;
        posXRef.current += dirRef.current * speed * dt;

        if (posXRef.current >= maxW) {
          posXRef.current = maxW;
          dirRef.current = -1;
        } else if (posXRef.current <= 8) {
          posXRef.current = 8;
          dirRef.current = 1;
        }
      }

      const tilt = stateRef.current === "looking" ? dirRef.current * -8 : 0;
      cat.style.transform = `translate3d(${posXRef.current}px, 0, 0) rotate(${tilt}deg)`;
      if (spriteFlipRef.current) {
        spriteFlipRef.current.style.transform = `scaleX(${dirRef.current})`;
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, isMobile]);

  if (shouldReduceMotion) {
    return (
      <div
        className="pointer-events-none absolute inset-x-4 bottom-2 z-20 flex justify-end"
        aria-hidden="true"
      >
        <div className="cat-idle">
          <div className="cat-body-wrap">
            <PixelCatSprite mobile={isMobile} state="idle" />
          </div>
        </div>
      </div>
    );
  }

  const spriteState = catState === "looking" ? "idle" : catState;
  const cssClass = `cat-${spriteState}`;

  return (
    <div
      ref={trackRef}
      className="pointer-events-none absolute inset-x-4 bottom-1.5 z-20 h-12 select-none"
      aria-hidden="true"
    >
      <div
        ref={catRef}
        className={`absolute bottom-0 left-0 will-change-transform ${cssClass}`}
        style={{
          imageRendering: "pixelated",
          transformOrigin: "center bottom",
        }}
      >
        {bubble ? (
          <PixelSpeechBubble
            message={bubble}
            onDismiss={dismissBubble}
            duration={2600}
          />
        ) : null}

        <div
          ref={spriteFlipRef}
          className="cat-body-wrap"
          style={{ transformOrigin: "center bottom" }}
        >
          <PixelCatSprite mobile={isMobile} state={spriteState} />
        </div>
      </div>
    </div>
  );
}
