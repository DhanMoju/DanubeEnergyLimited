import Image from "next/image";
import { epic, values } from "@/lib/site";
import { Button, Container, CredentialsBand, CtaBand, Eyebrow, HseBand, SectionHeader, SisterBand } from "@/components/ui";
import { DisciplinesPanel } from "@/components/DisciplinesPanel";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-forest">
        <Image src="/images/offshore-rig.jpg" alt="Offshore platform silhouetted against a red and orange sunset" fill priority sizes="100vw" className="-z-20 object-cover object-[60%_50%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/75 to-forest/30" aria-hidden />
        <Container className="py-20">
          <div className="max-w-3xl">
            <Eyebrow>Danube Energy · Partner for Progress</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-cream sm:text-6xl">
              EPIC onshore and offshore services for Nigeria&apos;s energy sector
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand/85">
              Engineering, procurement, installation and commissioning, delivered with flawless execution from the first engineering study to the final handover.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact/?type=proposal" arrow>Request a Proposal</Button>
              <Button href="/services/" variant="outlineLight">Our services</Button>
              <Button href="/contact/?type=general" variant="outlineLight">Contact</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* At a glance */}
      <section className="border-b border-line bg-cream">
        <Container className="grid grid-cols-2 gap-px py-0 lg:grid-cols-4">
          {[["12", "engineering disciplines"], ["3", "environments: onshore, swamp, offshore"], ["ISO 9001", "quality management system"], ["ISO 28001", "supply-chain security system"]].map(([k, v]) => (
            <div key={k} className="py-8 pr-4">
              <p className="font-display text-3xl font-semibold text-forest">{k}</p>
              <p className="mt-1 text-sm text-muted">{v}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* What we do */}
      <section id="services" className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="What we do" title="Twelve disciplines, one accountable partner"
            lede="Construction and installation services across multiple engineering disciplines, with resources aligned to each client's scope, timeline, quality expectations and budget."
            action={<Button href="/services/" variant="outlineDark">All services</Button>} />
          <DisciplinesPanel />
        </Container>
      </section>

      {/* EPIC */}
      <section className="bg-forest py-20 sm:py-24">
        <Container>
          <SectionHeader light eyebrow="How we deliver" title="From design to handover"
            lede="Every Danube Energy project moves through four EPIC stages under one quality and HSSE framework."
            action={<Button href="/how-we-work/" variant="outlineLight">How we work</Button>} />
          <ol className="mt-12 grid overflow-hidden rounded-lg border border-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {epic.map((s) => (
              <li key={s.letter} className="border-cream/10 p-7 max-lg:border-b sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                <span className="font-display text-6xl font-bold text-amber">{s.letter}</span>
                <h3 className="mt-4 text-xl font-semibold text-cream">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-md bg-forest-soft px-5 py-3 text-sm text-sand">HSSE, QA/QC and project controls apply at every stage.</p>
        </Container>
      </section>

      <HseBand />

      {/* Values */}
      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="Our values" title="What we stand on" lede="We do not just meet industry standards; we strive to deliver with excellence on every project." />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.name} className="bg-white p-7">
                <span className="text-sm font-semibold text-amber">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CredentialsBand />
      <SisterBand />
      <CtaBand />
    </>
  );
}
