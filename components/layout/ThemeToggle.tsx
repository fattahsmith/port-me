"use client";

import type React from "react";
import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  const reduceMotion = useReducedMotion();
  const isTransitioningRef = useRef(false);
  const isDark = isClient && resolvedTheme === "dark";
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const toggle = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioningRef.current) return;

    const nextIsDark = !isDark;
    const nextTheme = nextIsDark ? "dark" : "light";
    const doc = document as DocumentWithViewTransition;

    const prefersReduced =
      shouldReduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Graceful fallback when View Transitions are unsupported or reduced motion is preferred
    if (!doc.startViewTransition || prefersReduced) {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    isTransitioningRef.current = true;
    root.classList.add("theme-switching");

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        root.classList.toggle("dark", nextIsDark);
        root.style.colorScheme = nextTheme;
      });

      await transition.ready;

      await root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1000,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      ).finished;

      await transition.finished;
    } catch {
      // Ensure theme still switches cleanly if a transition is skipped or aborted
      setTheme(nextTheme);
    } finally {
      root.classList.remove("theme-switching");
      isTransitioningRef.current = false;
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "group/theme theme-transition flex h-11 w-11 shrink-0 items-center justify-center brutal-border bg-card focus-brutal hover:bg-lime/30",
        className
      )}
      aria-label={
        isClient
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle theme"
      }
    >
      <span
        className={cn(
          "relative flex h-5 w-5 items-center justify-center",
          !shouldReduceMotion &&
            "transition-transform duration-200 group-hover/theme:rotate-12 group-hover/theme:scale-105"
        )}
      >
        <Sun
          className={cn(
            "absolute h-5 w-5",
            !shouldReduceMotion && "transition-all duration-300",
            !isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          )}
          aria-hidden
        />
        <Moon
          className={cn(
            "absolute h-5 w-5",
            !shouldReduceMotion && "transition-all duration-300",
            isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
          )}
          aria-hidden
        />
      </span>
    </button>
  );
}
