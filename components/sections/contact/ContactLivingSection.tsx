"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ContactPixelCompanion } from "./ContactPixelCompanion";
import "./contact-living.css";

interface ContactLivingSectionProps {
  emailDisplay: string;
  mailHref: string | null;
  whatsappHref: string | null;
  linkedinHref: string | null;
  githubHref: string;
}

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function ContactLivingSection({
  emailDisplay,
  mailHref,
  whatsappHref,
  linkedinHref,
  githubHref,
}: ContactLivingSectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const [isCardHovered, setIsCardHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  // Smooth spring parallax values for floating geometric shapes (zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pinkX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const pinkY = useSpring(rawY, { stiffness: 120, damping: 20 });

  const rawLimeX = useMotionValue(0);
  const rawLimeY = useMotionValue(0);
  const limeX = useSpring(rawLimeX, { stiffness: 90, damping: 22 });
  const limeY = useSpring(rawLimeY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      // Update mouse-follow glow CSS variables directly
      card.style.setProperty("--glow-x", `${relX}px`);
      card.style.setProperty("--glow-y", `${relY}px`);

      if (!shouldReduceMotion) {
        const normX = relX / rect.width - 0.5;
        const normY = relY / rect.height - 0.5;
        rawX.set(normX * 18);
        rawY.set(normY * 14);
        rawLimeX.set(-normX * 14);
        rawLimeY.set(-normY * 12);
      }
    },
    [shouldReduceMotion, rawX, rawY, rawLimeX, rawLimeY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsCardHovered(false);
    rawX.set(0);
    rawY.set(0);
    rawLimeX.set(0);
    rawLimeY.set(0);
  }, [rawX, rawY, rawLimeX, rawLimeY]);

  const handleCopyEmail = useCallback(async () => {
    const cleanEmail = emailDisplay.replace(/^\[|\]$/g, "").trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cleanEmail);
      } else {
        const input = document.createElement("textarea");
        input.value = cleanEmail;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: leave state unchanged if clipboard blocked
    }
  }, [emailDisplay]);

  return (
    <section
      id="contact"
      className="scroll-mt-[5.5rem] border-b-[2.5px] border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div
          ref={cardRef}
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group/contact relative overflow-hidden brutal-border brutal-shadow-lg grid-paper-dark p-8 pb-16 text-white md:p-14 md:pb-20"
        >
          {/* Subtle animated grid light sweep */}
          <div
            className="contact-grid-glow-sweep pointer-events-none absolute -inset-1/3 z-0"
            aria-hidden="true"
          />

          {/* Gentle mouse-follow glow over grid */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/contact:opacity-100"
            style={{
              background:
                "radial-gradient(280px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(199, 255, 77, 0.16), transparent 72%)",
            }}
            aria-hidden="true"
          />

          {/* Top-right floating pink shape with parallax */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: pinkX, y: pinkY }}
            className="pointer-events-none absolute -right-8 top-8 z-0 hidden md:block"
            aria-hidden="true"
          >
            <div className="contact-shape-pink h-32 w-32 rotate-12 border-[2.5px] border-white/30 bg-pink/80" />
          </motion.div>

          {/* Bottom-left floating lime shape (opposite motion + subtle scale) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { x: limeX, y: limeY }}
            className="pointer-events-none absolute bottom-10 left-6 z-0 hidden md:block"
            aria-hidden="true"
          >
            <div className="contact-shape-lime h-24 w-24 border-[2.5px] border-white/30 bg-lime" />
          </motion.div>

          {/* 1. Section Label - Fade Up */}
          <motion.div
            className="relative z-10 mb-10 md:mb-14"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
              06 / LET&apos;S CONNECT
            </p>
          </motion.div>

          {/* 2. Main Heading + Description - Staggered Reveal */}
          <div className="relative z-10 max-w-3xl">
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.48,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[clamp(1.75rem,5vw,3.25rem)] font-bold uppercase leading-tight tracking-tight"
            >
              LET&apos;S BUILD SOMETHING AMAZING TOGETHER.
            </motion.h2>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 text-base leading-relaxed text-white/90 md:text-lg"
            >
              Have a project, an opportunity, or just want to talk about design and
              development? Let&apos;s connect.
            </motion.p>
          </div>

          {/* 3. Interactive Email & Contact Buttons - Sequential Stagger */}
          <div className="relative z-10 mt-10 flex flex-wrap items-center gap-3">
            {/* Email element: marching ants border + click to copy + optional mailto */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.4,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-flex flex-wrap items-center gap-2"
            >
              {mailHref ? (
                <Button
                  href={mailHref}
                  variant="lime"
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--shadow)]"
                >
                  EMAIL ME ↗
                </Button>
              ) : null}

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${emailDisplay.replace(/^\[|\]$/g, "")}`}
                className={cn(
                  "relative inline-flex min-h-11 items-center gap-2 px-4 font-mono text-[10px] font-bold uppercase tracking-wide text-white transition-transform duration-200 focus-brutal cursor-pointer",
                  !shouldReduceMotion && "hover:scale-[1.03]",
                  copied && "bg-lime text-foreground"
                )}
              >
                {/* Animated marching ants SVG border */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <rect
                    x="1.25"
                    y="1.25"
                    width="calc(100% - 2.5px)"
                    height="calc(100% - 2.5px)"
                    fill="none"
                    stroke={copied ? "#c7ff4d" : "rgba(255,255,255,0.65)"}
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                    className="contact-marching-rect"
                  />
                </svg>

                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span aria-live="polite">COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                    <span>Email: {emailDisplay}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* WhatsApp Button */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.4,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {whatsappHref ? (
                <Button
                  href={whatsappHref}
                  external
                  variant="card"
                  className="transition-all duration-200 hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--shadow)]"
                >
                  WHATSAPP ↗
                </Button>
              ) : (
                <span className="inline-flex min-h-11 items-center border-[2.5px] border-dashed border-white/50 px-4 font-mono text-[10px] uppercase text-white/70">
                  WhatsApp [ADD URL]
                </span>
              )}
            </motion.div>

            {/* LinkedIn Button */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.4,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {linkedinHref ? (
                <Button
                  href={linkedinHref}
                  external
                  variant="pink"
                  className="transition-all duration-200 hover:scale-[1.03] hover:shadow-[5px_5px_0_0_#ff7fa3]"
                >
                  LINKEDIN ↗
                </Button>
              ) : (
                <span className="inline-flex min-h-11 items-center border-[2.5px] border-dashed border-white/50 px-4 font-mono text-[10px] uppercase text-white/70">
                  LinkedIn [ADD URL]
                </span>
              )}
            </motion.div>

            {/* GitHub Button */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.4,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Button
                href={githubHref}
                external
                variant="dark"
                className="bg-foreground text-lime transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#c7ff4d]"
              >
                GITHUB ↗
              </Button>
            </motion.div>
          </div>

          {/* Decorative Animated ArrowUpRight (SVG stroke reveal + float + hover accent) */}
          <div
            className={cn(
              "pointer-events-none absolute bottom-10 right-4 z-0 opacity-20 transition-all duration-300 md:bottom-12 md:right-8",
              !shouldReduceMotion &&
                "group-hover/contact:translate-x-1.5 group-hover/contact:-translate-y-1.5 group-hover/contact:rotate-6 group-hover/contact:opacity-35"
            )}
            aria-hidden="true"
          >
            <div className="contact-arrow-drift">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-24 w-24 md:h-40 md:w-40"
              >
                <motion.path
                  d="M7 17L17 7"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M7 7h10v10"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </svg>
            </div>
          </div>

          {/* Scoped Pixel Companion walking along bottom border */}
          <ContactPixelCompanion isSectionHovered={isCardHovered} />
        </div>
      </div>
    </section>
  );
}

