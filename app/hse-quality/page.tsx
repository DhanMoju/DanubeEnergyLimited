import type { Metadata } from "next";
import { Leaf, Scale, ShieldCheck, Users } from "lucide-react";
import { phases } from "@/lib/site";
import { Photo } from "@/components/Photo";
import { Button, CheckList, Container, CredentialsBand, CtaBand, Eyebrow, IconTile, NumberedSteps, PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "HSE & Quality",
  description: "HSSE and risk management, quality objectives, ISO 9001:2015 and ISO 28001:2007 systems, and sustainability at Danube Energy.",
};

const sustain = [
  { icon: Leaf, name: "Environmental stewardship", text: "Shoreline protection, remediation and ecological restoration. Corrosion monitoring and cathodic protection extend asset life and reduce the risk of leaks and failures." },
  { icon: ShieldCheck, name: "Responsible operations", text: "Pipeline and civil works that account for local terrain and environmental conditions, with ISO-based systems giving documented control over quality and supply-chain security." },
  { icon: Users, name: "People and local capability", text: "A skilled workforce built through continuous training, and a commitment to building Nigerian technical capacity on every project we execute." },
  { icon: Scale, name: "Ethics and transparency", text: "We deal honestly, report transparently and hold ourselves to strong ethical principles in every business relationship." },
];

export default function HsePage() {
  return (
    <>
      <PageHero media="hse-hero"
        crumbs={[{ label: "Home", href: "/" }, { label: "HSE & Quality" }]} eyebrow="HSE & Quality"
        title="Safety built in, not added at the end"
        lede="Safety and security are built into every Danube Energy project from mobilisation to handover, under ISO-based quality and supply-chain security systems.">
        <Button href="/contact/?type=documents" arrow>Request documentation</Button>
      </PageHero>

      <section className="bg-forest py-20 sm:py-24">
        <Container>
          <SectionHeader light eyebrow="HSSE & risk management" title="A risk-based approach on every site"
            lede="Hazards are identified before work starts, controlled while it runs and reviewed when it closes." />
          <div className="mt-12"><NumberedSteps steps={phases} /></div>
          <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg"><Photo id="hse-toolbox" fill sizes="(min-width: 768px) 55vw, 100vw" /></div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg md:aspect-auto"><Photo id="hse-hero" fill sizes="(min-width: 768px) 40vw, 100vw" /></div>
          </div>
          <p className="mt-6 text-sm text-sand/70">Quality, health, safety and security responsibilities are led by the QHSE Manager and carried by the HSE and QA/QC supervisors on every site.</p>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Quality objectives</Eyebrow>
            <p className="mt-4 font-display text-8xl font-bold leading-none text-amber sm:text-9xl">90%+</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Our target for customer satisfaction across all service deliveries. Quality objectives guide departmental processes and are reviewed periodically in management review meetings.</p>
          </div>
          <div className="grid gap-5">
            <div className="rounded-lg border border-line bg-white p-7">
              <h2 className="text-xl font-semibold">What we hold ourselves to</h2>
              <div className="mt-5"><CheckList items={["Competent workforce, through continuous training and professional development", "Full compliance with all relevant statutory and regulatory requirements", "Equipment availability, through predictive and preventive maintenance"]} /></div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {[["ISO 9001:2015", "Quality Management System"], ["ISO 28001:2007", "Security Management System for the Supply Chain"]].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-forest p-6 text-cream">
                  <p className="font-display text-2xl font-semibold">{k}</p>
                  <p className="mt-1 text-sm text-sand/80">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-linen py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeader eyebrow="Sustainability, environment & local content" title="Long-term value for clients, communities and the environment" />
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg"><Photo id="hse-environment" fill sizes="(min-width: 1024px) 45vw, 100vw" /></div>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {sustain.map((c) => (
              <li key={c.name} className="rounded-lg border border-line bg-white p-7">
                <IconTile icon={c.icon} />
                <h3 className="mt-5 text-xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CredentialsBand />
      <CtaBand />
    </>
  );
}
