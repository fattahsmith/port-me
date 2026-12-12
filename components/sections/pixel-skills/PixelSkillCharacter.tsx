"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type SkillSceneKey = "frontend" | "backend" | "uiux" | "creative";

interface PixelSkillCharacterProps {
  category: SkillSceneKey;
  index: number;
  active: boolean;
}

/**
 * Four distinct pixel-art characters tailored to each skill category.
 * Completely separate from the My Journey explorer and global Pixel Companion.
 * Enters with a subtle stepped reveal right after its parent card appears.
 */
export function PixelSkillCharacter({
  category,
  index,
  active,
}: PixelSkillCharacterProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-active={active ? "true" : "false"}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.34,
        delay: index * 0.08 + 0.16,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none select-none"
      aria-hidden="true"
    >
      {category === "frontend" ? <FrontendDevSprite /> : null}
      {category === "backend" ? <BackendEngineerSprite /> : null}
      {category === "uiux" ? <UiUxDesignerSprite /> : null}
      {category === "creative" ? <CreativeArtistSprite /> : null}
    </motion.div>
  );
}

/** 1. Frontend Developer: seated with headphones & lime-accent hoodie, typing */
function FrontendDevSprite() {
  return (
    <svg
      viewBox="0 0 22 24"
      className="pixel-skill-svg h-[68px] w-[62px] sm:h-[76px] sm:w-[70px] overflow-visible"
      shapeRendering="crispEdges"
    >
      {/* Task Chair */}
      <rect x="3" y="12" width="3" height="8" fill="var(--ps-metal-dark)" />
      <rect x="4" y="19" width="7" height="2" fill="var(--ps-metal)" />
      <rect x="6" y="21" width="2" height="2" fill="var(--ps-outline)" />
      <rect x="4" y="23" width="6" height="1" fill="var(--ps-outline)" />

      {/* Seated Legs */}
      <rect x="8" y="18" width="6" height="2" fill="#252834" />
      <rect x="12" y="19" width="2" height="4" fill="#252834" />
      <rect x="12" y="23" width="3" height="1" fill="#f7f6f2" />

      <g className="ps-char-torso">
        {/* Hoodie Torso */}
        <rect x="6" y="12" width="7" height="6" fill="var(--ps-outline)" />
        <rect x="7" y="12" width="5" height="6" fill="#2f3b59" />
        {/* Lime hood accent */}
        <rect x="6" y="12" width="2" height="2" fill="#c7ff4d" />

        {/* Head + Headphones */}
        <g className="ps-fe-head">
          {/* Hair */}
          <rect x="7" y="3" width="7" height="2" fill="#1d1e26" />
          <rect x="6" y="5" width="2" height="5" fill="#1d1e26" />
          {/* Headphone band & earcup */}
          <rect x="8" y="2" width="4" height="1" fill="#c7ff4d" />
          <rect x="7" y="6" width="2" height="3" fill="#c7ff4d" />
          <rect x="7" y="7" width="1" height="1" fill="#17171a" />
          {/* Face */}
          <rect x="9" y="5" width="5" height="6" fill="var(--ps-skin)" />
          <g className="ps-char-eyes">
            <rect x="12" y="7" width="1" height="2" fill="var(--ps-outline)" />
          </g>
        </g>

        {/* Typing Hands reaching toward desk keyboard */}
        <g className="ps-fe-hand-l">
          <rect x="10" y="14" width="4" height="2" fill="#3a4a70" />
          <rect x="14" y="14" width="2" height="2" fill="var(--ps-skin)" />
        </g>
        <g className="ps-fe-hand-r">
          <rect x="11" y="15" width="4" height="2" fill="#465985" />
          <rect x="15" y="15" width="2" height="2" fill="var(--ps-skin)" />
        </g>
      </g>
    </svg>
  );
}

