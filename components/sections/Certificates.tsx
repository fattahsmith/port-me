"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Award, X, ZoomIn, ZoomOut, FolderSearch } from "lucide-react";
import {
  certificates,
  certificateFilters,
  getFeaturedCertificate,
  getGalleryCertificates,
  groupByYear,
  type Certificate,
  type CertificateCategory,
  type CertificateFilter,
} from "@/data/certificates";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// ─── constants ───────────────────────────────────────────────────────────────

const GALLERY_PREVIEW = 6; // cards shown in home section before "see all"

// ─── helpers ─────────────────────────────────────────────────────────────────

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function isPlaceholder(value?: string): boolean {
  return !value || value.startsWith("[");
}

const categoryAccent: Record<CertificateCategory, string> = {
  PROFESSIONAL: "bg-purple text-white",
  INTERNSHIP: "bg-lime text-[#111111]",
  BOOTCAMP: "bg-card text-foreground border-[2px] border-border",
  COMPETITION: "bg-pink text-[#111111]",
};

// ─── Shared lightbox (used by featured card) ─────────────────────────────────

function FeaturedLightbox({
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

  useEffect(() => {
    const id = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      cancelAnimationFrame(id);
      triggerRef.current?.focus();
    };
  }, [triggerRef]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "Tab") {
        const modal = closeRef.current?.closest("[role='dialog']");
        if (!modal) return;
        const focusable = Array.from(
          modal.querySelectorAll<HTMLElement>(
            "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])"
          )
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const hasVerify = Boolean(certificate.verificationUrl) && !isPlaceholder(certificate.verificationUrl);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog" aria-modal="true"
      aria-label={`Featured certificate: ${certificate.title}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 bg-foreground/70 backdrop-blur-[3px]"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose} aria-hidden="true"
      />
      <motion.div
        className="relative z-10 flex w-full max-w-3xl flex-col brutal-border brutal-shadow-lg bg-card"
        initial={reduceMotion ? false : { scale: 0.94, y: 16, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 10, opacity: 0 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-[2.5px] border-border px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest border-[2px] border-border", categoryAccent[certificate.category])}>
              {certificate.category}
            </span>
            {certificate.organization && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">{certificate.organization}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setZoomed(z => !z)}
              className="flex h-9 w-9 items-center justify-center brutal-border bg-background text-foreground focus-brutal transition-all duration-150 hover:bg-lime/40 hover:-translate-y-0.5"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}>
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
            <button ref={closeRef} type="button" onClick={onClose}
              className="flex h-9 w-9 items-center justify-center brutal-border bg-lime focus-brutal transition-all duration-150 hover:-translate-y-0.5"
              aria-label="Close certificate preview">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className={cn("relative bg-lime/8 overflow-hidden", zoomed ? "max-h-[80vh] overflow-auto" : "aspect-[4/3]")}>
          <motion.div
            className={cn("relative", zoomed ? "h-auto w-full" : "absolute inset-0")}
            animate={reduceMotion ? {} : { scale: zoomed ? 1.5 : 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={zoomed ? { transformOrigin: "top center" } : undefined}
          >
            {zoomed ? (
              <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
                <Image src={certificate.image!} alt={certificate.title} fill className="object-contain" sizes="90vw" priority />
              </div>
            ) : (
              <Image src={certificate.image!} alt={`${certificate.title} — full view`} fill className="object-contain" sizes="90vw" priority />
            )}
          </motion.div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-[2.5px] border-border px-5 py-4">
          <div className="min-w-0">
            <p className="truncate font-bold uppercase leading-snug">{certificate.title}</p>
            {!isPlaceholder(certificate.issueDate) && (
              <p className="mt-0.5 font-mono text-[10px] text-foreground/60">Issued {certificate.issueDate}</p>
            )}
          </div>
          {hasVerify && certificate.verificationUrl && (
            <Button href={certificate.verificationUrl} external variant="purple" className="shrink-0">VERIFY CREDENTIAL ↗</Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export function Certificates() {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const featured = getFeaturedCertificate();
  const allGallery = getGalleryCertificates();
  const totalCount = certificates.length;

  const hasVerify = Boolean(featured.verificationUrl) && !isPlaceholder(featured.verificationUrl);

  // Featured lightbox
  const [featuredOpen, setFeaturedOpen] = useState(false);
  const featuredTriggerRef = useRef<HTMLButtonElement>(null);
  const closeFeatured = useCallback(() => setFeaturedOpen(false), []);

  // Category filter
  const [activeFilter, setActiveFilter] = useState<CertificateFilter>("ALL");

  // Counts per filter (based on full gallery, not truncated)
  const filterCounts = useMemo(() => {
    const counts: Record<CertificateFilter, number> = {
      ALL: allGallery.length,
      PROFESSIONAL: allGallery.filter(c => c.category === "PROFESSIONAL").length,
      INTERNSHIP: allGallery.filter(c => c.category === "INTERNSHIP").length,
      COMPETITION: allGallery.filter(c => c.category === "COMPETITION").length,
      BOOTCAMP: allGallery.filter(c => c.category === "BOOTCAMP").length,
    };
    return counts;
  }, [allGallery]);

  // Filtered gallery (then sliced for home preview)
  const filteredAll = useMemo(() => {
    if (activeFilter === "ALL") return allGallery;
    return allGallery.filter(c => c.category === activeFilter);
  }, [allGallery, activeFilter]);

  const galleryPreview = filteredAll.slice(0, GALLERY_PREVIEW);

  // Year groups from the preview slice (newest year first)
  const yearGroups = useMemo(() => groupByYear(galleryPreview), [galleryPreview]);

  const hasMultipleYears = yearGroups.length > 1;

  return (
    <section
      id="certificates"
      className="scroll-mt-[5.5rem] overflow-x-clip border-b-[2.5px] border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* ── Section header ───────────────────────────────────────── */}
        <motion.div
          className="mb-10 border-b-[2.5px] border-border pb-8 md:mb-12 md:pb-10"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-purple">
              04 / CREDENTIALS
            </p>
            <div className="inline-flex items-center gap-2 border-[2px] border-border bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
              <Award className="h-3 w-3" aria-hidden="true" />
              <span>{String(totalCount).padStart(2, "0")} CREDENTIALS</span>
            </div>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:items-end">
            <h2 className="text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl">
              Proof of Progress.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-foreground/80 md:text-base lg:col-span-5">
              A collection of certifications, achievements, and learning
              milestones — each one a step in the ongoing journey.
            </p>
          </div>
        </motion.div>

        {/* ── Featured credential ──────────────────────────────────── */}
        <motion.div
          className="mb-10 md:mb-12"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={cn("brutal-border brutal-shadow group grid overflow-hidden bg-card", "lg:grid-cols-12")}>
            {/* Clickable image panel */}
            <button
              ref={featuredTriggerRef}
              type="button"
              onClick={() => featured.image && setFeaturedOpen(true)}
              disabled={!featured.image}
              aria-label={featured.image ? `Open full preview of ${featured.title}` : undefined}
              aria-haspopup={featured.image ? "dialog" : undefined}
              className={cn(
                "relative overflow-hidden border-b-[2.5px] border-border bg-lime/10 grid-paper text-left focus-brutal",
                "aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r-[2.5px]",
                featured.image ? "cursor-pointer" : "cursor-default"
              )}
            >
              {featured.image ? (
                <>
                  <Image
                    src={featured.image}
                    alt={`${featured.title} certificate`}
                    fill priority
                    className={cn("object-cover transition-transform duration-500 ease-out", !shouldReduceMotion && "group-hover:scale-[1.03]")}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div aria-hidden="true" className={cn("absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-250", !shouldReduceMotion && "group-hover:bg-foreground/30")}>
                    <span className={cn("brutal-border border-[2px] bg-lime px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111]", "translate-y-2 opacity-0 transition-all duration-250 ease-out", !shouldReduceMotion && "group-hover:translate-y-0 group-hover:opacity-100")}>
                      VIEW FULL CERTIFICATE ↗
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Award className="h-16 w-16 text-foreground/20" aria-hidden="true" />
                </div>
              )}
              <div className="pointer-events-none absolute left-4 top-4">
                <span className="border-[2px] border-border bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
                  FEATURED CREDENTIAL
                </span>
              </div>
            </button>

            {/* Content panel */}
            <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border-[2px] border-border bg-purple px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white">
                    {featured.category}
                  </span>
                  {hasVerify && (
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-purple">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      VERIFIED
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-xl font-bold uppercase leading-snug tracking-tight md:text-2xl lg:text-[1.6rem]">
                  {featured.title}
                </h3>
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-foreground/70">
                  {featured.organization}
                </p>
                {!isPlaceholder(featured.issueDate) && (
                  <p className="mt-1.5 font-mono text-[11px] text-foreground/55">Issued {featured.issueDate}</p>
                )}
                {!isPlaceholder(featured.credentialId) && featured.credentialId && (
                  <p className="mt-1 font-mono text-[10px] text-foreground/50">Credential ID: {featured.credentialId}</p>
                )}
                <div className="mt-6 h-[2.5px] w-12 bg-lime" aria-hidden="true" />
                <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                  Industry-recognized credential validating foundational knowledge in security, compliance, and identity concepts within the Microsoft ecosystem.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 border-t-[2px] border-border/15 pt-6">
                {hasVerify ? (
                  <Button href={featured.verificationUrl!} external variant="dark">VERIFY CREDENTIAL ↗</Button>
                ) : (
                  <span className="inline-flex min-h-11 items-center border-[2.5px] border-dashed border-border px-4 font-mono text-[10px] uppercase text-foreground/50">
                    Verification link pending
                  </span>
                )}
                <Link
                  href="/certificates"
                  className="inline-flex min-h-11 items-center border-[2.5px] border-border bg-background px-4 font-mono text-[10px] font-bold uppercase tracking-wide text-foreground transition-all duration-200 hover:bg-lime/40 focus-brutal"
                >
                  SEE ALL {String(totalCount).padStart(2, "0")} →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Filter bar ───────────────────────────────────────────── */}
        <motion.div
          className="mb-8"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/60">
              MORE CREDENTIALS
            </span>
            <div className="h-[2px] flex-1 bg-border" aria-hidden="true" />
          </div>

          <LayoutGroup id="cert-filters">
            <div
              className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="group"
              aria-label="Filter credentials by category"
            >
              {certificateFilters.map((f) => {
                const isActive = activeFilter === f;
                const count = filterCounts[f];
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(f)}
                    className={cn(
                      "relative inline-flex min-h-10 shrink-0 items-center gap-2 overflow-hidden border-[2.5px] border-border px-3.5 font-mono text-[10px] font-bold uppercase tracking-wide transition-all duration-200 focus-brutal cursor-pointer",
                      isActive ? "text-white brutal-shadow-sm" : "bg-card text-foreground hover:bg-lime/45"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-active-filter"
                        transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 34 }}
                        className="pointer-events-none absolute inset-0 bg-purple"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{f === "ALL" ? "ALL CATEGORIES" : f}</span>
                    <span className={cn(
                      "relative z-10 border px-1.5 py-0.5 text-[9px] leading-none transition-colors duration-200",
                      isActive ? "border-white/40 bg-white/15 text-white" : "border-border/35 bg-background text-foreground/75"
                    )}>
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>

        {/* ── Year-grouped grid with AnimatePresence transitions ───── */}
        <AnimatePresence mode="wait">
          {filteredAll.length === 0 ? (
            /* Empty state */
            <motion.div
              key="empty"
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
                No credentials in {activeFilter}
              </p>
              <p className="mt-2 text-sm text-foreground/75">
                Try another category or reset to view everything.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("ALL")}
                className="mt-6 inline-flex min-h-10 items-center border-[2.5px] border-border bg-purple px-5 font-mono text-[10px] font-bold uppercase tracking-wider text-white brutal-shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-brutal cursor-pointer"
              >
                SHOW ALL CREDENTIALS →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {hasMultipleYears ? (
                /* Timeline grouping — only when multiple years exist in the filtered set */
                <div className="space-y-10">
                  {yearGroups.map((group) => (
                    <div key={group.label}>
                      {/* Year divider */}
                      <div className="mb-5 flex items-center gap-4">
                        <span className="border-[2.5px] border-border bg-card px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground shadow-[2px_2px_0_0_var(--shadow)]">
                          {group.label}
                        </span>
                        <div className="h-[2px] flex-1 bg-border" aria-hidden="true" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">
                          {group.certificates.length} credential{group.certificates.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {group.certificates.map((cert, idx) => (
                          <CertificateCard
                            key={cert.id}
                            certificate={cert}
                            index={idx}
                            variant="grid"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Single year or single group — flat grid, no year headers */
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {galleryPreview.map((cert, idx) => (
                    <CertificateCard
                      key={cert.id}
                      certificate={cert}
                      index={idx}
                      variant="grid"
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── See all CTA ──────────────────────────────────────────── */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button href="/certificates" variant="card" className="min-w-[min(100%,300px)]">
            SEE ALL {String(totalCount).padStart(2, "0")} CERTIFICATES ↗
          </Button>
        </motion.div>
      </div>

      {/* Featured lightbox */}
      <AnimatePresence>
        {featuredOpen && featured.image && (
          <FeaturedLightbox
            key="featured-lightbox"
            certificate={featured}
            onClose={closeFeatured}
            triggerRef={featuredTriggerRef}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
