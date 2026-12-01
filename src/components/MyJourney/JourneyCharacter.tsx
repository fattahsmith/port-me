"use client";

import React from "react";
import {
  SPRITE_ASSET_PATHS,
  USE_IMAGE_SPRITES,
  type CharacterAnimState,
} from "./journeyData";

interface JourneyCharacterProps {
  charRef: React.RefObject<HTMLDivElement | null>;
  initialWorldX: number;
  animState: CharacterAnimState;
  direction: 1 | -1;
  speechBubble: string | null;
  useImageSprites?: boolean;
}

/**
 * Custom Pixel-Art Adventurer Character for Smith's Journey.
 * Completely independent from the global Pixel Companion.
 * Supports 5 states: idle, walking, looking, celebrating, waving.
 * Modular: flip `USE_IMAGE_SPRITES` in `journeyData.ts` to use external PNG sprites.
 */
export function JourneyCharacter({
  charRef,
  initialWorldX,
  animState,
  direction,
  speechBubble,
  useImageSprites = USE_IMAGE_SPRITES,
}: JourneyCharacterProps) {
  return (
    <div
      ref={charRef}
      className="journey-char pointer-events-none absolute bottom-[44px] sm:bottom-[48px] z-20 select-none"
      data-state={animState}
      style={{
        left: `${initialWorldX}%`,
        transform: "translateX(-50%)",
      }}
      aria-hidden="true"
    >
      {/* Speech Bubble above character */}
      {speechBubble ? (
        <div
          key={speechBubble}
          className="journey-speech-bubble absolute bottom-[calc(100%+8px)] left-1/2 z-30 w-max max-w-[180px] sm:max-w-[230px] border-[2px] border-border bg-card px-2.5 py-1.5 text-center font-mono text-[10px] font-bold leading-snug text-foreground shadow-[2px_2px_0_0_var(--shadow)]"
        >
          {speechBubble}
          <span
            className="absolute -bottom-[7px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-[2px] border-r-[2px] border-border bg-card"
            aria-hidden="true"
          />
        </div>
      ) : null}

      {/* Character Sprite Wrapper (flips cleanly left/right for movement direction) */}
      <div
        className="journey-char-flip relative flex items-end justify-center"
        style={{
          transform: direction === -1 ? "scaleX(-1)" : "scaleX(1)",
        }}
      >
        {useImageSprites ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={SPRITE_ASSET_PATHS[animState]}
            alt=""
            width={64}
            height={76}
            className="h-[60px] w-[50px] sm:h-[72px] sm:w-[60px] object-contain"
            style={{ imageRendering: "pixelated" }}
          />
        ) : (
          <svg
            viewBox="0 0 22 25"
            className="h-[62px] w-[54px] sm:h-[75px] sm:w-[66px] overflow-visible"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {/* Subtle ground shadow */}
            <rect x="6" y="24" width="10" height="1" fill="rgba(17,17,17,0.22)" />

            <g className="j-rig">
              {/* Celebration pixel sparkles (visible during celebrating state) */}
              {animState === "celebrating" ? (
                <g className="j-sparkle">
                  <rect x="2" y="1" width="1" height="1" fill="#c7ff4d" />
                  <rect x="1" y="2" width="1" height="1" fill="#c7ff4d" />
                  <rect x="3" y="2" width="1" height="1" fill="#c7ff4d" />
                  <rect x="2" y="3" width="1" height="1" fill="#c7ff4d" />
                  <rect x="19" y="2" width="1" height="1" fill="#ff7fa3" />
                  <rect x="18" y="3" width="1" height="1" fill="#ff7fa3" />
                  <rect x="20" y="3" width="1" height="1" fill="#ff7fa3" />
                  <rect x="19" y="4" width="1" height="1" fill="#ff7fa3" />
                </g>
              ) : null}

              {/* Left leg (back leg) */}
              <g className="j-leg-left">
                <rect x="8" y="18" width="3" height="4" fill="#252834" />
                {/* Shoe */}
                <rect x="8" y="22" width="3" height="2" fill="#e9e6dc" />
                <rect x="11" y="23" width="1" height="1" fill="#e9e6dc" />
                <rect x="8" y="23" width="3" height="1" fill="#17171a" opacity="0.25" />
              </g>

              {/* Right leg (front leg) */}
              <g className="j-leg-right">
                <rect x="12" y="18" width="3" height="4" fill="#2f3342" />
                {/* Shoe */}
                <rect x="12" y="22" width="3" height="2" fill="#f7f6f2" />
                <rect x="15" y="23" width="1" height="1" fill="#f7f6f2" />
                <rect x="12" y="22" width="1" height="1" fill="#c7ff4d" />
              </g>

              <g className="j-body-group">
                {/* Back arm (left side behind torso) */}
                <g className="j-arm-left">
                  <rect x="6" y="12" width="2" height="4" fill="#2e3b5c" />
                  <rect x="6" y="16" width="2" height="2" fill="#f2c49b" />
                </g>

                {/* Explorer Backpack (warm tan/ochre with pixel strap & buckle) */}
                <rect x="4" y="11" width="3" height="7" fill="#17171a" />
                <rect x="4" y="12" width="3" height="5" fill="#b86f3e" />
                <rect x="5" y="12" width="1" height="4" fill="#cf8654" />
                <rect x="5" y="14" width="1" height="1" fill="#e8c47a" />

                {/* Casual Jacket & Tee Torso */}
                <rect x="7" y="11" width="9" height="7" fill="#17171a" />
                <rect x="8" y="11" width="7" height="7" fill="#3a4c78" />
                {/* Inner light shirt + subtle lime chest stripe */}
                <rect x="11" y="11" width="3" height="6" fill="#f5f3ec" />
                <rect x="11" y="13" width="2" height="1" fill="#c7ff4d" />
                {/* Belt */}
                <rect x="8" y="17" width="7" height="1" fill="#17171a" />

                {/* Head & Hair Group */}
                <g className="j-head-group">
                  {/* Outline / Hair Top */}
                  <rect x="7" y="2" width="9" height="1" fill="#17171a" />
                  <rect x="6" y="3" width="11" height="2" fill="#23222b" />
                  {/* Hair bangs & back */}
                  <rect x="6" y="5" width="3" height="5" fill="#23222b" />
                  <rect x="9" y="5" width="7" height="1" fill="#23222b" />
                  <rect x="15" y="5" width="2" height="2" fill="#23222b" />
                  {/* Subtle hair highlight */}
                  <rect x="9" y="3" width="4" height="1" fill="#3d3b4a" />

                  {/* Face skin */}
                  <rect x="9" y="6" width="7" height="5" fill="#f2c49b" />
                  <rect x="8" y="8" width="1" height="2" fill="#e0ae84" />
                  {/* Cheek warmth */}
                  <rect x="10" y="9" width="1" height="1" fill="#e89a84" />

                  {/* Eyes (blink animated via .j-eyes) */}
                  <g className="j-eyes">
                    <rect x="11" y="7" width="1" height="2" fill="#17171a" />
                    <rect x="14" y="7" width="1" height="2" fill="#17171a" />
                  </g>
                </g>

                {/* Front arm (right side) */}
                <g className="j-arm-right">
                  <rect x="14" y="12" width="2" height="4" fill="#465b8f" />
                  <rect x="14" y="16" width="2" height="2" fill="#f2c49b" />
                </g>
              </g>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}

