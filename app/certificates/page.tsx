import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { certificates } from "@/data/certificates";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { Button } from "@/components/ui/Button";
import { Award } from "lucide-react";

export const metadata = {
  title: "All Certificates | Fattah.dev",
  description:
    "Full collection of professional certifications, internship credentials, bootcamp completions, and competition achievements.",
};

export default function CertificatesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 border-b-[2.5px] border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">

          {/* Header */}
          <div className="mb-10 border-b-[2.5px] border-border pb-8 md:mb-12 md:pb-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-purple">
                CREDENTIALS / ALL
              </p>
              <div className="inline-flex items-center gap-2 border-[2px] border-border bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#111111] shadow-[2px_2px_0_0_var(--shadow)]">
                <Award className="h-3 w-3" aria-hidden="true" />
                <span>{String(certificates.length).padStart(2, "0")} TOTAL</span>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:items-end">
              <h1 className="text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:col-span-7 lg:text-6xl">
                All Certificates.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-foreground/80 md:text-base lg:col-span-5">
                Every credential, completion, and competition achievement — the
                full archive.
              </p>
            </div>

            <div className="mt-6">
              <Button href="/#certificates" variant="lime">
                ↖ BACK TO PORTFOLIO
              </Button>
            </div>
          </div>

          {/* Full grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                index={index}
                variant="grid"
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
