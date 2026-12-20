"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, Award, ShieldCheck, ZoomIn, ZoomOut } from "lucide-react";
import type { Certificate, CertificateCategory } from "@/data/certificates";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// ─── helpers ────────────────────────────────────────────────────────────────

function isPlaceholder(value?: string): boolean {
  return !value || value.startsWith("[");
}

const categoryAccent: Record<CertificateCategory, string> = {
  PROFESSIONAL: "bg-purple text-white",
  INTERNSHIP: "bg-lime text-[#111111]",
  BOOTCAMP: "bg-card text-foreground border-[2px] border-border",
  COMPETITION: "bg-pink text-[#111111]",
};

const categoryLabel: Record<CertificateCategory, string> = {
  PROFESSIONAL: "PROFESSIONAL",
  INTERNSHIP: "INTERNSHIP",
  BOOTCAMP: "BOOTCAMP",
  COMPETITION: "COMPETITION",
};

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

// ─── Lightbox ───────────────────────────────────────────────────────────────

function CertificateLightbox({
  certificate,
  onClose,
  triggerRef,
}: {
  certificate: Certificate;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);

  // Focus trap: move focus into modal on mount, return on unmount
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    // Small rAF to let the animation start before stealing focus
    const id = requestAnimationFrame(() => {
      closeRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(id);
      // Return focus to the element that opened the modal
      triggerRef.current?.focus();
      // Restore if triggerRef no longer in DOM (edge case)
      if (!triggerRef.current) prev?.focus();
    };
  }, [triggerRef]);

  // Keyboard: Escape closes, Tab stays trapped inside
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        // Collect all focusable elements inside the modal
        const modal = closeRef.current?.closest("[role='dialog']");
        if (!modal) return;
        const focusable = Array.from(
          modal.querySelectorAll<HTMLElement>(
            "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])"
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const hasVerify =
    Boolean(certificate.verificationUrl) &&
    !isPlaceholder(certificate.verificationUrl);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate preview: ${certificate.title}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-foreground/70 backdrop-blur-[3px]"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        className="relative z-10 flex w-full max-w-3xl flex-col brutal-border brutal-shadow-lg bg-card"
        initial={reduceMotion ? false : { scale: 0.94, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 10, opacity: 0 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-[2.5px] border-border px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest border-[2px] border-border",
                categoryAccent[certificate.category]
              )}
            >
              {categoryLabel[certificate.category]}
            </span>
            {certificate.organization && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                {certificate.organization}
              </span>
            )}
            {hasVerify && (
              <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-purple">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                VERIFIED
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom toggle */}
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="flex h-9 w-9 items-center justify-center brutal-border bg-background text-foreground focus-brutal transition-all duration-150 hover:bg-lime/40 hover:-translate-y-0.5"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
            >
              {zoomed ? (
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {/* Close */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center brutal-border bg-lime focus-brutal transition-all duration-150 hover:-translate-y-0.5"
              aria-label="Close certificate preview"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Image area */}
        <div
          className={cn(
            "relative bg-lime/8 overflow-hidden transition-all duration-350 ease-out",
            zoomed ? "max-h-[80vh] overflow-auto" : "aspect-[4/3]"
          )}
        >
          <motion.div
            className={cn(
              "relative",
              zoomed ? "h-auto w-full" : "absolute inset-0"
            )}
            animate={
              reduceMotion
                ? {}
                : { scale: zoomed ? 1.5 : 1 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={zoomed ? { transformOrigin: "top center" } : undefined}
          >
            {zoomed ? (
              // Zoomed: natural height, scrollable
              <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
                <Image
                  src={certificate.image!}
                  alt={certificate.title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>
            ) : (
              // Normal: contained in aspect box
              <Image
                src={certificate.image!}
                alt={`${certificate.title} — full view`}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-[2.5px] border-border px-5 py-4">
          <div className="min-w-0">
            <p className="truncate font-bold uppercase leading-snug">
              {certificate.title}
            </p>
            {!isPlaceholder(certificate.issueDate) && (
              <p className="mt-0.5 font-mono text-[10px] text-foreground/60">
                Issued {certificate.issueDate}
              </p>
            )}
          </div>
          {hasVerify && certificate.verificationUrl ? (
            <Button
              href={certificate.verificationUrl}
              external
              variant="purple"
              className="shrink-0"
            >
              VERIFY CREDENTIAL ↗
            </Button>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main card ───────────────────────────────────────────────────────────────

type CertificateCardProps = {
  certificate: Certificate;
  index: number;
  variant?: "grid" | "list";
};

export function CertificateCard({
  certificate,
  index,
  variant = "grid",
}: CertificateCardProps) {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);
  const [open, setOpen] = useState(false);
  // Keep a ref to the trigger so focus can return after modal closes
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const hasImage = Boolean(certificate.image);
  const hasVerify =
    Boolean(certificate.verificationUrl) &&
    !isPlaceholder(certificate.verificationUrl);

  const entranceDelay = Math.min(0.05 + index * 0.055, 0.32);

  return (
    <>
      <motion.article
        className={cn(
          "theme-transition brutal-border brutal-shadow group flex flex-col bg-card",
          // Lift + deeper shadow + border accent on hover
          "transition-[transform,box-shadow,border-color] duration-250 ease-out",
          !shouldReduceMotion &&
            "hover:-translate-y-[5px] hover:shadow-[6px_6px_0_0_var(--shadow)] hover:border-purple"
        )}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.42,
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* ── Thumbnail ─────────────────────────────────────────── */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => hasImage && setOpen(true)}
          disabled={!hasImage}
          className={cn(
            "relative w-full overflow-hidden border-b-[2.5px] border-border bg-lime/10 text-left focus-brutal",
            variant === "grid" ? "aspect-[4/3]" : "aspect-[16/7]",
            !hasImage && "cursor-default"
          )}
          aria-label={hasImage ? `Open full preview of ${certificate.title}` : undefined}
          aria-haspopup={hasImage ? "dialog" : undefined}
        >
          {hasImage ? (
            <>
              <Image
                src={certificate.image!}
                alt={`${certificate.title} — thumbnail`}
                fill
                className={cn(
                  "object-cover transition-transform duration-350 ease-out",
                  !shouldReduceMotion && "group-hover:scale-[1.04]"
                )}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Dark overlay on hover */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-250",
                  !shouldReduceMotion && "group-hover:bg-foreground/35"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "brutal-border border-[2px] bg-lime px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111]",
                    "translate-y-2 opacity-0 transition-all duration-250 ease-out",
                    !shouldReduceMotion &&
                      "group-hover:translate-y-0 group-hover:opacity-100"
                  )}
                >
                  VIEW CERTIFICATE ↗
                </span>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
              <Award className="h-8 w-8 text-foreground/30" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">
                Image pending
              </p>
            </div>
          )}

          {/* Index badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3"
          >
            <span className="border-[2px] border-border bg-card px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground shadow-[2px_2px_0_0_var(--shadow)]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </button>

        {/* ── Content ───────────────────────────────────────────── */}
        <div className="flex flex-1 flex-col p-5">
          {/* Category + verification */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest",
                categoryAccent[certificate.category]
              )}
            >
              {categoryLabel[certificate.category]}
            </span>
            {hasVerify && (
              <span
                className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-purple"
                title="Verified credential"
              >
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                VERIFIED
              </span>
            )}
          </div>

          <h3 className="mt-3 text-sm font-bold uppercase leading-snug md:text-base">
            {certificate.title}
          </h3>

          {certificate.organization && (
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wide text-foreground/70">
              {certificate.organization}
            </p>
          )}

          {!isPlaceholder(certificate.issueDate) && (
            <p className="mt-1 font-mono text-[10px] text-foreground/55">
              Issued {certificate.issueDate}
            </p>
          )}

          {!isPlaceholder(certificate.credentialId) &&
            certificate.credentialId && (
              <p className="mt-0.5 font-mono text-[10px] text-foreground/50">
                ID: {certificate.credentialId}
              </p>
            )}

          {/* ── CTA ─────────────────────────────────────────────── */}
          <div className="mt-auto border-t-[2px] border-border/15 pt-4">
            {hasVerify ? (
              <Button
                href={certificate.verificationUrl!}
                external
                variant="purple"
                className="group/btn text-[10px]"
              >
                <span>VERIFY CREDENTIAL</span>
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
            ) : hasImage ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className={cn(
                  "group/cta inline-flex min-h-10 items-center gap-2 border-[2.5px] border-border bg-background px-4",
                  "font-mono text-[10px] font-bold uppercase tracking-wide text-foreground",
                  "transition-all duration-200 hover:bg-lime/40 hover:border-purple focus-brutal cursor-pointer"
                )}
              >
                <span>VIEW CERTIFICATE</span>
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
              </button>
            ) : (
              <span className="font-mono text-[10px] uppercase text-foreground/40">
                —
              </span>
            )}
          </div>
        </div>
      </motion.article>

      {/* ── Lightbox — wrapped in AnimatePresence for exit animation ── */}
      <AnimatePresence>
        {open && hasImage && (
          <CertificateLightbox
            key="lightbox"
            certificate={certificate}
            onClose={close}
            triggerRef={triggerRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}
