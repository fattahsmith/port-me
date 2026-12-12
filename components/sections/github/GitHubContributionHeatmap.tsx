"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type {
  ContributionDay,
  GitHubContributions,
  GitHubFetchResult,
} from "@/lib/github";
import { cn, formatGitHubDate } from "@/lib/utils";

interface GitHubContributionHeatmapProps {
  result: GitHubFetchResult<GitHubContributions>;
}

const LEVEL_CLASSES: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/10 border-border/20",
  1: "bg-lime/45 border-border/45",
  2: "bg-lime border-border/70",
  3: "bg-purple/75 border-border/85",
  4: "bg-purple border-border",
};

function formatContributionCount(count: number): string {
  if (count === 0) return "No contributions";
  if (count === 1) return "1 contribution";
  return `${count} contributions`;
}

export function GitHubContributionHeatmap({
  result,
}: GitHubContributionHeatmapProps) {
  const reduceMotion = useReducedMotion();
  const [activeDay, setActiveDay] = useState<{
    day: ContributionDay;
    weekIdx: number;
    totalWeeks: number;
  } | null>(null);

  if (!result.ok) {
    return (
      <div className="theme-transition brutal-border bg-card px-4 py-3 font-mono text-[11px] uppercase tracking-wide text-foreground/70">
        Contribution heatmap unavailable ({result.error})
      </div>
    );
  }

  const { totalContributions, weeks } = result.data;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="theme-transition brutal-border brutal-shadow bg-card p-4 sm:p-5"
    >
      {/* Heatmap Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-[2px] border-border/15 pb-2.5">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-purple">
            CONTRIBUTION ACTIVITY
          </p>
          <p className="mt-0.5 font-mono text-xs font-bold text-foreground">
            {totalContributions.toLocaleString("en-US")} contributions in the last year
          </p>
        </div>

        {/* Intensity Legend */}
        <div
          className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-foreground/65"
          aria-label="Contribution intensity legend"
        >
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={cn("inline-block h-2.5 w-2.5 border", LEVEL_CLASSES[lvl])}
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Responsive Heatmap Grid */}
      <div className="relative overflow-x-auto pb-1">
        <div
          className="inline-flex min-w-full justify-between gap-[3px] pt-8 sm:gap-1"
          role="grid"
          aria-label="GitHub contribution heatmap"
        >
          {weeks.map((week, weekIdx) => (
            <motion.div
              key={week[0]?.date ?? weekIdx}
              role="row"
              initial={reduceMotion ? false : { opacity: 0, scaleY: 0.7 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, scaleY: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.28,
                delay: Math.min(weekIdx * 0.008, 0.42),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-[3px] origin-bottom sm:gap-1"
            >
              {week.map((day) => {
                const isSelected = activeDay?.day.date === day.date;
                const alignRight = weekIdx > weeks.length - 8;
                const alignLeft = weekIdx < 7;

                return (
                  <div key={day.date} className="relative" role="gridcell">
                    <button
                      type="button"
                      onMouseEnter={() =>
                        setActiveDay({
                          day,
                          weekIdx,
                          totalWeeks: weeks.length,
                        })
                      }
                      onMouseLeave={() => setActiveDay(null)}
                      onFocus={() =>
                        setActiveDay({
                          day,
                          weekIdx,
                          totalWeeks: weeks.length,
                        })
                      }
                      onBlur={() => setActiveDay(null)}
                      onClick={() =>
                        setActiveDay({
                          day,
                          weekIdx,
                          totalWeeks: weeks.length,
                        })
                      }
                      aria-label={`${formatContributionCount(day.count)} on ${formatGitHubDate(day.date)}`}
                      className={cn(
                        "block h-[10px] w-[10px] border transition-transform duration-150 sm:h-[11px] sm:w-[11px] lg:h-[12px] lg:w-[12px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border",
                        LEVEL_CLASSES[day.level],
                        isSelected && "scale-125 ring-1 ring-border z-10"
                      )}
                    />

                    {/* Hover / Focus Tooltip */}
                    {isSelected ? (
                      <div
                        role="tooltip"
                        className={cn(
                          "pointer-events-none absolute bottom-[calc(100%+6px)] z-30 w-max border-[2px] border-border bg-card px-2 py-1 font-mono text-[10px] font-bold text-foreground shadow-[2px_2px_0_0_var(--shadow)]",
                          alignLeft
                            ? "left-0"
                            : alignRight
                              ? "right-0"
                              : "left-1/2 -translate-x-1/2"
                        )}
                      >
                        <span>{formatContributionCount(day.count)}</span>
                        <span className="text-foreground/65">
                          {" "}
                          on {formatGitHubDate(day.date)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Live readout bar (helpful for keyboard & touch exploration) */}
      <div className="mt-2 flex min-h-5 items-center justify-between font-mono text-[10px] text-foreground/70">
        <span>
          {activeDay
            ? `${formatContributionCount(activeDay.day.count)} on ${formatGitHubDate(activeDay.day.date)}`
            : "Hover or focus a square to inspect daily contributions."}
        </span>
      </div>
    </motion.div>
  );
}

