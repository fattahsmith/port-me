"use client";

import React, { useEffect, useState } from "react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PixelSkillCard } from "./PixelSkillCard";
import "./pixel-skills.css";

export function PixelSkillsSection() {
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <section
      id="skills"
      className={`scroll-mt-[5.5rem] border-b-[2.5px] border-border grid-paper py-16 md:py-24 ${
        isTabHidden ? "pixel-skills-paused" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading label="02 / MY TOOLKIT" title="Skills & Tools" />
        <div className="grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <PixelSkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

