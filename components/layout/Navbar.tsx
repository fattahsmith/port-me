"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Certificates", href: "/#certificates" },
  { label: "GitHub", href: "/#github" },
];

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("#home");
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);
  const onHome = pathname === "/";

  // Smart sticky state (shadow + compact height past hero threshold)
  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setCompact(y > 140);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateScrollState();
      });
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-aware active section indicator (handles varied section heights reliably)
  useEffect(() => {
    if (!onHome) return;

    const sectionIds = navLinks.map((l) => l.href.replace("/#", ""));
    let rafId = 0;

    const detectActiveSection = () => {
      const anchorY = 140;
      let current = `#${sectionIds[0]}`;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = `#${id}`;
        }
      }

      // If user reached the bottom of the page, highlight the last tracked nav section if visible
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const lastEl = document.getElementById(sectionIds[sectionIds.length - 1]);
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight) {
          current = `#${sectionIds[sectionIds.length - 1]}`;
        }
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        detectActiveSection();
      });
    };

    detectActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [onHome]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);
  const logoHref = onHome ? "#home" : "/#home";

  // Separate `</>` mark from brand text while preserving profile.site.logo as source of truth
  const hasCodePrefix = profile.site.logo.startsWith("</> ");
  const logoPrefix = hasCodePrefix ? "</>" : "";
  const logoText = hasCodePrefix
    ? profile.site.logo.slice(4)
    : profile.site.logo;

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        "theme-transition sticky top-0 z-50 border-b-[2.5px] border-border bg-background",
        scrolled && "bg-background/95 nav-scroll-shadow"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-stretch justify-between gap-2 px-4 md:gap-4 md:px-6">
        {/* Interactive Logo */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.38, delay: 0.05, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex items-stretch"
        >
          <Link
            href={logoHref}
            onClick={() => {
              closeMenu();
              if (onHome) setActive("#home");
            }}
            className={cn(
              "group/logo flex items-center gap-1.5 bg-lime px-3 font-mono text-xs font-bold uppercase tracking-wide brutal-border border-y-0 border-l-0 text-foreground md:px-4 md:text-sm focus-brutal transition-all duration-200",
              compact ? "min-h-[2.85rem]" : "min-h-[3.25rem]",
              !shouldReduceMotion &&
                "hover:scale-[1.02] hover:shadow-[3px_3px_0_0_var(--shadow)]"
            )}
          >
            {logoPrefix ? (
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  !shouldReduceMotion && "group-hover/logo:-rotate-12"
                )}
              >
                {logoPrefix}
              </span>
            ) : null}
            <span>{logoText}</span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-stretch lg:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link, idx) => {
            const hash = link.href.replace("/", "");
            const isActive = onHome && active === hash;

            return (
              <motion.div
                key={link.href}
                initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.3,
                        delay: 0.08 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className="flex items-stretch"
              >
                <Link
                  href={link.href}
                  onClick={() => {
                    if (onHome) setActive(hash);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group/nav theme-transition relative flex items-center border-l-[2.5px] border-border px-4 text-xs font-bold uppercase tracking-wide focus-brutal transition-colors duration-200",
                    !isActive && "hover:bg-lime/40"
                  )}
                >
                  {/* Sliding Active Background Indicator */}
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="pointer-events-none absolute inset-0 bg-pink/30"
                      aria-hidden="true"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "relative z-10 inline-block transition-transform duration-200",
                      !shouldReduceMotion && "group-hover/nav:-translate-y-[1px]"
                    )}
                  >
                    {link.label}
                  </span>

                  {/* Left-to-Right Hover Underline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 z-10 h-[2.5px] w-full origin-left scale-x-0 bg-border transition-transform duration-200 ease-out group-hover/nav:scale-x-100"
                  />
                </Link>
              </motion.div>
            );
          })}

          {/* Theme Toggle & LET'S TALK CTA (animate last) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.34, delay: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex items-center gap-2 border-l-[2.5px] border-border px-3 py-1"
          >
            <ThemeToggle />
            <Button
              href="/#contact"
              variant="purple"
              className={cn(
                "group/cta text-[11px] transition-all duration-200",
                !shouldReduceMotion &&
                  "hover:-translate-y-0.5 hover:translate-x-0 hover:shadow-[5px_5px_0_0_var(--shadow)]"
              )}
            >
              <span>LET&apos;S TALK</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block transition-transform duration-200",
                  !shouldReduceMotion &&
                    "group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                )}
              >
                ↗
              </span>
            </Button>
          </motion.div>
        </nav>

        {/* Mobile & Tablet Controls */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.34, delay: 0.14, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex items-center gap-2 py-1 lg:hidden"
        >
          <ThemeToggle />
          <Button
            href="/#contact"
            variant="purple"
            className="group/cta hidden text-[10px] sm:inline-flex"
          >
            <span>TALK</span>
            <span
              aria-hidden="true"
              className={cn(
                "inline-block transition-transform duration-200",
                !shouldReduceMotion &&
                  "group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              )}
            >
              ↗
            </span>
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center brutal-border bg-card focus-brutal transition-transform duration-200 hover:bg-lime/30 active:scale-95"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="theme-transition overflow-hidden border-t-[2.5px] border-border bg-background lg:hidden"
          >
            <div className="flex flex-col p-4">
              {navLinks.map((link, idx) => {
                const hash = link.href.replace("/", "");
                const isActive = onHome && active === hash;

                return (
                  <motion.div
                    key={link.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.2, delay: idx * 0.03 }
                    }
                  >
                    <Link
                      href={link.href}
                      onClick={() => {
                        closeMenu();
                        if (onHome) setActive(hash);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between border-b-[2px] border-border px-2 py-3 text-sm font-bold uppercase tracking-wide focus-brutal transition-colors duration-200",
                        isActive
                          ? "bg-pink/25 text-purple"
                          : "hover:bg-lime/30"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span
                          className="h-2 w-2 bg-purple brutal-border"
                          aria-hidden="true"
                        />
                      ) : null}
                    </Link>
                  </motion.div>
                );
              })}

              <Link
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-11 items-center px-2 py-3 text-sm font-bold uppercase tracking-wide focus-brutal transition-colors duration-200 hover:bg-lime/30"
              >
                GitHub Profile ↗
              </Link>

              <Button
                href="/#contact"
                variant="purple"
                className="group/cta mt-4 w-full"
                onClick={closeMenu}
              >
                <span>LET&apos;S TALK</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block transition-transform duration-200",
                    !shouldReduceMotion &&
                      "group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  )}
                >
                  ↗
                </span>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
