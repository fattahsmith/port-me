"use client";

import React from "react";
import { JOURNEY_WORLD_CONFIG, journeyMilestones } from "./journeyData";

interface JourneyEnvironmentProps {
  cloudsRef: React.RefObject<HTMLDivElement | null>;
  hillsRef: React.RefObject<HTMLDivElement | null>;
  worldTrackRef: React.RefObject<HTMLDivElement | null>;
  charTrackRef: React.RefObject<HTMLDivElement | null>;
  fgRef: React.RefObject<HTMLDivElement | null>;
  activeMilestoneIndex: number;
  children: React.ReactNode;
}

const W = JOURNEY_WORLD_CONFIG.worldWidthPercent; // 330
const toWorldPct = (stageX: number) => `${(stageX / W) * 100}%`;

function PixelCloud({
  className,
  scale = 1,
}: {
  className?: string;
  scale?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 10"
      style={{ width: 64 * scale, height: 26 * scale }}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="6" y="1" width="8" height="2" fill="var(--j-cloud)" />
      <rect x="3" y="3" width="15" height="2" fill="var(--j-cloud)" />
      <rect x="1" y="5" width="21" height="3" fill="var(--j-cloud)" />
      <rect x="2" y="8" width="19" height="1" fill="var(--j-cloud-shade)" />
    </svg>
  );
}

function PixelTree({
  variant = "round",
  className,
}: {
  variant?: "round" | "pine";
  className?: string;
}) {
  if (variant === "pine") {
    return (
      <svg
        viewBox="0 0 16 24"
        className={className ?? "h-[68px] w-[46px] sm:h-[84px] sm:w-[56px]"}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="7" y="17" width="2" height="7" fill="var(--j-outline)" />
        <rect x="7" y="17" width="2" height="6" fill="var(--j-trunk)" />
        <rect x="7" y="2" width="2" height="2" fill="var(--j-leaf-light)" />
        <rect x="5" y="4" width="6" height="3" fill="var(--j-leaf-light)" />
        <rect x="4" y="7" width="8" height="3" fill="var(--j-leaf-dark)" />
        <rect x="5" y="7" width="5" height="2" fill="var(--j-leaf-light)" />
        <rect x="3" y="10" width="10" height="4" fill="var(--j-leaf-dark)" />
        <rect x="4" y="10" width="6" height="2" fill="var(--j-leaf-light)" />
        <rect x="2" y="14" width="12" height="4" fill="var(--j-leaf-dark)" />
        <rect x="3" y="14" width="7" height="2" fill="var(--j-leaf-light)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 18 22"
      className={className ?? "h-[64px] w-[52px] sm:h-[78px] sm:w-[64px]"}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="8" y="14" width="2" height="8" fill="var(--j-trunk)" />
      <rect x="7" y="21" width="4" height="1" fill="var(--j-outline)" opacity="0.25" />
      <rect x="4" y="3" width="10" height="3" fill="var(--j-leaf-light)" />
      <rect x="2" y="5" width="14" height="7" fill="var(--j-leaf-dark)" />
      <rect x="3" y="5" width="9" height="4" fill="var(--j-leaf-light)" />
      <rect x="4" y="12" width="10" height="3" fill="var(--j-leaf-dark)" />
    </svg>
  );
}

function PixelBush({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 8"
      className={className ?? "h-[22px] w-[38px] sm:h-[26px] sm:w-[44px]"}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="3" y="1" width="8" height="2" fill="var(--j-leaf-light)" />
      <rect x="1" y="3" width="12" height="4" fill="var(--j-leaf-dark)" />
      <rect x="2" y="3" width="7" height="2" fill="var(--j-leaf-light)" />
      <rect x="1" y="7" width="12" height="1" fill="var(--j-outline)" opacity="0.25" />
    </svg>
  );
}

function VocationalSchoolBuilding({ active }: { active: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Pixel Signboard */}
      <div
        className={`mb-1 border-[2px] border-border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-[2px_2px_0_0_var(--shadow)] transition-colors duration-300 ${
          active
            ? "bg-[#9fd8ff] text-[#111111]"
            : "bg-card text-foreground/80"
        }`}
      >
        SMK TELKOM DU
      </div>

      {/* Minimal Pixel Vocational School SVG */}
      <svg
        viewBox="0 0 64 48"
        className="h-[120px] w-[158px] sm:h-[152px] sm:w-[200px]"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <rect x="2" y="47" width="60" height="1" fill="rgba(17,17,17,0.22)" />

        {/* Flagpole on left yard */}
        <rect x="3" y="15" width="1" height="32" fill="var(--j-outline)" />
        <rect x="4" y="16" width="5" height="2" fill="#ea4335" />
        <rect x="4" y="18" width="5" height="2" fill="#f7f6f2" />

        {/* Pitched Vocational School Roof */}
        <rect x="12" y="7" width="42" height="3" fill="#465c7a" />
        <rect x="8" y="10" width="50" height="3" fill="#374963" />
        <rect x="6" y="12" width="54" height="2" fill="var(--j-outline)" />

        {/* Main School Facade */}
        <rect x="8" y="14" width="50" height="32" fill="var(--j-outline)" />
        <rect x="9" y="15" width="48" height="30" fill="var(--j-wall-light)" />
        <rect x="51" y="15" width="6" height="30" fill="var(--j-wall-mid)" />

        {/* Upper Classroom & RPL Banner */}
        <rect x="25" y="16" width="16" height="5" fill="var(--j-outline)" />
        <rect x="26" y="17" width="14" height="3" fill={active ? "#9fd8ff" : "var(--j-wall-dark)"} />
        <rect x="29" y="18" width="8" height="1" fill="#17171a" />

        {/* Left Computer Lab Window (showing pixel monitor & code lines) */}
        <rect x="12" y="23" width="14" height="11" fill="var(--j-outline)" />
        <rect x="13" y="24" width="12" height="9" fill="var(--j-window-glow)" opacity="0.9" />
        <rect x="14" y="30" width="10" height="3" fill="var(--j-wall-dark)" />
        <rect x="16" y="26" width="6" height="4" fill="var(--j-outline)" />
        <rect x="17" y="27" width="4" height="2" fill={active ? "#9fd8ff" : "#5cb8f5"} />

        {/* Right Classroom Window */}
        <rect x="40" y="23" width="11" height="11" fill="var(--j-outline)" />
        <rect x="41" y="24" width="9" height="9" fill="var(--j-window)" />
        <rect x="45" y="24" width="1" height="9" fill="var(--j-outline)" opacity="0.45" />
        <rect x="41" y="28" width="9" height="1" fill="var(--j-outline)" opacity="0.45" />

        {/* School Entrance Porch & Door */}
        <rect x="27" y="24" width="12" height="21" fill="var(--j-wall-mid)" />
        <rect x="28" y="25" width="10" height="20" fill="var(--j-outline)" />
        <rect x="29" y="26" width="8" height="19" fill="var(--j-roof)" />
        <rect x="33" y="26" width="1" height="19" fill="var(--j-outline)" />
        <rect x="30" y="28" width="2" height="6" fill="var(--j-window)" />
        <rect x="34" y="28" width="2" height="6" fill="var(--j-window)" />

        {/* Entrance Steps & Pathway */}
        <rect x="24" y="45" width="18" height="2" fill="var(--j-wall-mid)" />
        <rect x="22" y="46" width="22" height="1" fill="var(--j-path-edge)" />
      </svg>
    </div>
  );
}

