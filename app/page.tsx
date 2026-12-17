import { epic, values } from "@/lib/site";
import { HeroPhoto, Photo } from "@/components/Photo";
import type { MediaId } from "@/lib/media";
import { Button, Container, CredentialsBand, CtaBand, Eyebrow, HseBand, SectionHeader, SisterBand } from "@/components/ui";
import { DisciplinesPanel } from "@/components/DisciplinesPanel";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-forest">
        <HeroPhoto id="home-hero" />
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

      {/* Intro with photo collage */}
      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-lg"><Photo id="home-intro-team" fill sizes="(min-width: 1024px) 40vw, 80vw" /></div>
            <div className="absolute -bottom-8 right-0 aspect-square w-[52%] overflow-hidden rounded-lg border-8 border-cream shadow-xl"><Photo id="home-intro-detail" fill compact sizes="(min-width: 1024px) 25vw, 50vw" /></div>
          </div>
          <div className="pt-8 lg:pt-0">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">End-to-end EPIC solutions, delivered with speed, precision and innovation</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">Danube Energy Limited is a fully integrated Engineering, Procurement, Installation and Commissioning company serving International Oil Companies, National Oil Companies and key stakeholders across Nigeria&apos;s energy sector.</p>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">Whether the scope is a flowline in the swamp, a facility upgrade onshore or marine support offshore, our teams bring the right people, equipment and technical approach to each assignment.</p>
            <div className="mt-8"><Button href="/about/" variant="outlineDark" arrow>About Danube Energy</Button></div>
          </div>
        </Container>
      </section>

      {/* Environments */}
      <section className="bg-forest-deep py-20 sm:py-24">
        <Container>
          <SectionHeader light eyebrow="Where we work" title="Onshore, swamp and offshore" lede="Our teams, equipment and logistics are set up for every operating environment in Nigeria's oil and gas regions." />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {([["env-onshore", "Onshore", "Facility upgrades, civil works, pipelines and plant maintenance."],
               ["env-swamp", "Swamp", "Flowlines, dredging and logistics through creeks and mangrove terrain."],
               ["env-offshore", "Offshore", "Marine logistics, well intervention and subsea support."]] as [MediaId, string, string][]).map(([id, h, t]) => (
              <li key={h} className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg p-7">
                <Photo id={id} fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-20 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-transparent" aria-hidden />
                <h3 className="text-2xl font-semibold text-cream">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/85">{t}</p>
              </li>
            ))}
          </ul>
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
              <li key={s.letter} className="border-cream/10 max-lg:border-b sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
                <div className="relative aspect-[4/3] overflow-hidden"><Photo id={`epic-${s.name.toLowerCase()}` as MediaId} fill compact sizes="(min-width: 1024px) 25vw, 50vw" /></div>
                <div className="p-7">
                <span className="font-display text-6xl font-bold text-amber">{s.letter}</span>
                <h3 className="mt-4 text-xl font-semibold text-cream">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/75">{s.text}</p>
                </div>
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
