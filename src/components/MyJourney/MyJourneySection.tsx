"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { JourneyScene } from "./JourneyScene";
import {
  JOURNEY_WORLD_CONFIG,
  journeyMilestones,
  type CharacterAnimState,
} from "./journeyData";
import "./my-journey.css";

gsap.registerPlugin(ScrollTrigger);

interface FrameSample {
  cameraX: number;
  charWorldX: number;
  milestoneIndex: number;
  inWalkZone: boolean;
  showOutro: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

/**
 * Maps normalized scroll progress (0..1) into continuous camera & character positions.
 * Includes plateau dwell zones at each milestone so the character stops naturally
 * beside every building while keeping forward & reverse scrolling reversible.
 */
function sampleJourneyAtProgress(p: number): FrameSample {
  const { startWorldX, startCameraX } = JOURNEY_WORLD_CONFIG;
  const m0 = journeyMilestones[0];
  const m1 = journeyMilestones[1];
  const m2 = journeyMilestones[2];

  const cam0 = 24;
  const cam1 = 88;
  const cam2 = JOURNEY_WORLD_CONFIG.endCameraX;

  // 0.00 -> 0.05: Starting idle area
  if (p < 0.05) {
    return {
      cameraX: startCameraX,
      charWorldX: startWorldX,
      milestoneIndex: -1,
      inWalkZone: false,
      showOutro: false,
    };
  }

  // 0.05 -> 0.22: Walk from start to Milestone 01
  if (p < m0.scrollRange[0]) {
    const t = (p - 0.05) / (m0.scrollRange[0] - 0.05);
    return {
      cameraX: lerp(startCameraX, cam0, t),
      charWorldX: lerp(startWorldX, m0.worldX, t),
      milestoneIndex: -1,
      inWalkZone: true,
      showOutro: false,
    };
  }

  // 0.22 -> 0.36: Milestone 01 Dwell Plateau
  if (p <= m0.scrollRange[1]) {
    return {
      cameraX: cam0,
      charWorldX: m0.worldX,
      milestoneIndex: 0,
      inWalkZone: false,
      showOutro: false,
    };
  }

  // 0.36 -> 0.55: Walk from Milestone 01 to Milestone 02
  if (p < m1.scrollRange[0]) {
    const t = (p - m0.scrollRange[1]) / (m1.scrollRange[0] - m0.scrollRange[1]);
    return {
      cameraX: lerp(cam0, cam1, t),
      charWorldX: lerp(m0.worldX, m1.worldX, t),
      milestoneIndex: -1,
      inWalkZone: true,
      showOutro: false,
    };
  }

  // 0.55 -> 0.69: Milestone 02 Dwell Plateau
  if (p <= m1.scrollRange[1]) {
    return {
      cameraX: cam1,
      charWorldX: m1.worldX,
      milestoneIndex: 1,
      inWalkZone: false,
      showOutro: false,
    };
  }

  // 0.69 -> 0.85: Walk from Milestone 02 to Milestone 03
  if (p < m2.scrollRange[0]) {
    const t = (p - m1.scrollRange[1]) / (m2.scrollRange[0] - m1.scrollRange[1]);
    return {
      cameraX: lerp(cam1, cam2, t),
      charWorldX: lerp(m1.worldX, m2.worldX, t),
      milestoneIndex: -1,
      inWalkZone: true,
      showOutro: false,
    };
  }

  // 0.85 -> 1.00: Milestone 03 Dwell Plateau + Outro
  return {
    cameraX: cam2,
    charWorldX: m2.worldX,
    milestoneIndex: 2,
    inWalkZone: false,
    showOutro: p >= 0.9,
  };
}

export function MyJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const hillsRef = useRef<HTMLDivElement>(null);
  const worldTrackRef = useRef<HTMLDivElement>(null);
  const charTrackRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastMilestoneRef = useRef<number>(-1);
  const lastOutroRef = useRef<boolean>(false);
  const scrollStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arrivalTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animStateRef = useRef<CharacterAnimState>("idle");
  const directionRef = useRef<1 | -1>(1);

