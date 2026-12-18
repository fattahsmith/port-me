"use client";

import React from "react";
import { JourneyEnvironment } from "./JourneyEnvironment";
import { JourneyCharacter } from "./JourneyCharacter";
import { JourneyMilestone } from "./JourneyMilestone";
import { JourneyProgress } from "./JourneyProgress";
import {
  JOURNEY_WORLD_CONFIG,
  journeyMilestones,
  type CharacterAnimState,
} from "./journeyData";

interface JourneySceneProps {
  isTabHidden: boolean;
  cloudsRef: React.RefObject<HTMLDivElement | null>;
  hillsRef: React.RefObject<HTMLDivElement | null>;
  worldTrackRef: React.RefObject<HTMLDivElement | null>;
  charTrackRef: React.RefObject<HTMLDivElement | null>;
  charRef: React.RefObject<HTMLDivElement | null>;
  fgRef: React.RefObject<HTMLDivElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  activeMilestoneIndex: number;
  showOutro: boolean;
  animState: CharacterAnimState;
  direction: 1 | -1;
  onSelectMilestone: (index: number) => void;
}

export function JourneyScene({
  isTabHidden,
  cloudsRef,
  hillsRef,
  worldTrackRef,
  charTrackRef,
  charRef,
  fgRef,
  progressBarRef,
  activeMilestoneIndex,
  showOutro,
  animState,
  direction,
  onSelectMilestone,
}: JourneySceneProps) {
  const activeMilestone =
    activeMilestoneIndex >= 0
      ? journeyMilestones[activeMilestoneIndex] ?? null
      : null;

  const speechBubble = activeMilestone ? activeMilestone.speechBubble : null;

  return (
    <div className={isTabHidden ? "journey-paused" : undefined}>
      {/* Framed Minimal Pixel Landscape Stage */}
      <div className="journey-stage relative h-[230px] sm:h-[290px] md:h-[clamp(360px,52svh,470px)] w-full overflow-hidden brutal-border brutal-shadow-lg">
        <JourneyEnvironment
          cloudsRef={cloudsRef}
          hillsRef={hillsRef}
          worldTrackRef={worldTrackRef}
          charTrackRef={charTrackRef}
          fgRef={fgRef}
          activeMilestoneIndex={activeMilestoneIndex}
        >
          <JourneyCharacter
            charRef={charRef}
            initialWorldX={
              (JOURNEY_WORLD_CONFIG.startWorldX /
                JOURNEY_WORLD_CONFIG.worldWidthPercent) *
              100
            }
            animState={animState}
            direction={direction}
            speechBubble={speechBubble}
          />
        </JourneyEnvironment>

        {/* Desktop & Tablet Milestone Card Overlay (Upper-Left Sky Zone — never overlaps character or buildings) */}
        <div className="pointer-events-none absolute left-4 top-4 z-30 hidden md:block">
          <JourneyMilestone
            milestone={activeMilestone}
            showOutro={showOutro}
            onJumpToFirst={() => onSelectMilestone(0)}
            variant="desktop-overlay"
          />
        </div>

        {/* Subtle Top-Right Status Tag */}
        <div className="pointer-events-none absolute right-3 top-3 z-30 hidden sm:flex items-center gap-1.5 border-[2px] border-border bg-card/90 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0_0_var(--shadow)]">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              animState === "walking" ? "bg-lime" : "bg-purple"
            }`}
          />
          <span>
            {showOutro
              ? "The journey continues..."
              : activeMilestone
                ? `Chapter ${activeMilestone.number}`
                : "Scroll to explore"}
          </span>
        </div>
      </div>

      {/* Mobile Milestone Card (Cleanly below stage for maximum readability) */}
      <div className="mt-3 md:hidden">
        <JourneyMilestone
          milestone={activeMilestone}
          showOutro={showOutro}
          onJumpToFirst={() => onSelectMilestone(0)}
          variant="mobile-panel"
        />
      </div>

      {/* Minimal Progress Indicator */}
      <JourneyProgress
        milestones={journeyMilestones}
        activeMilestoneIndex={activeMilestoneIndex}
        progressBarRef={progressBarRef}
        onSelectMilestone={onSelectMilestone}
      />
    </div>
  );
}

