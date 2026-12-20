"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { FolderSearch } from "lucide-react";
import {
  projectFilters,
  projects,
  viewAllProjectsUrl,
  type ProjectFilter,
} from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function getEditorialSlot(idx: number, total: number) {
  const isLastOdd = idx === total - 1 && total % 2 === 1;
  if (isLastOdd) {
    return {
      colClass: "col-span-12",
      variant: "large" as const,
    };
  }

  const row = Math.floor(idx / 2);
  const posInRow = idx % 2;

  if (row % 3 === 0) {
    return posInRow === 0
      ? { colClass: "col-span-12 md:col-span-6 lg:col-span-7", variant: "large" as const }
      : { colClass: "col-span-12 md:col-span-6 lg:col-span-5", variant: "compact" as const };
  }

  if (row % 3 === 1) {
    return posInRow === 0
      ? { colClass: "col-span-12 md:col-span-6 lg:col-span-5", variant: "compact" as const }
      : { colClass: "col-span-12 md:col-span-6 lg:col-span-7", variant: "large" as const };
  }

  return {
    colClass: "col-span-12 md:col-span-6",
    variant: "compact" as const,
  };
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("ALL PROJECTS");
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const hasExplicitFeatured = useMemo(
    () => projects.some((p) => p.featured),
    []
  );
  const featured = useMemo(
    () => projects.find((p) => p.featured) ?? projects[0],
    []
  );

  const rest = useMemo(() => {
    return hasExplicitFeatured
      ? projects.filter((p) => !p.featured)
      : projects.filter((p) => p.id !== featured?.id);
  }, [hasExplicitFeatured, featured]);

  const filtered = useMemo(() => {
    if (filter === "ALL PROJECTS") return rest;
    return rest.filter((p) => p.category === filter);
  }, [filter, rest]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectFilter, number> = {
      "ALL PROJECTS": rest.length + (featured ? 1 : 0),
      "UI/UX DESIGN": rest.filter((p) => p.category === "UI/UX DESIGN").length,
      FRONTEND: rest.filter((p) => p.category === "FRONTEND").length,
      "FULL-STACK": rest.filter((p) => p.category === "FULL-STACK").length,
    };
    return counts;
  }, [rest, featured]);

  const showFeatured = filter === "ALL PROJECTS" && Boolean(featured);
  const visibleCount = filtered.length + (showFeatured ? 1 : 0);

  return (
    <section
      id="projects"
      className="scroll-mt-[5.5rem] overflow-x-clip border-b-[2.5px] border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* 1. Section Heading (Reveals First) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 border-b-[2.5px] border-border pb-8 md:mb-12 md:pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-purple">
              03 / SELECTED WORK
            </p>
            <div className="inline-flex items-center gap-2 border-[2px] border-border bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
              <span>{String(projects.length).padStart(2, "0")}</span>
              <span>TOTAL PROJECTS</span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:items-end">
            <h2 className="text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl">
              Things I&apos;ve Built.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-foreground/80 md:text-base lg:col-span-5">
              A curated editorial gallery of web applications, product interfaces,
              and interactive prototypes crafted for clarity and real-world use.
            </p>
          </div>
        </motion.div>

        {/* Category Filter Bar + Sliding Active Indicator + Dynamic Counts */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.35,
            delay: 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <LayoutGroup id="project-filter-tabs">
            <div
              className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="group"
              aria-label="Filter projects by category"
            >
              {projectFilters.map((item) => {
                const isActive = filter === item;
                const count = categoryCounts[item];

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "relative inline-flex min-h-11 shrink-0 items-center gap-2 overflow-hidden border-[2.5px] border-border px-3.5 sm:px-4 font-mono text-[10px] font-bold uppercase tracking-wide transition-all duration-200 focus-brutal cursor-pointer",
                      isActive
                        ? "text-white brutal-shadow-sm"
                        : "bg-card text-foreground hover:bg-lime/45"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="projects-active-filter"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="pointer-events-none absolute inset-0 bg-purple"
                        aria-hidden="true"
                      />
                    ) : null}

                    <span className="relative z-10">{item}</span>
                    <span
                      className={cn(
                        "relative z-10 border px-1.5 py-0.5 text-[9px] leading-none transition-colors duration-200",
                        isActive
                          ? "border-white/40 bg-white/15 text-white"
                          : "border-border/35 bg-background text-foreground/75"
                      )}
                    >
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p
            aria-live="polite"
            className="font-mono text-[10px] uppercase tracking-widest text-foreground/65"
          >
            Showing {String(visibleCount).padStart(2, "0")} of{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
        </motion.div>

        {/* Editorial Gallery Stack with Smooth Layout Transitions */}
        <LayoutGroup id="project-gallery-grid">
          <motion.div layout className="space-y-8 md:space-y-10">
            {/* 2. Featured Project Showcase (Visible under ALL PROJECTS) */}
            <AnimatePresence mode="popLayout">
              {showFeatured && featured ? (
                <motion.div
                  key={featured.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard
                    project={featured}
                    featured
                    variant="featured"
                    index={0}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* 3. Asymmetric Editorial Grid */}
            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={filter}
                  layout
                  className="grid grid-cols-12 gap-6 md:gap-7"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {filtered.map((project, idx) => {
                    const slot = getEditorialSlot(idx, filtered.length);
                    const displayIndex = showFeatured ? idx + 1 : idx;

                    return (
                      <motion.div
                        key={project.id}
                        layout
                        className={slot.colClass}
                      >
                        <ProjectCard
                          project={project}
                          variant={slot.variant}
                          index={displayIndex}
                          staggerIndex={idx}
                        />
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  layout
                  className="theme-transition brutal-border brutal-shadow bg-card p-10 text-center"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center brutal-border bg-lime text-[#111111]">
                    <FolderSearch className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-mono text-sm font-bold uppercase tracking-widest">
                    No matching projects in {filter}
                  </p>
                  <p className="mt-2 text-sm text-foreground/75">
                    Try another category or reset to view all available work.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilter("ALL PROJECTS")}
                    className="mt-6 inline-flex min-h-11 items-center border-[2.5px] border-border bg-purple px-5 font-mono text-[10px] font-bold uppercase tracking-wider text-white brutal-shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-brutal cursor-pointer"
                  >
                    SHOW ALL PROJECTS →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {viewAllProjectsUrl ? (
          <div className="mt-10">
            <Button href={viewAllProjectsUrl} external variant="outline">
              VIEW ALL PROJECTS ↗
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