  const reduceMotion = useReducedMotion();

  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState<number>(-1);
  const [showOutro, setShowOutro] = useState<boolean>(false);
  const [animState, setAnimState] = useState<CharacterAnimState>("idle");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);

  const setCharAnimState = useCallback((next: CharacterAnimState) => {
    if (animStateRef.current !== next) {
      animStateRef.current = next;
      setAnimState(next);
    }
  }, []);

  const setCharDirection = useCallback((nextDir: 1 | -1) => {
    if (directionRef.current !== nextDir) {
      directionRef.current = nextDir;
      setDirection(nextDir);
    }
  }, []);

  const applySampleToTransforms = useCallback(
    (sample: FrameSample, progress: number, quick = false) => {
      const W = JOURNEY_WORLD_CONFIG.worldWidthPercent;
      const worldXPercent = -(sample.cameraX / W) * 100;
      const charXPercent =
        ((sample.charWorldX - JOURNEY_WORLD_CONFIG.startWorldX) / W) * 100;
      const hillsXPercent = -(sample.cameraX * 0.25);
      const cloudsXPercent = -(sample.cameraX * 0.14);
      const fgXPercent = -(sample.cameraX * 0.36);

      const dur = quick ? 0 : 0.22;

      if (worldTrackRef.current) {
        gsap.to(worldTrackRef.current, {
          xPercent: worldXPercent,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (charTrackRef.current) {
        gsap.to(charTrackRef.current, {
          xPercent: charXPercent,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (hillsRef.current) {
        gsap.to(hillsRef.current, {
          xPercent: hillsXPercent,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (cloudsRef.current) {
        gsap.to(cloudsRef.current, {
          xPercent: cloudsXPercent,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (fgRef.current) {
        gsap.to(fgRef.current, {
          xPercent: fgXPercent,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: progress,
          duration: dur,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    },
    []
  );

  // Pause nonessential CSS animations when tab is inactive
  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // GSAP ScrollTrigger setup + clean unmount
  useEffect(() => {
    if (reduceMotion) {
      // In reduced-motion mode, position world cleanly at active milestone without scroll-jacking
      const idx = lastMilestoneRef.current >= 0 ? lastMilestoneRef.current : 0;
      const target = journeyMilestones[idx];
      const initialSample = sampleJourneyAtProgress(target.scrollTarget);
      applySampleToTransforms(initialSample, target.scrollTarget, true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top+=54",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const sample = sampleJourneyAtProgress(p);

          applySampleToTransforms(sample, p, false);

          // Update React state only when milestone or outro transitions
          if (sample.milestoneIndex !== lastMilestoneRef.current) {
            const prevIdx = lastMilestoneRef.current;
            lastMilestoneRef.current = sample.milestoneIndex;
            setActiveMilestoneIndex(sample.milestoneIndex);

            if (arrivalTimerRef.current) {
              clearTimeout(arrivalTimerRef.current);
              arrivalTimerRef.current = null;
            }

            if (sample.milestoneIndex >= 0 && sample.milestoneIndex !== prevIdx) {
              // Character faces right toward the milestone building on arrival
              setCharDirection(1);
              const arrivedMilestone = journeyMilestones[sample.milestoneIndex];
              setCharAnimState("looking");

              arrivalTimerRef.current = setTimeout(() => {
                setCharAnimState(arrivedMilestone.arrivalAnim);
                arrivalTimerRef.current = setTimeout(() => {
                  setCharAnimState("idle");
                }, 1500);
              }, 550);
            }
          }

          if (sample.showOutro !== lastOutroRef.current) {
            lastOutroRef.current = sample.showOutro;
            setShowOutro(sample.showOutro);
          }

          // Synchronize walking sprite ONLY while moving along walk path
          if (scrollStopTimerRef.current) {
            clearTimeout(scrollStopTimerRef.current);
          }

          if (sample.inWalkZone) {
            if (arrivalTimerRef.current) {
              clearTimeout(arrivalTimerRef.current);
              arrivalTimerRef.current = null;
            }
            const dir: 1 | -1 = self.direction === -1 ? -1 : 1;
            setCharDirection(dir);
            setCharAnimState("walking");

            scrollStopTimerRef.current = setTimeout(() => {
              setCharAnimState("idle");
            }, 160);
          } else if (sample.milestoneIndex === -1) {
            setCharAnimState("idle");
          }
        },
      });
    }, sectionRef);

    return () => {
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      if (arrivalTimerRef.current) clearTimeout(arrivalTimerRef.current);
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [reduceMotion, applySampleToTransforms, setCharAnimState, setCharDirection]);

  const handleSelectMilestone = useCallback(
    (index: number) => {
      const target = journeyMilestones[index];
      if (!target) return;

      if (reduceMotion) {
        const sample = sampleJourneyAtProgress(target.scrollTarget);
        applySampleToTransforms(sample, target.scrollTarget, true);
        lastMilestoneRef.current = index;
        setActiveMilestoneIndex(index);
        setShowOutro(index === journeyMilestones.length - 1);
        setCharAnimState("idle");
        return;
      }

      const st = scrollTriggerRef.current;
      if (st) {
        const targetY = st.start + (st.end - st.start) * target.scrollTarget;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    },
    [reduceMotion, applySampleToTransforms, setCharAnimState]
  );

  const displayMilestoneIndex =
    reduceMotion && activeMilestoneIndex === -1 ? 0 : activeMilestoneIndex;
  const displayAnimState: CharacterAnimState = reduceMotion
    ? "idle"
    : animState;
  const displayShowOutro =
    reduceMotion
      ? displayMilestoneIndex === journeyMilestones.length - 1
      : showOutro;

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-label="Smith's Journey: Minimal Pixel Adventure"
      className={
        reduceMotion
          ? "relative scroll-mt-[5.5rem] border-b-[2.5px] border-border bg-background py-12 md:py-16"
          : "relative scroll-mt-[5.5rem] border-b-[2.5px] border-border bg-background h-[165svh] md:h-[195vh]"
      }
    >
      {/* Sticky Single-Viewport Scene Container */}
      <div
        className={
          reduceMotion
            ? "mx-auto w-full max-w-7xl px-4 md:px-6"
            : "sticky top-[3.35rem] flex min-h-[calc(100svh-3.35rem)] flex-col justify-center py-4 md:py-6"
        }
      >
        <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
          {/* Compact Section Header */}
          <div className="mb-3 sm:mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-purple">
                02 / SMITH&apos;S JOURNEY
              </p>
              <h2 className="mt-1 text-2xl font-bold uppercase tracking-tight sm:text-3xl md:text-4xl">
                My Journey
              </h2>
            </div>
            <p className="font-mono text-[11px] sm:text-xs text-foreground/75">
              Smith&apos;s Journey: A Pixel Story
            </p>
          </div>

          {/* Pixel Landscape + Character + Milestone Card + Progress */}
          <JourneyScene
            isTabHidden={isTabHidden}
            cloudsRef={cloudsRef}
            hillsRef={hillsRef}
            worldTrackRef={worldTrackRef}
            charTrackRef={charTrackRef}
            charRef={charRef}
            fgRef={fgRef}
            progressBarRef={progressBarRef}
            activeMilestoneIndex={displayMilestoneIndex}
            showOutro={displayShowOutro}
            animState={displayAnimState}
            direction={direction}
            onSelectMilestone={handleSelectMilestone}
          />
        </div>
      </div>

      {/* Screen-reader semantic timeline fallback so content is never locked behind scroll */}
      <ol className="sr-only">
        {journeyMilestones.map((m) => (
          <li key={m.id}>
            <h3>
              {m.number}. {m.title} at {m.organization} ({m.date})
            </h3>
            <p>{m.description}</p>
            <p>Key areas: {m.keyAreas.join(", ")}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
