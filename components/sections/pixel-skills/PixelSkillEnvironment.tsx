"use client";

import React from "react";
import {
  PixelSkillCharacter,
  type SkillSceneKey,
} from "./PixelSkillCharacter";

interface PixelSkillEnvironmentProps {
  category: SkillSceneKey;
  index: number;
  active: boolean;
}

/**
 * Framed pixel-art mini-environment for each skill category.
 * Pairs a themed room SVG backdrop with its dedicated PixelSkillCharacter.
 */
export function PixelSkillEnvironment({
  category,
  index,
  active,
}: PixelSkillEnvironmentProps) {
  return (
    <div
      data-active={active ? "true" : "false"}
      className="pixel-skill-scene pixel-skill-room relative h-[118px] sm:h-[128px] w-full overflow-hidden border-[2.5px] border-border bg-background select-none"
    >
      {/* Subtle architectural pixel wall line + floor strip */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
        style={{ backgroundColor: "var(--ps-wall-line)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[18px] border-t-[2px] border-border/30"
        style={{ backgroundColor: "var(--ps-floor)" }}
        aria-hidden="true"
      />

      {/* Category Environment SVG Layer */}
      {category === "frontend" ? <FrontendRoom active={active} /> : null}
      {category === "backend" ? <BackendRoom active={active} /> : null}
      {category === "uiux" ? <UiUxRoom active={active} /> : null}
      {category === "creative" ? <CreativeRoom active={active} /> : null}

      {/* Character positioned cleanly at workstation / room center */}
      <div
        className={
          category === "backend"
            ? "absolute bottom-[10px] left-[40%] -translate-x-1/2 z-10"
            : category === "creative"
              ? "absolute bottom-[10px] left-[32%] -translate-x-1/2 z-10"
              : "absolute bottom-[10px] left-[28%] -translate-x-1/2 z-10"
        }
      >
        <PixelSkillCharacter category={category} index={index} active={active} />
      </div>

      {/* Subtle activity status dot (top-right inside viewport) */}
      <div
        className="pointer-events-none absolute right-2 top-2 z-20 flex items-center gap-1 border border-border/50 bg-card/90 px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-foreground/80"
        aria-hidden="true"
      >
        <span
          className={`inline-block h-1.5 w-1.5 transition-colors duration-200 ${
            active ? "bg-lime" : "bg-foreground/40"
          }`}
        />
        <span>{active ? "ACTIVE" : "IDLE"}</span>
      </div>
    </div>
  );
}

/** 1. Frontend Workstation: Monitor, glowing code lines, coffee mug, floating brackets */
function FrontendRoom({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 52"
      className="pixel-skill-svg absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Subtle wall shelf + small pixel plant on right */}
      <rect x="108" y="12" width="22" height="2" fill="var(--ps-desk-dark)" />
      <rect x="122" y="7" width="4" height="5" fill="#b86f3e" />
      <rect x="121" y="4" width="6" height="3" fill="#79a76e" />
      <rect x="123" y="2" width="2" height="2" fill="#9cc48e" />

      {/* Wall window frame on left */}
      <rect x="8" y="6" width="20" height="16" fill="var(--ps-outline)" />
      <rect x="9" y="7" width="18" height="14" fill="var(--ps-screen-bg)" opacity="0.22" />
      <rect x="17" y="7" width="1" height="14" fill="var(--ps-outline)" opacity="0.3" />

      {/* Desk */}
      <rect x="46" y="32" width="60" height="3" fill="var(--ps-desk)" />
      <rect x="46" y="35" width="60" height="1" fill="var(--ps-desk-dark)" />
      <rect x="50" y="36" width="3" height="11" fill="var(--ps-desk-dark)" />
      <rect x="99" y="36" width="3" height="11" fill="var(--ps-desk-dark)" />

      {/* Monitor Stand & Glowing Screen */}
      <rect x="74" y="28" width="6" height="4" fill="var(--ps-metal-dark)" />
      <rect x="70" y="31" width="14" height="1" fill="var(--ps-outline)" />
      {/* Subtle glow halo when active */}
      {active ? (
        <rect x="59" y="10" width="36" height="20" fill="#c7ff4d" opacity="0.16" />
      ) : null}
      <rect x="61" y="12" width="32" height="17" fill="var(--ps-outline)" />
      <rect x="62" y="13" width="30" height="15" fill="var(--ps-screen-bg)" />

      {/* Code lines on monitor */}
      <rect x="65" y="15" width="7" height="1" fill="#c7ff4d" />
      <rect x="74" y="15" width="9" height="1" fill="#ff7fa3" />
      <rect x="67" y="18" width="12" height="1" fill="#9478ff" />
      <rect x="67" y="21" width="8" height="1" fill="#f7f6f2" opacity="0.8" />
      <rect x="77" y="21" width="6" height="1" fill="#c7ff4d" />
      <rect x="65" y="24" width="5" height="1" fill="#ff7fa3" />
      {/* Blinking code cursor */}
      <rect x="71" y="24" width="2" height="2" fill="#c7ff4d" className="ps-fe-cursor" />

      {/* Keyboard & Coffee Mug */}
      <rect x="55" y="31" width="12" height="1" fill="var(--ps-metal)" />
      <rect x="95" y="28" width="4" height="4" fill="#f7f6f2" />
      <rect x="99" y="29" width="1" height="2" fill="#f7f6f2" />
      <rect x="96" y="28" width="2" height="1" fill="#6b4226" />

      {/* Floating pixel code particles above monitor */}
      <g className="ps-code-particle-1">
        <rect x="54" y="8" width="2" height="1" fill="#c7ff4d" />
        <rect x="53" y="9" width="1" height="1" fill="#c7ff4d" />
        <rect x="54" y="10" width="2" height="1" fill="#c7ff4d" />
      </g>
      <g className="ps-code-particle-2">
        <rect x="97" y="7" width="2" height="1" fill="#7650f5" />
        <rect x="99" y="8" width="1" height="1" fill="#7650f5" />
        <rect x="97" y="9" width="2" height="1" fill="#7650f5" />
      </g>
    </svg>
  );
}

/** 2. Backend Server Room: Dual server racks, blinking LEDs, traveling data packets */
function BackendRoom({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 52"
      className="pixel-skill-svg absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Overhead Network Cable Conduit */}
      <rect x="26" y="9" width="88" height="2" fill="var(--ps-metal-dark)" />
      <rect x="26" y="11" width="2" height="4" fill="var(--ps-metal-dark)" />
      <rect x="112" y="11" width="2" height="4" fill="var(--ps-metal-dark)" />

      {/* Traveling Data Packets between Server Rack A and Rack B */}
      <g className="ps-packet-1">
        <rect x="34" y="8" width="4" height="2" fill="#c7ff4d" />
      </g>
      <g className="ps-packet-2">
        <rect x="34" y="9" width="4" height="2" fill="#9478ff" />
      </g>

      {/* Left Server Rack */}
      <rect x="14" y="13" width="22" height="33" fill="var(--ps-outline)" />
      <rect x="15" y="14" width="20" height="31" fill="var(--ps-metal-dark)" />
      {/* Server blades */}
      <rect x="17" y="16" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="17" y="23" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="17" y="30" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="17" y="37" width="16" height="5" fill="var(--ps-metal)" />
      {/* Blinking LEDs Left */}
      <rect x="19" y="18" width="2" height="1" fill="#c7ff4d" className="ps-led-1" />
      <rect x="22" y="18" width="2" height="1" fill="#9478ff" className="ps-led-2" />
      <rect x="19" y="25" width="2" height="1" fill="#9478ff" className="ps-led-2" />
      <rect x="22" y="25" width="2" height="1" fill="#c7ff4d" className="ps-led-1" />
      <rect x="19" y="32" width="2" height="1" fill="#ff7fa3" className="ps-led-1" />
      <rect x="19" y="39" width="2" height="1" fill="#c7ff4d" className="ps-led-2" />

      {/* Right Server Rack + DB Stack */}
      <rect x="104" y="13" width="22" height="33" fill="var(--ps-outline)" />
      <rect x="105" y="14" width="20" height="31" fill="var(--ps-metal-dark)" />
      <rect x="107" y="16" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="107" y="23" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="107" y="30" width="16" height="5" fill="var(--ps-metal)" />
      <rect x="107" y="37" width="16" height="5" fill="var(--ps-metal)" />
      {/* Blinking LEDs Right */}
      <rect x="119" y="18" width="2" height="1" fill="#c7ff4d" className="ps-led-2" />
      <rect x="116" y="18" width="2" height="1" fill="#9478ff" className="ps-led-1" />
      <rect x="119" y="25" width="2" height="1" fill="#ff7fa3" className="ps-led-1" />
      <rect x="119" y="32" width="2" height="1" fill="#c7ff4d" className="ps-led-2" />
      <rect x="119" y="39" width="2" height="1" fill="#9478ff" className="ps-led-1" />

      {/* Central Console Pedestal */}
      <rect x="74" y="29" width="16" height="17" fill="var(--ps-outline)" />
      <rect x="75" y="30" width="14" height="15" fill="var(--ps-metal)" />
      <rect x="76" y="21" width="12" height="9" fill="var(--ps-outline)" />
      <rect x="77" y="22" width="10" height="7" fill="var(--ps-screen-bg)" />
      <rect x="79" y="24" width="6" height="1" fill="#9478ff" />
      <rect x="79" y="26" width="4" height="1" fill="#c7ff4d" className="ps-led-1" />
      {active ? (
        <rect x="75" y="20" width="14" height="11" fill="#9478ff" opacity="0.18" />
      ) : null}
    </svg>
  );
}

/** 3. UI/UX Studio: Wide artboard monitor, snapping UI blocks, animated cursor */
function UiUxRoom({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 52"
      className="pixel-skill-svg absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Wall Sticky Notes & Swatch Pinboard */}
      <rect x="106" y="6" width="24" height="16" fill="var(--ps-outline)" />
      <rect x="107" y="7" width="22" height="14" fill="var(--ps-floor)" />
      <rect x="109" y="9" width="5" height="5" fill="#ff7fa3" />
      <rect x="116" y="9" width="5" height="5" fill="#c7ff4d" />
      <rect x="123" y="9" width="4" height="5" fill="#7650f5" />
      <rect x="109" y="16" width="11" height="2" fill="var(--ps-metal)" />

      {/* Studio Desk */}
      <rect x="44" y="32" width="62" height="3" fill="var(--ps-desk)" />
      <rect x="44" y="35" width="62" height="1" fill="var(--ps-desk-dark)" />
      <rect x="48" y="36" width="3" height="11" fill="var(--ps-desk-dark)" />
      <rect x="99" y="36" width="3" height="11" fill="var(--ps-desk-dark)" />

      {/* Wide Design Monitor */}
      <rect x="72" y="28" width="6" height="4" fill="var(--ps-metal-dark)" />
      <rect x="68" y="31" width="14" height="1" fill="var(--ps-outline)" />
      {active ? (
        <rect x="54" y="9" width="42" height="21" fill="#ff7fa3" opacity="0.16" />
      ) : null}
      <rect x="56" y="11" width="38" height="18" fill="var(--ps-outline)" />
      <rect x="57" y="12" width="36" height="16" fill="var(--ps-screen-bg)" />

      {/* UI Wireframe Elements Moving into Alignment */}
      <rect x="59" y="14" width="32" height="2" fill="#f7f6f2" opacity="0.85" />
      <g className="ps-ui-block-a">
        <rect x="60" y="18" width="13" height="8" fill="#ff7fa3" />
        <rect x="62" y="20" width="6" height="1" fill="#17171a" />
      </g>
      <g className="ps-ui-block-b">
        <rect x="76" y="18" width="13" height="4" fill="#c7ff4d" />
        <rect x="76" y="23" width="9" height="3" fill="#9478ff" />
      </g>

      {/* Moving Pixel Pointer Cursor */}
      <g className="ps-ui-cursor">
        <rect x="72" y="21" width="2" height="3" fill="#f7f6f2" />
        <rect x="74" y="22" width="1" height="2" fill="#f7f6f2" />
      </g>

      {/* Drawing Tablet on Desk */}
      <rect x="53" y="30" width="11" height="2" fill="var(--ps-metal-dark)" />
      <rect x="54" y="30" width="9" height="1" fill="#ff7fa3" opacity="0.7" />
    </svg>
  );
}

/** 4. Creative Atelier: Easel canvas, floating paint particles, creative props */
function CreativeRoom({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 140 52"
      className="pixel-skill-svg absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Floating Creative Tool Props (Camera & Color Swatch Card) */}
      <g className="ps-creative-prop">
        {/* Mini Pixel Camera */}
        <rect x="108" y="11" width="12" height="8" fill="var(--ps-outline)" />
        <rect x="109" y="12" width="10" height="6" fill="var(--ps-metal)" />
        <rect x="112" y="13" width="4" height="4" fill="#17171a" />
        <rect x="113" y="14" width="2" height="2" fill="#c7ff4d" />
        <rect x="117" y="13" width="1" height="1" fill="#ff7fa3" />
      </g>

      {/* Wall Swatch Frame on Left */}
      <rect x="9" y="8" width="14" height="14" fill="var(--ps-outline)" />
      <rect x="10" y="9" width="12" height="12" fill="#f7f6f2" />
      <rect x="12" y="11" width="4" height="4" fill="#ff7fa3" />
      <rect x="16" y="11" width="4" height="4" fill="#c7ff4d" />
      <rect x="12" y="15" width="8" height="4" fill="#7650f5" />

      {/* Wooden Studio Easel + Canvas */}
      <rect x="75" y="10" width="2" height="36" fill="var(--ps-desk-dark)" />
      <rect x="65" y="32" width="2" height="14" fill="var(--ps-desk-dark)" />
      <rect x="85" y="32" width="2" height="14" fill="var(--ps-desk-dark)" />
      {/* Canvas Board */}
      <rect x="63" y="13" width="26" height="20" fill="var(--ps-outline)" />
      <rect x="64" y="14" width="24" height="18" fill="#f7f6f2" />
      {/* Pixel Artwork inside Canvas */}
      <rect x="67" y="17" width="8" height="6" fill="#ff7fa3" />
      <rect x="75" y="16" width="9" height="8" fill="#7650f5" />
      <rect x="70" y="23" width="12" height="5" fill="#c7ff4d" />
      <rect x="73" y="19" width="4" height="4" fill="#17171a" opacity="0.2" />

      {/* Paint Table / Bucket beside Easel */}
      <rect x="96" y="34" width="14" height="12" fill="var(--ps-desk)" />
      <rect x="96" y="34" width="14" height="2" fill="var(--ps-desk-dark)" />
      <rect x="99" y="30" width="4" height="4" fill="#7650f5" />
      <rect x="104" y="31" width="4" height="3" fill="#ff7fa3" />

      {/* Animated Paint Particles & Splashes */}
      <rect x="57" y="15" width="2" height="2" fill="#ff7fa3" className="ps-paint-1" />
      <rect x="92" y="14" width="2" height="2" fill="#c7ff4d" className="ps-paint-2" />
      <rect x="60" y="9" width="2" height="2" fill="#7650f5" className="ps-paint-3" />
      {active ? (
        <>
          <rect x="94" y="21" width="2" height="2" fill="#ff7fa3" className="ps-paint-1" />
          <rect x="55" y="22" width="2" height="2" fill="#c7ff4d" className="ps-paint-2" />
        </>
      ) : null}
    </svg>
  );
}