function OfficeBuilding({ active }: { active: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Pixel Signboard */}
      <div
        className={`mb-1 border-[2px] border-border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-[2px_2px_0_0_var(--shadow)] transition-colors duration-300 ${
          active
            ? "bg-lime text-foreground"
            : "bg-card text-foreground/80"
        }`}
      >
        LAB AKSELERASI
      </div>

      {/* Minimal Pixel Office SVG */}
      <svg
        viewBox="0 0 56 46"
        className="h-[116px] w-[142px] sm:h-[148px] sm:w-[180px]"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <rect x="3" y="45" width="50" height="1" fill="rgba(17,17,17,0.22)" />

        {/* Rooftop details (AC unit + small antenna) */}
        <rect x="10" y="3" width="7" height="4" fill="var(--j-outline)" />
        <rect x="11" y="4" width="5" height="2" fill="var(--j-wall-mid)" />
        <rect x="43" y="1" width="1" height="6" fill="var(--j-outline)" />
        <rect x="42" y="1" width="3" height="1" fill={active ? "#c7ff4d" : "var(--j-wall-dark)"} />

        {/* Main Building Frame */}
        <rect x="5" y="7" width="46" height="38" fill="var(--j-outline)" />
        <rect x="6" y="8" width="44" height="36" fill="var(--j-wall-light)" />
        {/* Roof parapet */}
        <rect x="5" y="7" width="46" height="3" fill="var(--j-roof)" />
        {/* Side shadow band */}
        <rect x="44" y="10" width="6" height="34" fill="var(--j-wall-mid)" />

        {/* Upper Floor Windows */}
        <rect x="9" y="13" width="12" height="9" fill="var(--j-outline)" />
        <rect x="10" y="14" width="10" height="7" fill="var(--j-window)" />
        <rect x="11" y="15" width="2" height="5" fill="var(--j-window-glow)" opacity="0.7" />

        <rect x="25" y="13" width="16" height="9" fill="var(--j-outline)" />
        <rect x="26" y="14" width="14" height="7" fill="var(--j-window)" />
        {/* Tiny code </> glow inside upper window */}
        <rect x="28" y="16" width="3" height="1" fill={active ? "#c7ff4d" : "var(--j-window-glow)"} />
        <rect x="32" y="18" width="5" height="1" fill="var(--j-window-glow)" />

        {/* Ground Floor Office Desk Window (Laptop visible) */}
        <rect x="24" y="27" width="18" height="11" fill="var(--j-outline)" />
        <rect x="25" y="28" width="16" height="9" fill="var(--j-window-glow)" opacity="0.88" />
        {/* Desk & Laptop silhouette inside */}
        <rect x="26" y="34" width="14" height="3" fill="var(--j-wall-dark)" />
        <rect x="30" y="31" width="6" height="3" fill="var(--j-outline)" />
        <rect x="31" y="32" width="4" height="2" fill="#c7ff4d" />

        {/* Entrance Door */}
        <rect x="10" y="27" width="10" height="17" fill="var(--j-outline)" />
        <rect x="11" y="28" width="8" height="16" fill="var(--j-roof)" />
        <rect x="12" y="29" width="6" height="7" fill="var(--j-window)" />
        <rect x="17" y="37" width="1" height="2" fill="#c7ff4d" />

        {/* Potted pixel plant outside door */}
        <rect x="2" y="39" width="3" height="5" fill="var(--j-trunk)" />
        <rect x="1" y="35" width="5" height="4" fill="var(--j-leaf-light)" />
        <rect x="2" y="36" width="3" height="3" fill="var(--j-leaf-dark)" />
      </svg>
    </div>
  );
}

