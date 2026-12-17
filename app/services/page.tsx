import type { Metadata } from "next";
import { groups, services } from "@/lib/site";
import { Button, Container, CtaBand, HseBand, NotSureCard, PageHero, SectionHeader, ServiceCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Twelve EPIC engineering disciplines from Danube Energy: logistics, dredging, civil, mechanical, E&I, pipelines, fabrication, asset integrity, well intervention, rental, procurement and consultancy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero image="/images/pipeline-works.jpg" imageAlt="Technicians aligning a yellow pipeline section in a hydraulic clamp"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} eyebrow="Services"
        title="Twelve disciplines, one accountable partner"
        lede="The right people, resources and technical approach, aligned to each project's scope, timeline, quality expectations and budget.">
        <Button href="/contact/?type=proposal" arrow>Request a Proposal</Button>
        <Button href="/contact/?type=general" variant="outlineLight">Contact</Button>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="What we do" title="Engineering services across onshore, swamp and offshore"
            lede="Each discipline can be engaged on its own or as part of a full EPIC scope." />
          <div className="mt-14 space-y-16">
            {groups.map((g) => (
              <div key={g.key} role="group" aria-labelledby={`g-${g.key}`}>
                <div className="flex flex-col gap-2 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
                  <h3 id={`g-${g.key}`} className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">{g.name}</h3>
                  <p className="max-w-xl text-sm text-muted">{g.blurb}</p>
                </div>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {services.filter((s) => s.group === g.key).map((s) => <li key={s.slug}><ServiceCard s={s} /></li>)}
                  {g.key === "supply" && <li><NotSureCard /></li>}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <HseBand />
      <CtaBand />
    </>
  );
}
