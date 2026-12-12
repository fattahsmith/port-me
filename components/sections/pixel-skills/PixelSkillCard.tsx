"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, Layout, Palette, type LucideIcon } from "lucide-react";
import type { SkillCategory } from "@/data/skills";
import { cn } from "@/lib/utils";
import { PixelSkillEnvironment } from "./PixelSkillEnvironment";
import type { SkillSceneKey } from "./PixelSkillCharacter";

const iconByCategory: Record<string, LucideIcon> = {
  frontend: Code2,
  backend: Database,
  uiux: Layout,
  creative: Palette,
};

const accentMap: Record<SkillCategory["accent"], string> = {
  lime: "bg-lime text-foreground",
  pink: "bg-pink text-foreground",
  purple: "bg-purple text-white",
  neutral: "bg-surface text-foreground",
};

const sceneByCategory: Record<string, SkillSceneKey> = {
  frontend: "frontend",
  backend: "backend",
  uiux: "uiux",
  creative: "creative",
};

interface PixelSkillCardProps {
  category: SkillCategory;
  index: number;
}

export function PixelSkillCard({ category, index }: PixelSkillCardProps) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);

  const Icon = iconByCategory[category.id] ?? Code2;
  const sceneKey: SkillSceneKey = sceneByCategory[category.id] ?? "frontend";
  const isActive = hovered || tapped;

  return (
    <motion.article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTapped(false);
      }}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      className={cn(
        "theme-transition brutal-border flex h-full flex-col bg-card p-5 md:p-6 transition-[transform,box-shadow] duration-200",
        isActive
          ? "ps-card-active shadow-[6px_6px_0_0_var(--shadow)]"
          : "brutal-shadow",
        !reduceMotion && isActive && "-translate-y-1"
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.42,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Top Header Row (Preserved Icon Box + Index Number) */}
      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center brutal-border transition-transform duration-200",
            accentMap[category.accent],
            !reduceMotion && isActive && "scale-105"
          )}
        >
          <Icon className="h-6 w-6" aria-hidden />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Pixel Art Room + Distinct Character Viewport */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setTapped((v) => !v)}
          aria-pressed={tapped}
          aria-label={`Toggle ${category.title.toLowerCase()} pixel scene animation`}
          className="block w-full text-left focus-brutal cursor-pointer"
        >
          <PixelSkillEnvironment
            category={sceneKey}
            index={index}
            active={isActive}
          />
        </button>
      </div>

      {/* Preserved Title, Description & Tags */}
      <h3 className="mt-5 text-lg font-bold uppercase tracking-tight md:text-xl">
        {category.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground/80">
        {category.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.tags.map((tag, tagIdx) => (
          <li
            key={tag}
            style={{ "--tag-idx": tagIdx } as React.CSSProperties}
            className="ps-skill-tag rounded-full border-[2px] border-border bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-wide"
          >
            {tag}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