function UniversityBuilding({ active }: { active: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Pixel Signboard */}
      <div
        className={`mb-1 border-[2px] border-border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-[2px_2px_0_0_var(--shadow)] transition-colors duration-300 ${
          active
            ? "bg-purple text-white"
            : "bg-card text-foreground/80"
        }`}
      >
        UNESA CAMPUS
      </div>

      <svg
        viewBox="0 0 64 50"
        className="h-[126px] w-[160px] sm:h-[160px] sm:w-[204px]"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="2" y="49" width="60" height="1" fill="rgba(17,17,17,0.22)" />

        {/* Central Clock Spire */}
        <rect x="25" y="1" width="14" height="11" fill="var(--j-outline)" />
        <rect x="26" y="2" width="12" height="9" fill="var(--j-wall-mid)" />
        <rect x="24" y="1" width="16" height="2" fill="var(--j-roof)" />
        {/* Clock face */}
        <rect x="29" y="4" width="6" height="5" fill="var(--j-outline)" />
        <rect x="30" y="5" width="4" height="3" fill={active ? "#9478ff" : "var(--j-window-glow)"} />
        <rect x="32" y="5" width="1" height="2" fill="var(--j-outline)" />

        {/* Pediment Roof */}
        <rect x="6" y="11" width="52" height="3" fill="var(--j-roof)" />
        <rect x="14" y="9" width="36" height="2" fill="var(--j-roof)" />
        <rect x="4" y="13" width="56" height="2" fill="var(--j-outline)" />

        {/* Main Campus Hall */}
        <rect x="6" y="15" width="52" height="32" fill="var(--j-outline)" />
        <rect x="7" y="16" width="50" height="30" fill="var(--j-wall-light)" />

        {/* Left & Right Wing Windows */}
        <rect x="10" y="20" width="6" height="8" fill="var(--j-outline)" />
        <rect x="11" y="21" width="4" height="6" fill="var(--j-window)" />
        <rect x="10" y="31" width="6" height="8" fill="var(--j-outline)" />
        <rect x="11" y="32" width="4" height="6" fill="var(--j-window-glow)" opacity="0.85" />

        <rect x="48" y="20" width="6" height="8" fill="var(--j-outline)" />
        <rect x="49" y="21" width="4" height="6" fill="var(--j-window)" />
        <rect x="48" y="31" width="6" height="8" fill="var(--j-outline)" />
        <rect x="49" y="32" width="4" height="6" fill="var(--j-window-glow)" opacity="0.85" />

        {/* Campus Columns */}
        <rect x="19" y="16" width="3" height="30" fill="var(--j-wall-mid)" />
        <rect x="26" y="16" width="3" height="30" fill="var(--j-wall-mid)" />
        <rect x="35" y="16" width="3" height="30" fill="var(--j-wall-mid)" />
        <rect x="42" y="16" width="3" height="30" fill="var(--j-wall-mid)" />

        {/* Main Archway / Entrance */}
        <rect x="29" y="30" width="6" height="16" fill="var(--j-outline)" />
        <rect x="30" y="31" width="4" height="15" fill={active ? "#7650f5" : "var(--j-roof)"} />

        {/* Campus Banner Accent */}
        <rect x="29" y="20" width="6" height="4" fill={active ? "#7650f5" : "var(--j-wall-dark)"} />

        {/* Campus Steps */}
        <rect x="23" y="46" width="18" height="2" fill="var(--j-wall-mid)" />
        <rect x="20" y="48" width="24" height="1" fill="var(--j-path-edge)" />
      </svg>
    </div>
  );
}

