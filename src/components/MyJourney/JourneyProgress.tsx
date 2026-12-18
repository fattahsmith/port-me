"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { JourneyMilestoneItem } from "./journeyData";

interface JourneyProgressProps {
  milestones: JourneyMilestoneItem[];
  activeMilestoneIndex: number;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onSelectMilestone: (index: number) => void;
}

const activeBgMap = {
  sky: "bg-[#9fd8ff] text-[#111111]",
  lime: "bg-lime text-foreground",
  purple: "bg-purple text-white",
  pink: "bg-pink text-foreground",
} as const;

export function JourneyProgress({
  milestones,
  activeMilestoneIndex,
  progressBarRef,
  onSelectMilestone,
}: JourneyProgressProps) {
  return (
    <nav
      aria-label="Journey milestone progress"
      className="mt-3 sm:mt-4"
    >
      {/* Thin horizontal progress line */}
      <div className="relative h-2 w-full border-[2px] border-border bg-card">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-purple will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Milestone markers */}
      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {milestones.map((m, idx) => {
          const isActive = activeMilestoneIndex === idx;
          const isVisited = activeMilestoneIndex > idx;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectMilestone(idx)}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "theme-transition flex min-h-11 items-center justify-between gap-2 border-[2px] border-border px-2.5 py-1.5 text-left font-mono text-[10px] font-bold uppercase tracking-wide focus-brutal sm:px-3",
                isActive
                  ? cn(activeBgMap[m.accent], "brutal-shadow-sm -translate-y-0.5")
                  : isVisited
                    ? "bg-card text-foreground"
                    : "bg-background text-foreground/70 hover:bg-card hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-1.5 truncate">
                <span
                  className={cn(
                    "inline-block h-2 w-2 shrink-0 border border-border",
                    isActive || isVisited ? "bg-lime" : "bg-transparent"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{m.shortLabel}</span>
              </span>
              <span className="hidden sm:inline opacity-75">{m.number}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

