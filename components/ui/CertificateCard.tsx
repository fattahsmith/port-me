"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { X, Award, ShieldCheck } from "lucide-react";
import type { Certificate, CertificateCategory } from "@/data/certificates";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// ─── helpers ────────────────────────────────────────────────────────────────

function isPlaceholder(value?: string): boolean {
  return !value || value.startsWith("[");
}

const categoryAccent: Record<CertificateCategory, string> = {
  PROFESSIONAL: "bg-purple text-white",
  INTERNSHIP:   "bg-lime text-[#111111]",
  BOOTCAMP:     "bg-card text-foreground border-[2px] border-border",
  COMPETITION:  "bg-pink text-[#111111]",
};

const categoryLabel: Record<CertificateCategory, string> = {
  PROFESSIONAL: "PROFESSIONAL",
  INTERNSHIP:   "INTERNSHIP",
  BOOTCAMP:     "BOOTCAMP",
  COMPETITION:  "COMPETITION",
};

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

// ─── Lightbox ───────────────────────────────────────────────────────────────

function CertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: Certificate;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-foreground/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate preview: ${certificate.title}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-3xl brutal-border brutal-shadow-lg bg-card"
        initial={reduceMotion ? false : { scale: 0.95, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 8 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Lightbox header */}
        <div className="flex items-center justify-between border-b-[2.5px] border-border px-5 py-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest border-[2px] border-border",
                categoryAccent[certificate.category]
              )}
            >
              {categoryLabel[certificate.category]}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">
              {certificate.organization}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center brutal-border bg-lime focus-brutal transition-transform duration-150 hover:-translate-y-0.5"
            aria-label="Close certificate preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Certificate image */}
        <div className="relative aspect-[4/3] w-full bg-lime/10">
          <Image
            src={certificate.image!}
            alt={certificate.title}
            fill
            className="object-contain p-2"
            sizes="90vw"
            priority
          />
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-[2.5px] border-border px-5 py-3">
          <div>
            <p className="font-bold uppercase leading-snug">{certificate.title}</p>
            {!isPlaceholder(certificate.issueDate) && (
              <p className="mt-0.5 font-mono text-[10px] text-foreground/60">
                Issued {certificate.issueDate}
              </p>
            )}
          </div>
          {!isPlaceholder(certificate.verificationUrl) && certificate.verificationUrl && (
            <Button href={certificate.verificationUrl} external variant="purple" className="shrink-0">
              VERIFY ↗
            </Button>
          )}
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

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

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
          "transition-[transform,box-shadow,border-color] duration-250 ease-out",
          !shouldReduceMotion &&
            "hover:-translate-y-[4px] hover:shadow-[5px_5px_0_0_var(--shadow)]"
        )}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.42, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Thumbnail */}
        <button
          type="button"
          onClick={() => hasImage && setOpen(true)}
          disabled={!hasImage}
          className={cn(
            "relative w-full overflow-hidden border-b-[2.5px] border-border bg-lime/10 text-left focus-brutal",
            variant === "grid" ? "aspect-[4/3]" : "aspect-[16/7]",
            !hasImage && "cursor-default"
          )}
          aria-label={
            hasImage ? `Preview ${certificate.title}` : undefined
          }
        >
          {hasImage ? (
            <>
              <Image
                src={certificate.image!}
                alt={certificate.title}
                fill
                className={cn(
                  "object-cover transition-transform duration-300 ease-out",
                  !shouldReduceMotion && "group-hover:scale-[1.03]"
                )}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Hover overlay */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-250",
                  !shouldReduceMotion && "group-hover:bg-foreground/30"
                )}
              >
                <span
                  className={cn(
                    "brutal-border border-[2px] bg-lime px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] opacity-0 transition-opacity duration-250",
                    !shouldReduceMotion && "group-hover:opacity-100"
                  )}
                >
                  PREVIEW ↗
                </span>
              </div>
            </>
          ) : (
            /* Placeholder when no image */
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
              <Award
                className="h-8 w-8 text-foreground/30"
                aria-hidden="true"
              />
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

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          {/* Category + verification badge row */}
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

          {!isPlaceholder(certificate.credentialId) && certificate.credentialId && (
            <p className="mt-0.5 font-mono text-[10px] text-foreground/50">
              ID: {certificate.credentialId}
            </p>
          )}

          {/* CTA */}
          <div className="mt-auto border-t-[2px] border-border/15 pt-4">
            {hasVerify ? (
              <Button
                href={certificate.verificationUrl!}
                external
                variant="purple"
                className="text-[10px]"
              >
                VERIFY CREDENTIAL ↗
              </Button>
            ) : hasImage ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex min-h-10 items-center gap-2 border-[2.5px] border-border bg-background px-4 font-mono text-[10px] font-bold uppercase tracking-wide text-foreground transition-all duration-200 hover:bg-lime/40 focus-brutal cursor-pointer"
              >
                VIEW CERTIFICATE ↗
              </button>
            ) : (
              <span className="font-mono text-[10px] uppercase text-foreground/40">
                —
              </span>
            )}
          </div>
        </div>
      </motion.article>

      {/* Lightbox */}
      {open && hasImage && (
        <CertificateLightbox certificate={certificate} onClose={close} />
      )}
    </>
  );
}