function CreativeStudioBuilding({ active }: { active: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Pixel Signboard */}
      <div
        className={`mb-1 flex items-center gap-1.5 border-[2px] border-border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-[2px_2px_0_0_var(--shadow)] transition-colors duration-300 ${
          active
            ? "bg-pink text-foreground"
            : "bg-card text-foreground/80"
        }`}
      >
        <span>GDGOC STUDIO</span>
      </div>

      <svg
        viewBox="0 0 60 46"
        className="h-[118px] w-[150px] sm:h-[150px] sm:w-[192px]"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="2" y="45" width="56" height="1" fill="rgba(17,17,17,0.22)" />

        {/* Angled Modern Loft Roof */}
        <rect x="6" y="7" width="48" height="3" fill="var(--j-roof)" />
        <rect x="14" y="4" width="40" height="3" fill="var(--j-roof)" />
        <rect x="24" y="2" width="30" height="2" fill="var(--j-outline)" />

        {/* Main Studio Structure */}
        <rect x="6" y="10" width="48" height="35" fill="var(--j-outline)" />
        <rect x="7" y="11" width="46" height="33" fill="var(--j-wall-light)" />
        <rect x="46" y="11" width="7" height="33" fill="var(--j-wall-mid)" />

        {/* 4-dot GDGOC inspired pixel badge on upper wall */}
        <rect x="11" y="14" width="2" height="2" fill="#4285f4" />
        <rect x="14" y="14" width="2" height="2" fill="#ea4335" />
        <rect x="17" y="14" width="2" height="2" fill="#fbbc05" />
        <rect x="20" y="14" width="2" height="2" fill="#34a853" />

        {/* Large Panoramic Creative Window */}
        <rect x="24" y="14" width="20" height="20" fill="var(--j-outline)" />
        <rect x="25" y="15" width="18" height="18" fill="var(--j-window-glow)" opacity="0.92" />

        {/* Design Pinboard / Wireframes on back wall inside window */}
        <rect x="27" y="17" width="5" height="4" fill="#ff7fa3" />
        <rect x="33" y="17" width="4" height="4" fill="#c7ff4d" />
        <rect x="38" y="17" width="3" height="5" fill="#7650f5" />

        {/* Design Desk & Monitor inside window */}
        <rect x="26" y="29" width="16" height="3" fill="var(--j-trunk)" />
        <rect x="30" y="23" width="8" height="5" fill="var(--j-outline)" />
        <rect x="31" y="24" width="6" height="3" fill={active ? "#ff7fa3" : "#a9d1e8"} />
        <rect x="33" y="28" width="2" height="1" fill="var(--j-outline)" />

        {/* Studio Door */}
        <rect x="10" y="24" width="10" height="20" fill="var(--j-outline)" />
        <rect x="11" y="25" width="8" height="19" fill="var(--j-roof)" />
        <rect x="12" y="27" width="6" height="8" fill="var(--j-window)" />
        <rect x="17" y="36" width="1" height="2" fill="#ff7fa3" />

        {/* Outdoor bench / collaborative table */}
        <rect x="26" y="39" width="16" height="2" fill="var(--j-trunk)" />
        <rect x="28" y="41" width="2" height="3" fill="var(--j-outline)" />
        <rect x="38" y="41" width="2" height="3" fill="var(--j-outline)" />
        <rect x="32" y="37" width="2" height="2" fill="#ff7fa3" />
      </svg>
    </div>
  );
}

