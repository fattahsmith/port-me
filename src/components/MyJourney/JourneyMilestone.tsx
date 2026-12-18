"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { JourneyMilestoneItem, MilestoneAccent } from "./journeyData";

interface JourneyMilestoneProps {
  milestone: JourneyMilestoneItem | null;
  showOutro: boolean;
  onJumpToFirst?: () => void;
  variant: "desktop-overlay" | "mobile-panel";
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
    badge: "bg-lime text-foreground",
    tag: "bg-lime/25 text-foreground border-border/35",
    dot: "bg-lime",
  },
  purple: {
    badge: "bg-purple text-white",
    tag: "bg-purple/15 text-foreground border-border/35",
    dot: "bg-purple",
  },
  pink: {
    badge: "bg-pink text-foreground",
    tag: "bg-pink/25 text-foreground border-border/35",
    dot: "bg-pink",
  },
};

export function JourneyMilestone({
  milestone,
  showOutro,
  onJumpToFirst,
  variant,
}: JourneyMilestoneProps) {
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
            className="mt-3 inline-flex min-h-11 items-center border-[2px] border-border bg-lime px-3.5 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground brutal-shadow-sm transition-transform hover:-translate-y-0.5 focus-brutal"
          >
            Start at Milestone 01
          </button>
        ) : null}
      </div>
    );
  }

  const accent = accentMap[milestone.accent];

  return (
    <article
      key={milestone.id}
      className={cn(
        "theme-transition brutal-border bg-card text-foreground transition-opacity duration-300",
        isOverlay
          ? "pointer-events-auto w-[360px] lg:w-[410px] p-4 lg:p-5 brutal-shadow"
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

      {/* Role & Organization */}
      <div className="mt-3">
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

      {/* Description */}
      <p className="mt-2.5 text-xs leading-relaxed text-foreground/85">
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
    </article>
  );
}

