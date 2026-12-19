import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import type { MediaId } from "@/lib/media";
import { epic, equipment, projectCycle } from "@/lib/site";
import { Button, Container, CtaBand, Eyebrow, HseBand, PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "How we work",
  description: "Danube Energy's four-stage EPIC delivery methodology, six-step project cycle and equipment capability.",
};

export default function HowWeWork() {
  return (
    <>
      <PageHero media="how-hero"
        crumbs={[{ label: "Home", href: "/" }, { label: "How we work" }]} eyebrow="How we work"
        title="From design to handover"
        lede="Four EPIC stages, one quality and HSSE framework, and the equipment and people to deliver across onshore, swamp and offshore sites.">
        <Button href="/contact/?type=proposal" arrow>Request a Proposal</Button>
      </PageHero>

      <section className="bg-forest py-20 sm:py-24">
        <Container>
          <SectionHeader light eyebrow="EPIC delivery methodology" title="Four stages, one accountable team" />
          <ol className="mt-12 grid overflow-hidden rounded-lg border border-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {epic.map((s) => (
              <li key={s.letter} className="border-cream/10 max-lg:border-b sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[4/3]"><Photo id={`epic-${s.name.toLowerCase()}` as MediaId} fill compact sizes="(min-width: 1024px) 25vw, 50vw" /></div>
                <div className="p-6 sm:p-7">
                <span className="font-display text-5xl font-bold text-amber sm:text-6xl">{s.letter}</span>
                <h3 className="mt-4 text-xl font-semibold text-cream">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-md bg-forest-soft px-5 py-3 text-sm text-sand">HSSE, QA/QC and project controls apply at every stage.</p>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Project leadership</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">How we run projects</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">Our project leadership follows a disciplined six-step cycle.</p>
            <ol className="mt-8 grid gap-3">
              {projectCycle.map((c, i) => (
                <li key={c} className="flex min-h-14 items-center gap-4 rounded-md border border-line bg-white px-5 font-semibold">
                  <span className="text-sm text-amber">{String(i + 1).padStart(2, "0")}</span>{c}
                </li>
              ))}
            </ol>
          </div>
          <figure className="relative aspect-[4/5] overflow-hidden rounded-lg border-4 border-forest shadow-lg">
            <Photo id="how-cycle" fill />
          </figure>
        </Container>
      </section>

      <section className="border-y border-line bg-linen py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="Technology, equipment & workshop" title="Equipped to mobilise fast"
            lede="Modern, fit-for-purpose equipment and workshop capability keep mobilisation fast and response time short across onshore, swamp and offshore sites." />
          <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {([["eq-heavy", "Heavy lifting and earthworks"], ["eq-marine", "Swamp and marine access"], ["eq-subsea", "Subsea"], ["eq-workshop", "Workshop"]] as [MediaId, string][]).map(([id, label]) => (
              <li key={id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-square"><Photo id={id} fill compact sizes="(min-width: 1024px) 25vw, 50vw" /></div>
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 overflow-hidden rounded-lg border border-line bg-white">
            <div className="hidden grid-cols-[1fr_1.4fr_1.2fr] gap-6 bg-forest px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-sand md:grid">
              <span>Capability area</span><span>Equipment and tools</span><span>Supports</span>
            </div>
            <ul className="divide-y divide-line">
              {equipment.map(([a, b, c]) => (
                <li key={a} className="grid gap-1 px-6 py-5 text-[15px] md:grid-cols-[1fr_1.4fr_1.2fr] md:gap-6">
                  <span className="font-semibold">{a}</span>
                  <span className="text-muted"><span className="font-medium text-ink md:hidden">Equipment: </span>{b}</span>
                  <span className="text-muted"><span className="font-medium text-ink md:hidden">Supports: </span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-sm text-muted">Our preventive and predictive maintenance programme keeps equipment availability high. Equipment availability and suitability are subject to project requirements and confirmation at the time of engagement.</p>
        </Container>
      </section>

      <HseBand />
      <CtaBand />
    </>
  );
}