/** 2. Backend Engineer: standing beside console with glasses, purple vest & tablet */
function BackendEngineerSprite() {
  return (
    <svg
      viewBox="0 0 22 24"
      className="pixel-skill-svg h-[68px] w-[62px] sm:h-[76px] sm:w-[70px] overflow-visible"
      shapeRendering="crispEdges"
    >
      {/* Ground shadow */}
      <rect x="6" y="23" width="9" height="1" fill="rgba(17,17,17,0.22)" />

      {/* Standing Legs */}
      <rect x="7" y="18" width="3" height="4" fill="#232630" />
      <rect x="11" y="18" width="3" height="4" fill="#2b2f3b" />
      <rect x="7" y="22" width="3" height="1" fill="#d9d6cc" />
      <rect x="11" y="22" width="3" height="1" fill="#f7f6f2" />

      <g className="ps-char-torso">
        {/* Torso: Light shirt + Purple tech vest */}
        <rect x="6" y="11" width="9" height="7" fill="var(--ps-outline)" />
        <rect x="7" y="11" width="7" height="7" fill="#7650f5" />
        <rect x="9" y="11" width="3" height="6" fill="#f4f2eb" />
        {/* ID Badge */}
        <rect x="12" y="13" width="1" height="2" fill="#c7ff4d" />

        {/* Head + Glasses */}
        <g className="ps-be-head">
          <rect x="7" y="3" width="7" height="2" fill="#24222c" />
          <rect x="6" y="5" width="2" height="4" fill="#24222c" />
          <rect x="8" y="5" width="6" height="6" fill="var(--ps-skin)" />
          {/* Glasses */}
          <rect x="9" y="7" width="2" height="2" fill="var(--ps-outline)" />
          <rect x="12" y="7" width="2" height="2" fill="var(--ps-outline)" />
          <rect x="11" y="7" width="1" height="1" fill="var(--ps-outline)" />
          <g className="ps-char-eyes">
            <rect x="10" y="7" width="1" height="1" fill="#c7ff4d" />
            <rect x="13" y="7" width="1" height="1" fill="#c7ff4d" />
          </g>
        </g>

        {/* Left Arm */}
        <rect x="5" y="12" width="2" height="5" fill="#f4f2eb" />
        <rect x="5" y="16" width="2" height="2" fill="var(--ps-skin)" />

        {/* Right Arm holding Glowing Tablet */}
        <rect x="14" y="12" width="2" height="4" fill="#f4f2eb" />
        <rect x="15" y="14" width="2" height="2" fill="var(--ps-skin)" />
        <rect x="15" y="11" width="4" height="4" fill="var(--ps-outline)" />
        <rect x="16" y="12" width="2" height="2" fill="#9478ff" className="ps-led-1" />
      </g>
    </svg>
  );
}

/** 3. UI/UX Designer: seated with pink beret & sweater, sketching with stylus */
function UiUxDesignerSprite() {
  return (
    <svg
      viewBox="0 0 22 24"
      className="pixel-skill-svg h-[68px] w-[62px] sm:h-[76px] sm:w-[70px] overflow-visible"
      shapeRendering="crispEdges"
    >
      {/* Stool / Chair */}
      <rect x="4" y="14" width="2" height="6" fill="var(--ps-metal-dark)" />
      <rect x="4" y="19" width="7" height="2" fill="var(--ps-metal)" />
      <rect x="6" y="21" width="2" height="2" fill="var(--ps-outline)" />
      <rect x="4" y="23" width="6" height="1" fill="var(--ps-outline)" />

      {/* Legs */}
      <rect x="8" y="18" width="5" height="2" fill="#2c2d3a" />
      <rect x="11" y="19" width="2" height="4" fill="#2c2d3a" />
      <rect x="11" y="23" width="3" height="1" fill="#ff7fa3" />

      <g className="ps-char-torso">
        {/* Sweater Torso (Pink) */}
        <rect x="6" y="12" width="7" height="6" fill="var(--ps-outline)" />
        <rect x="7" y="12" width="5" height="6" fill="#ff7fa3" />
        <rect x="9" y="12" width="2" height="1" fill="#f7f6f2" />

        {/* Head + Beret */}
        <rect x="6" y="2" width="8" height="3" fill="#ff7fa3" />
        <rect x="8" y="1" width="4" height="1" fill="#e55d86" />
        <rect x="6" y="5" width="3" height="5" fill="#2a2328" />
        <rect x="9" y="5" width="5" height="6" fill="var(--ps-skin)" />
        <rect x="10" y="8" width="1" height="1" fill="#e89a84" />
        <g className="ps-char-eyes">
          <rect x="12" y="7" width="1" height="2" fill="var(--ps-outline)" />
        </g>

        {/* Stylus / Mouse Hand */}
        <g className="ps-ux-hand">
          <rect x="10" y="14" width="4" height="2" fill="#e55d86" />
          <rect x="14" y="14" width="2" height="2" fill="var(--ps-skin)" />
          <rect x="15" y="13" width="2" height="1" fill="var(--ps-outline)" />
        </g>
      </g>
    </svg>
  );
}

