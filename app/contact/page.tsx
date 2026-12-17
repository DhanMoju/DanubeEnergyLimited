import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Container, Eyebrow, SisterBand } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a proposal or prequalification documents from Danube Energy Limited, Warri, Delta State.",
};

const next = [
  { h: "We review your scope", t: "Our team reads the requirement and matches it to the right discipline leads." },
  { h: "We ask scoping questions", t: "Where anything is unclear, such as site conditions or specifications, we come back to you first." },
  { h: "You get a clear proposal", t: "A practical proposal with the approach, resources and assumptions set out." },
];

export default function Contact() {
  return (
    <>
      <section className="bg-cream pb-20 pt-10 sm:pb-24">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li><Link href="/" className="hover:text-ink">Home</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight className="size-3.5" aria-hidden /><span className="text-ink" aria-current="page">Contact</span></li>
            </ol>
          </nav>
          <div className="mt-10 max-w-3xl">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl">Let&apos;s move your project forward</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">Share the scope, location and timing of your project. Our team will come back to you with a clear, practical proposal.</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <ContactForm />
            <aside className="space-y-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Photo id="contact-office" fill sizes="(min-width: 1024px) 33vw, 100vw" /></div>
              <div className="rounded-lg bg-forest p-7 text-cream">
                <h2 className="text-xl font-semibold">Head office</h2>
                <div className="mt-5 space-y-4 text-sm">
                  <p className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />{site.address}</p>
                  <p className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /><a href={site.phoneHref} className="hover:underline">{site.phoneIntl}</a></p>
                  <p className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /><a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a></p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-amber px-4 text-sm font-semibold text-forest-deep"><Phone className="size-4" aria-hidden />Call now</a>
                  <a href={site.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-sand/40 px-4 text-sm font-semibold"><Navigation className="size-4" aria-hidden />Get directions<span className="sr-only">(opens in a new tab)</span></a>
                </div>
              </div>
              <div className="rounded-lg border border-line bg-white p-7">
                <h2 className="text-lg font-semibold">Credentials</h2>
                <p className="mt-2 text-sm text-muted">Danube Energy Limited · RC {site.rc}</p>
                <p className="text-sm text-muted">ISO 9001:2015 · ISO 28001:2007</p>
                <p className="mt-3 text-sm">Choose <span className="font-semibold">Prequalification documents</span> to request copies of registrations and certificates.</p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-linen py-20">
        <Container>
          <Eyebrow>What happens next</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold">From enquiry to proposal</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {next.map((s, i) => (
              <li key={s.h} className="rounded-lg border border-line bg-white p-7">
                <span className="text-sm font-semibold text-amber">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.t}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <SisterBand />
    </>
  );
}
