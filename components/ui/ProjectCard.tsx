"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project, ProjectCategory } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type CardVariant = "featured" | "large" | "compact";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  variant?: CardVariant;
  index?: number;
  staggerIndex?: number;
  className?: string;
};

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const categoryAccentMap: Record<ProjectCategory, string> = {
  FRONTEND: "bg-lime text-[#111111]",
  "UI/UX DESIGN": "bg-pink text-[#111111]",
  "FULL-STACK": "bg-purple text-white",
};

const cardBorderAccentMap: Record<ProjectCategory, string> = {
  FRONTEND: "hover:border-purple focus-within:border-purple",
  "UI/UX DESIGN": "hover:border-purple focus-within:border-purple",
  "FULL-STACK":
    "hover:border-purple focus-within:border-purple dark:hover:border-lime dark:focus-within:border-lime",
};

export function ProjectCard({
  project,
  featured = false,
  variant = featured ? "featured" : "compact",
  index,
  staggerIndex = 0,
  className,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const isFeatured = featured || variant === "featured";
  const isLarge = variant === "large";
  const displayNumber =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;
  const hasCaseStudy = Boolean(
    project.caseStudy?.sections && project.caseStudy.sections.length > 0
  );

  const entranceDelay = isFeatured
    ? 0.08
    : Math.min(0.06 + staggerIndex * 0.06, 0.3);

  const coverContent = (
    <>
      <motion.div
        className="relative h-full w-full"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.06 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.52,
          delay: entranceDelay * 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          src={project.cover}
          alt={`${project.title} project preview`}
          fill
          priority={isFeatured}
          className={cn(
            "object-cover transition-transform duration-300 ease-out",
            !shouldReduceMotion && "group-hover:scale-[1.045]"
          )}
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 58vw"
              : isLarge
                ? "(max-width: 768px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, 42vw"
          }
        />
      </motion.div>

      {/* Editorial Top-Left Index / Featured Tag */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2">
        {isFeatured ? (
          <span className="border-[2px] border-border bg-lime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
            FEATURED // {displayNumber ?? "01"}
          </span>
        ) : displayNumber ? (
          <span className="border-[2px] border-border bg-card px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground shadow-[2px_2px_0_0_var(--shadow)]">
            {displayNumber}
          </span>
        ) : null}
      </div>

      {/* Subtle Hover "VIEW PROJECT" Badge (Desktop/pointer devices; essential buttons remain always visible) */}
      {hasCaseStudy ? (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-3 right-3 z-10 hidden sm:inline-flex items-center gap-1.5 border-[2px] border-border bg-card/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-foreground shadow-[2px_2px_0_0_var(--shadow)] transition-all duration-250 ease-out",
            "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
          )}
        >
          <span>VIEW PROJECT</span>
          <span
            className={cn(
              "inline-block transition-transform duration-250 ease-out",
              !shouldReduceMotion &&
                "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            )}
          >
            ↗
          </span>
        </div>
      ) : null}
    </>
  );

  return (
    <motion.article
      layout
      className={cn(
        "theme-transition brutal-border brutal-shadow group flex h-full flex-col overflow-hidden bg-card",
        "transition-[transform,box-shadow,border-color] duration-250 ease-out",
        cardBorderAccentMap[project.category],
        !shouldReduceMotion &&
          "hover:-translate-y-[5px] hover:shadow-[6px_6px_0_0_var(--shadow)] focus-within:-translate-y-[5px] focus-within:shadow-[6px_6px_0_0_var(--shadow)]",
        isFeatured && "lg:grid lg:grid-cols-12",
        className
      )}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.42,
        delay: entranceDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Visual Cover Frame */}
      {hasCaseStudy ? (
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View project case study: ${project.title}`}
          className={cn(
            "relative block overflow-hidden border-b-[2.5px] border-border grid-paper focus-brutal",
            isFeatured
              ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] lg:border-b-0 lg:border-r-[2.5px]"
              : isLarge
                ? "aspect-[16/9]"
                : "aspect-[16/10]"
          )}
        >
          {coverContent}
        </Link>
      ) : (
        <div
          className={cn(
            "relative overflow-hidden border-b-[2.5px] border-border grid-paper",
            isFeatured
              ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] lg:border-b-0 lg:border-r-[2.5px]"
              : isLarge
                ? "aspect-[16/9]"
                : "aspect-[16/10]"
          )}
        >
          {coverContent}
        </div>
      )}

      {/* Editorial Content Panel */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between",
          isFeatured
            ? "p-6 md:p-8 lg:col-span-5 lg:p-10"
            : isLarge
              ? "p-6 md:p-7"
              : "p-5 md:p-6"
        )}
      >
        <div>
          {/* Category + Role/Year Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={cn(
                "border-[2px] border-border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider",
                categoryAccentMap[project.category]
              )}
            >
              {project.category}
            </span>

            {project.projectYear || project.role ? (
              <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/65">
                {[project.role, project.projectYear].filter(Boolean).join(" · ")}
              </span>
            ) : null}
          </div>

          <h3
            className={cn(
              "mt-4 font-bold uppercase tracking-tight transition-colors duration-200",
              isFeatured
                ? "text-2xl leading-[1.08] md:text-3xl lg:text-[2rem]"
                : isLarge
                  ? "text-xl leading-snug md:text-2xl"
                  : "text-lg leading-snug md:text-xl"
            )}
          >
            {project.title}
          </h3>

          <p
            className={cn(
              "mt-3 leading-relaxed text-foreground/85",
              isFeatured ? "text-sm md:text-base" : "text-sm"
            )}
          >
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border-[2px] border-border bg-background px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Preserved Action Buttons with Directional Arrow Micro-Interactions */}
        <div className="mt-6 flex flex-wrap gap-3 border-t-[2px] border-border/15 pt-5">
          {hasCaseStudy ? (
            <Button
              href={`/projects/${project.slug}`}
              variant="dark"
              className="group/btn transition-all duration-200"
            >
              <span>CASE STUDY</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  !shouldReduceMotion &&
                    "group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                )}
              >
                →
              </span>
            </Button>
          ) : (
            <span className="inline-flex min-h-11 items-center border-[2.5px] border-dashed border-border px-4 font-mono text-[10px] uppercase text-foreground/60">
              Case study coming soon
            </span>
          )}
          {project.liveDemoUrl ? (
            <Button
              href={project.liveDemoUrl}
              external
              variant="lime"
              className="group/btn transition-all duration-200"
            >
              <span>LIVE DEMO</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  !shouldReduceMotion &&
                    "group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                )}
              >
                ↗
              </span>
            </Button>
          ) : project.prototypeUrl ? (
            <Button
              href={project.prototypeUrl}
              external
              variant="purple"
              className="group/btn transition-all duration-200"
            >
              <span>PROTOTYPE</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  !shouldReduceMotion &&
                    "group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                )}
              >
                ↗
              </span>
            </Button>
          ) : (
            <span className="inline-flex min-h-11 items-center bg-pink/40 px-4 font-mono text-[10px] font-bold uppercase tracking-wide">
              DEMO COMING SOON
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