/** 4. Creative Tools Artist: standing with apron, paint palette & animated brush */
function CreativeArtistSprite() {
  return (
    <svg
      viewBox="0 0 22 24"
      className="pixel-skill-svg h-[68px] w-[62px] sm:h-[76px] sm:w-[70px] overflow-visible"
      shapeRendering="crispEdges"
    >
      {/* Ground shadow */}
      <rect x="6" y="23" width="9" height="1" fill="rgba(17,17,17,0.22)" />

      {/* Legs */}
      <rect x="7" y="18" width="3" height="4" fill="#323846" />
      <rect x="11" y="18" width="3" height="4" fill="#3b4252" />
      <rect x="7" y="22" width="3" height="1" fill="#17171a" />
      <rect x="11" y="22" width="3" height="1" fill="#17171a" />

      <g className="ps-char-torso">
        {/* Striped Shirt + Studio Apron */}
        <rect x="6" y="11" width="9" height="7" fill="var(--ps-outline)" />
        <rect x="7" y="11" width="7" height="7" fill="#f7f6f2" />
        <rect x="7" y="13" width="7" height="1" fill="#232530" />
        <rect x="8" y="12" width="5" height="6" fill="#d9b68c" />
        {/* Paint smudge on apron */}
        <rect x="9" y="15" width="1" height="1" fill="#ff7fa3" />
        <rect x="11" y="16" width="1" height="1" fill="#7650f5" />

        {/* Head + Creative Hair */}
        <rect x="7" y="3" width="7" height="2" fill="#3a2824" />
        <rect x="6" y="4" width="2" height="5" fill="#3a2824" />
        <rect x="8" y="5" width="6" height="6" fill="var(--ps-skin)" />
        <g className="ps-char-eyes">
          <rect x="10" y="7" width="1" height="2" fill="var(--ps-outline)" />
          <rect x="13" y="7" width="1" height="2" fill="var(--ps-outline)" />
        </g>

        {/* Left Hand holding Color Palette */}
        <rect x="4" y="13" width="2" height="3" fill="var(--ps-skin)" />
        <rect x="2" y="11" width="4" height="3" fill="#c79b6b" />
        <rect x="2" y="11" width="1" height="1" fill="#ff7fa3" />
        <rect x="3" y="12" width="1" height="1" fill="#c7ff4d" />
        <rect x="4" y="11" width="1" height="1" fill="#7650f5" />

        {/* Right Hand holding Paintbrush */}
        <g className="ps-brush-arm">
          <rect x="14" y="12" width="2" height="3" fill="#f7f6f2" />
          <rect x="15" y="13" width="2" height="2" fill="var(--ps-skin)" />
          <rect x="16" y="10" width="1" height="4" fill="#8c5e38" />
          <rect x="16" y="9" width="2" height="1" fill="#ff7fa3" />
        </g>
      </g>
    </svg>
  );
}

