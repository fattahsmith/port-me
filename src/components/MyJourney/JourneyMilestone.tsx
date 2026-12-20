"use client";

import React, { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { JourneyMilestoneItem, MilestoneAccent } from "./journeyData";

interface JourneyMilestoneProps {
  milestone: JourneyMilestoneItem | null;
  showOutro: boolean;
  onJumpToFirst?: () => void;
  variant: "desktop-overlay" | "mobile-panel";
}

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const accentMap: Record<
  MilestoneAccent,
  { badge: string; tag: string; dot: string }
> = {
  sky: {
    badge: "bg-[#9fd8ff] text-[#111111]",
    tag: "bg-[#9fd8ff]/25 text-foreground border-border/35",
    dot: "bg-[#9fd8ff]",
  },
  lime: {
    badge: "bg-lime text-[#111111]",
    tag: "bg-lime/25 text-foreground border-border/35",
    dot: "bg-lime",
  },
  purple: {
    badge: "bg-purple text-white",
    tag: "bg-purple/15 text-foreground border-border/35",
    dot: "bg-purple",
  },
  pink: {
    badge: "bg-pink text-[#111111]",
    tag: "bg-pink/25 text-foreground border-border/35",
    dot: "bg-pink",
  },
};

function InstitutionLogoBadge({
  milestone,
  shouldReduceMotion,
}: {
  milestone: JourneyMilestoneItem;
  shouldReduceMotion: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const showTooltip = hovered || focused;

  return (
    <motion.div
      key={`logo-${milestone.id}`}
      initial={
        shouldReduceMotion ? false : { opacity: 0, scale: 0.78, y: 6 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 360,
              damping: 20,
              mass: 0.8,
            }
      }
      className="relative shrink-0"
    >
      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label={milestone.organization}
        className={cn(
          "group/logo relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center overflow-hidden rounded-md border-[2px] border-border bg-white shadow-[3px_3px_0_0_var(--shadow)] transition-all duration-200 focus-brutal cursor-pointer",
          !shouldReduceMotion &&
            "hover:-translate-y-0.5 hover:-rotate-3 hover:scale-105 hover:shadow-[5px_5px_0_0_var(--shadow)]"
        )}
      >
        {milestone.logoSrc && !imgFailed ? (
          <Image
            src={milestone.logoSrc}
            alt={milestone.logoAlt}
            fill
            sizes="(max-width: 768px) 56px, 64px"
            className="object-contain p-1"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]">
            {milestone.logoInitials}
          </span>
        )}
      </button>

      {/* Organization Name Tooltip on Hover & Keyboard Focus */}
      <div
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-0 top-[calc(100%+6px)] z-40 w-max max-w-[240px] border-[2px] border-border bg-card px-2 py-1 font-mono text-[10px] font-bold text-foreground shadow-[2px_2px_0_0_var(--shadow)] transition-all duration-150",
          showTooltip
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1"
        )}
      >
        {milestone.organization}
      </div>
    </motion.div>
  );
}

export function JourneyMilestone({
  milestone,
  showOutro,
  onJumpToFirst,
  variant,
}: JourneyMilestoneProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);
  const isOverlay = variant === "desktop-overlay";

  if (!milestone) {
    return (
      <div
        className={cn(
          "theme-transition brutal-border bg-card text-foreground",
          isOverlay
            ? "pointer-events-auto max-w-[360px] p-4 brutal-shadow"
            : "p-4 brutal-shadow-sm"
        )}
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 bg-lime brutal-border" />
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-purple">
            SMITH&apos;S JOURNEY: A PIXEL STORY
          </p>
        </div>
        <h3 className="mt-2 text-base font-bold uppercase leading-snug md:text-lg">
          Scroll to Walk Through Each Chapter
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">
          Follow the adventure from my high school software engineering roots to university and community leadership.
        </p>
        {onJumpToFirst ? (
          <button
            type="button"
            onClick={onJumpToFirst}
            className="mt-3 inline-flex min-h-11 items-center border-[2px] border-border bg-lime px-3.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111] brutal-shadow-sm transition-transform hover:-translate-y-0.5 focus-brutal"
          >
            Start at Milestone 01
          </button>
        ) : null}
      </div>
    );
  }

  const accent = accentMap[milestone.accent];

  return (
    <motion.article
      key={milestone.id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        "theme-transition brutal-border bg-card text-foreground",
        isOverlay
          ? "pointer-events-auto w-[380px] lg:w-[440px] p-4 lg:p-5 brutal-shadow"
          : "w-full p-4 brutal-shadow-sm"
      )}
      aria-live="polite"
    >
      {/* Top Row: Milestone Number + Category & Date */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[2px] border-border/15 pb-2.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "border-[2px] border-border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider",
              accent.badge
            )}
          >
            {milestone.number} / {milestone.category}
          </span>
          {milestone.isOngoing ? (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-foreground/75">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full border border-border bg-lime" />
              </span>
              Active
            </span>
          ) : null}
        </div>
        <time className="font-mono text-[10px] font-bold uppercase tracking-wide text-foreground/70">
          {milestone.date}
        </time>
      </div>

      {/* Institutional Logo + Role & Organization Header */}
      <div className="mt-3 flex items-start gap-3.5">
        <InstitutionLogoBadge
          milestone={milestone}
          shouldReduceMotion={shouldReduceMotion}
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold uppercase leading-snug lg:text-lg">
            {milestone.title}
          </h3>
          <p className="mt-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-purple">
            {milestone.organization}
          </p>
          {milestone.major ? (
            <p className="mt-0.5 font-mono text-[10px] uppercase text-foreground/75">
              Major: {milestone.major}
            </p>
          ) : null}
          {milestone.focus ? (
            <p className="mt-0.5 font-mono text-[10px] uppercase text-foreground/75">
              Focus: {milestone.focus}
            </p>
          ) : null}
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 text-xs leading-relaxed text-foreground/85">
        {milestone.description}
      </p>

      {/* Key Areas */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {milestone.keyAreas.map((area) => (
          <span
            key={area}
            className={cn(
              "border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wide",
              accent.tag
            )}
          >
            {area}
          </span>
        ))}
      </div>

      {/* Final chapter outro line */}
      {showOutro ? (
        <p className="mt-3 border-t-[2px] border-border/15 pt-2 font-mono text-[11px] font-bold italic text-foreground/80">
          &ldquo;The journey continues...&rdquo;
        </p>
      ) : null}
    </motion.article>
  );
}
