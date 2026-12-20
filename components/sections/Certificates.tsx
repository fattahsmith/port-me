"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Award } from "lucide-react";
import {
  certificates,
  getFeaturedCertificate,
  getGalleryCertificates,
} from "@/data/certificates";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const GALLERY_PREVIEW = 5; // how many gallery cards to show before "see all"

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function isPlaceholder(value?: string): boolean {
  return !value || value.startsWith("[");
}

export function Certificates() {
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const shouldReduceMotion = isClient && Boolean(reduceMotion);

  const featured = getFeaturedCertificate();
  const gallery = getGalleryCertificates().slice(0, GALLERY_PREVIEW);
  const totalCount = certificates.length;

  const hasVerify =
    Boolean(featured.verificationUrl) &&
    !isPlaceholder(featured.verificationUrl);

  return (
    <section
      id="certificates"
      className="scroll-mt-[5.5rem] overflow-x-clip border-b-[2.5px] border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* ── Section header ─────────────────────────────────────────── */}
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

        {/* ── Featured credential ────────────────────────────────────── */}
        <motion.div
          className="mb-10 md:mb-12"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={cn(
              "brutal-border brutal-shadow group grid overflow-hidden bg-card",
              "lg:grid-cols-12"
            )}
          >
            {/* Image panel */}
            <div
              className={cn(
                "relative overflow-hidden border-b-[2.5px] border-border bg-lime/10 grid-paper",
                "aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r-[2.5px]"
              )}
            >
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt={`${featured.title} certificate`}
                  fill
                  priority
                  className={cn(
                    "object-cover transition-transform duration-500 ease-out",
                    !shouldReduceMotion && "group-hover:scale-[1.03]"
                  )}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Award className="h-16 w-16 text-foreground/20" aria-hidden="true" />
                </div>
              )}

              {/* Featured label */}
              <div className="pointer-events-none absolute left-4 top-4">
                <span className="border-[2px] border-border bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
                  FEATURED CREDENTIAL
                </span>
              </div>
            </div>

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
                  <p className="mt-1.5 font-mono text-[11px] text-foreground/55">
                    Issued {featured.issueDate}
                  </p>
                )}

                {!isPlaceholder(featured.credentialId) && featured.credentialId && (
                  <p className="mt-1 font-mono text-[10px] text-foreground/50">
                    Credential ID: {featured.credentialId}
                  </p>
                )}

                {/* Decorative rule */}
                <div className="mt-6 h-[2.5px] w-12 bg-lime" aria-hidden="true" />

                <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                  Industry-recognized credential validating foundational
                  knowledge in security, compliance, and identity concepts
                  within the Microsoft ecosystem.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t-[2px] border-border/15 pt-6">
                {hasVerify ? (
                  <Button
                    href={featured.verificationUrl!}
                    external
                    variant="dark"
                  >
                    VERIFY CREDENTIAL ↗
                  </Button>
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

        {/* ── Gallery label ──────────────────────────────────────────── */}
        <motion.div
          className="mb-6 flex items-center gap-4"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/60">
            MORE CREDENTIALS
          </span>
          <div className="h-[2px] flex-1 bg-border" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">
            {gallery.length} of {totalCount - 1} shown
          </span>
        </motion.div>

        {/* ── Credential grid ────────────────────────────────────────── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((cert, idx) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={idx}
              variant="grid"
            />
          ))}
        </div>

        {/* ── See all CTA ────────────────────────────────────────────── */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            href="/certificates"
            variant="card"
            className="min-w-[min(100%,300px)]"
          >
            SEE ALL {String(totalCount).padStart(2, "0")} CERTIFICATES ↗
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