export function JourneyEnvironment({
  cloudsRef,
  hillsRef,
  worldTrackRef,
  charTrackRef,
  fgRef,
  activeMilestoneIndex,
  children,
}: JourneyEnvironmentProps) {
  return (
    <div className="journey-sky relative h-full w-full overflow-hidden select-none">
      {/* Night Sky Stars + Crescent Moon (visible cleanly in dark mode) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ opacity: "var(--j-star-opacity)" }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 200 60"
          className="h-36 w-full object-cover"
          preserveAspectRatio="xMidYMin slice"
          shapeRendering="crispEdges"
        >
          <rect x="18" y="10" width="1" height="1" fill="#f7f6f2" />
          <rect x="44" y="16" width="1" height="1" fill="#c7ff4d" />
          <rect x="75" y="8" width="1" height="1" fill="#f7f6f2" />
          <rect x="106" y="20" width="1" height="1" fill="#f7f6f2" />
          <rect x="134" y="12" width="1" height="1" fill="#ff8eaf" />
          <rect x="162" y="18" width="1" height="1" fill="#f7f6f2" />
          <rect x="186" y="9" width="1" height="1" fill="#f7f6f2" />
          {/* Pixel crescent moon */}
          <rect x="174" y="7" width="4" height="4" fill="#ffe799" />
          <rect x="176" y="7" width="3" height="3" fill="#15192a" />
        </svg>
      </div>

      {/* Parallax Layer 1: Soft Clouds (slowest) */}
      <div
        ref={cloudsRef}
        className="pointer-events-none absolute inset-y-0 left-0 w-[160%] will-change-transform"
        aria-hidden="true"
      >
        <div className="journey-cloud-drift-slow absolute top-5 left-[8%]">
          <PixelCloud scale={1.1} />
        </div>
        <div className="journey-cloud-drift-med absolute top-11 left-[28%]">
          <PixelCloud scale={0.85} />
        </div>
        <div className="journey-cloud-drift-slow absolute top-4 left-[50%] hidden sm:block">
          <PixelCloud scale={1.15} />
        </div>
        <div className="journey-cloud-drift-med absolute top-10 left-[72%]">
          <PixelCloud scale={0.95} />
        </div>
        <div className="journey-cloud-drift-slow absolute top-6 left-[90%] hidden md:block">
          <PixelCloud scale={1.05} />
        </div>
      </div>

      {/* Parallax Layer 2: Distant Hills & Mountains (0.45x speed) */}
      <div
        ref={hillsRef}
        className="pointer-events-none absolute bottom-[40px] sm:bottom-[44px] left-0 w-[220%] will-change-transform"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 360 60"
          className="h-[110px] sm:h-[145px] w-full"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          {/* Far mountain layer */}
          <polygon
            points="0,60 0,34 28,16 58,32 95,12 135,34 176,18 220,30 264,10 310,32 360,20 360,60"
            fill="var(--j-hill-far)"
          />
          {/* Near gentle hills */}
          <polygon
            points="0,60 0,44 38,32 82,42 128,28 175,44 225,30 278,42 326,32 360,40 360,60"
            fill="var(--j-hill-near)"
          />
        </svg>
      </div>

      {/* Parallax Layer 3: Midground World Track (1.0x speed, 260% stage width) */}
      <div
        ref={worldTrackRef}
        className="absolute inset-y-0 left-0 will-change-transform"
        style={{ width: `${W}%` }}
      >
        {/* Continuous Pixel Ground & Grass Track */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44px] sm:h-[48px] border-t-[2.5px] border-border"
          style={{ backgroundColor: "var(--j-soil)" }}
          aria-hidden="true"
        >
          {/* Grass Strip */}
          <div
            className="h-[10px] w-full border-b-[2px] border-border/35"
            style={{ backgroundColor: "var(--j-grass-top)" }}
          />
          {/* Walkable Pathway Strip */}
          <div
            className="h-[12px] w-full border-b-[2px]"
            style={{
              backgroundColor: "var(--j-path)",
              borderColor: "var(--j-path-edge)",
            }}
          />
          {/* Subtle pixel soil texture */}
          <div
            className="h-full w-full opacity-40"
            style={{ backgroundColor: "var(--j-soil)" }}
          />
        </div>

        {/* Start Signpost & School Entrance Gate */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(6) }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center">
            <span className="border-[2px] border-border bg-card px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase text-foreground">
              START
            </span>
            <span
              className="h-5 w-1 border-x border-border"
              style={{ backgroundColor: "var(--j-trunk)" }}
            />
          </div>
        </div>

        {/* Vocational School Entrance Pillars */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(32) }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 18 22"
            className="h-[52px] w-[42px] sm:h-[62px] sm:w-[50px]"
            shapeRendering="crispEdges"
          >
            <rect x="2" y="7" width="4" height="15" fill="var(--j-outline)" />
            <rect x="3" y="8" width="2" height="13" fill="var(--j-wall-mid)" />
            <rect x="12" y="7" width="4" height="15" fill="var(--j-outline)" />
            <rect x="13" y="8" width="2" height="13" fill="var(--j-wall-mid)" />
            <rect x="1" y="4" width="16" height="4" fill="var(--j-outline)" />
            <rect x="2" y="5" width="14" height="2" fill="#9fd8ff" />
          </svg>
        </div>

        {/* Trees & Bushes before SMK */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(48) }}
        >
          <PixelTree variant="round" />
        </div>
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] hidden md:block -translate-x-1/2"
          style={{ left: toWorldPct(60) }}
        >
          <PixelBush />
        </div>

        {/* Transition 1 -> 2 (SMK -> Lab Akselerasi) */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(122) }}
        >
          <PixelTree variant="pine" />
        </div>
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] hidden md:block -translate-x-1/2"
          style={{ left: toWorldPct(132) }}
        >
          <PixelBush />
        </div>

        {/* Transition 2 -> 3 (Lab Akselerasi -> UNESA) */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(192) }}
        >
          <PixelTree variant="round" />
        </div>
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] hidden md:block -translate-x-1/2"
          style={{ left: toWorldPct(202) }}
        >
          <PixelBush />
        </div>

        {/* Transition 3 -> 4 (UNESA -> GDGOC Studio) */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] -translate-x-1/2"
          style={{ left: toWorldPct(264) }}
        >
          <PixelTree variant="pine" />
        </div>
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] hidden md:block -translate-x-1/2"
          style={{ left: toWorldPct(274) }}
        >
          <PixelBush />
        </div>

        {/* MILESTONE 01: SMK Telekomunikasi Darul Ulum Jombang */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] z-10 -translate-x-1/2"
          style={{ left: toWorldPct(journeyMilestones[0].buildingWorldX) }}
        >
          <VocationalSchoolBuilding active={activeMilestoneIndex === 0} />
        </div>

        {/* MILESTONE 02: Lab Akselerasi Mojokerto Office */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] z-10 -translate-x-1/2"
          style={{ left: toWorldPct(journeyMilestones[1].buildingWorldX) }}
        >
          <OfficeBuilding active={activeMilestoneIndex === 1} />
        </div>

        {/* MILESTONE 03: Universitas Negeri Surabaya (UNESA) */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] z-10 -translate-x-1/2"
          style={{ left: toWorldPct(journeyMilestones[2].buildingWorldX) }}
        >
          <UniversityBuilding active={activeMilestoneIndex === 2} />
        </div>

        {/* MILESTONE 04: GDGOC UNESA Creative Studio */}
        <div
          className="pointer-events-none absolute bottom-[44px] sm:bottom-[48px] z-10 -translate-x-1/2"
          style={{ left: toWorldPct(journeyMilestones[3].buildingWorldX) }}
        >
          <CreativeStudioBuilding active={activeMilestoneIndex === 3} />
        </div>

        {/* Character Track (moves horizontally along the ground inside worldTrackRef) */}
        <div
          ref={charTrackRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {children}
        </div>
      </div>

      {/* Parallax Layer 4: Foreground Grass Tufts (1.15x speed, subtle depth) */}
      <div
        ref={fgRef}
        className="pointer-events-none absolute bottom-[4px] left-0 hidden md:flex w-[320%] items-end justify-around will-change-transform"
        aria-hidden="true"
      >
        {[12, 31, 49, 68, 86].map((idx) => (
          <div
            key={idx}
            className="flex gap-1 opacity-60"
          >
            <span
              className="inline-block h-2 w-1"
              style={{ backgroundColor: "var(--j-grass-top)" }}
            />
            <span
              className="inline-block h-3 w-1"
              style={{ backgroundColor: "var(--j-grass-mid)" }}
            />
            <span
              className="inline-block h-1.5 w-1"
              style={{ backgroundColor: "var(--j-grass-top)" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

