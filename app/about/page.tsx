import type { Metadata } from "next";
import { Building2, Globe2, Network } from "lucide-react";
import { promise, values } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { Container, CredentialsBand, CtaBand, Eyebrow, IconTile, PageHero, SectionHeader, SisterBand } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "About Danube Energy Limited: vision, mission, core values, corporate structure and project experience.",
};

export default function About() {
  return (
    <>
      <PageHero media="about-hero"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} eyebrow="About us"
        title="A fully integrated EPIC company for Nigeria's energy sector"
        lede="Technology-driven, innovation-focused and value-oriented, delivering safe, secure, quality and timely solutions from Warri, Delta State." />

      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Our purpose</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">End-to-end solutions, delivered with speed, precision and innovation</h2>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg"><Photo id="about-office" fill /></div>
          </div>
          <div className="space-y-4 text-[17px] leading-relaxed text-muted">
            <p>Danube Energy Limited is a fully integrated Engineering, Procurement, Installation and Commissioning (EPIC) company operating in Nigeria, West Africa, serving International Oil Companies, National Oil Companies and key stakeholders across the energy sector.</p>
            <p>From the first engineering study to the final handover, we work to industry best practice and in strict compliance with regulatory requirements and recognised quality and security management standards.</p>
            <p>Whether the scope is a flowline in the swamp, a facility upgrade onshore or marine support offshore, our teams bring the right people, equipment and technical approach to each assignment.</p>
          </div>
        </Container>
        <Container className="mt-16">
          <ul className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Building2, h: "Who we serve", t: "International Oil Companies, National Oil Companies and key stakeholders across the energy sector." },
              { icon: Globe2, h: "Where we work", t: "Onshore, swamp and offshore, across oil and gas, refinery and petrochemical, marine, infrastructure and power." },
              { icon: Network, h: "How we are organised", t: "Board-governed and led by the Managing Director, with project delivery, QHSE and corporate functions on clear lines of responsibility." },
            ].map((c) => (
              <li key={c.h} className="rounded-lg border border-line bg-white p-7">
                <IconTile icon={c.icon} />
                <h3 className="mt-5 text-xl font-semibold">{c.h}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.t}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-forest py-20 sm:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          {[["Our vision", "To be a leading, resourceful and reputable EPIC company providing onshore and offshore services with excellence and reliability."],
            ["Our mission", "To ensure complete customer satisfaction by delivering reliable, timely and high-quality products and services at competitive prices."]].map(([h, t]) => (
            <div key={h}>
              <Eyebrow>{h}</Eyebrow>
              <p className="mt-4 font-display text-2xl font-medium leading-snug text-cream sm:text-3xl">{t}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="Our values" title="Core values" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.name} className="bg-white p-7">
                <span className="text-sm font-semibold text-amber">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-20 text-3xl font-semibold">Our promise</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {promise.map((p) => (
              <li key={p.name} className="rounded-lg bg-linen p-7">
                <h3 className="text-xl font-semibold text-amber">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-linen py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Eyebrow>Corporate structure</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Clear lines of responsibility</h2>
            <p className="mt-4 text-lg text-muted">Governance sits with the Board of Directors. The Managing Director leads the business.</p>
            <div className="mt-8 grid gap-3">
              <div className="rounded-md border-l-4 border-amber bg-white px-5 py-4"><p className="font-semibold">Board of Directors</p><p className="text-sm text-muted">Governance and strategic direction</p></div>
              <div className="rounded-md border-l-4 border-amber bg-white px-5 py-4"><p className="font-semibold">Managing Director / CEO</p><p className="text-sm text-muted">Executive leadership</p></div>
              <div className="grid gap-3 md:grid-cols-3">
                {[["Project / Construction Manager", "EPIC delivery · welders and fitters"], ["QHSE Manager", "HSE and QA/QC supervisors"], ["Head, Finance & Administration", "Corporate management · partnerships and MoUs"]].map(([a, b]) => (
                  <div key={a} className="rounded-md border-l-4 border-moss bg-white px-5 py-4"><p className="font-semibold">{a}</p><p className="text-sm text-muted">{b}</p></div>
                ))}
              </div>
            </div>
            <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-lg"><Photo id="about-team" fill sizes="(min-width: 1024px) 55vw, 100vw" /></div>
            <p className="mt-6 text-[15px] text-muted">We work with original equipment manufacturers and global suppliers for cost-effective sourcing, reduced supply-chain risk and specification-compliant equipment on every project.</p>
          </div>
          <div className="self-start overflow-hidden rounded-lg bg-forest text-cream">
            <div className="relative aspect-[4/3]"><Photo id="about-oloma" fill sizes="(min-width: 1024px) 35vw, 100vw" /></div>
            <div className="p-8">
            <Eyebrow>Referenced project · Client: NNPC</Eyebrow>
            <h3 className="mt-4 text-3xl font-semibold">Oloma Flow Station</h3>
            <p className="mt-3 text-sand/85">Inspection of export pumps and their drivers.</p>
            <p className="mt-6 border-t border-cream/15 pt-4 text-sm text-sand/70">Discipline: Mechanical Engineering</p>
            </div>
          </div>
        </Container>
      </section>

      <CredentialsBand />
      <SisterBand />
      <CtaBand />
    </>
  );
}
