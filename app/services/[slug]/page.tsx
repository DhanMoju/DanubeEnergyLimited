import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getService, phases, services } from "@/lib/site";
import { Button, CheckList, Container, CtaBand, Eyebrow, HseBand, IconTile, NumberedSteps, OtherServices, PageHero } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.name, description: `${s.name} from Danube Energy: ${s.lead}` } : {};
}

const detailImage: Record<string, string> = {
  "/images/offshore-rig.jpg": "/images/field-crew.jpg",
  "/images/field-crew.jpg": "/images/pipeline-works.jpg",
  "/images/pipeline-works.jpg": "/images/field-crew.jpg",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const short = s.name.replace(/ Services$/, "").split(" / ")[0].toLowerCase();

  return (
    <>
      <PageHero image={s.image} imageAlt={s.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: s.name }]}
        eyebrow="Services" title={s.name} lede={s.lead}>
        <Button href={`/contact/?type=proposal&service=${s.slug}`} arrow>Request a Proposal</Button>
        <Button href="/contact/?type=general" variant="outlineLight">Contact</Button>
      </PageHero>

      {/* Overview */}
      <section className="bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{s.summary}</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
              {s.overview.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <figure className="overflow-hidden rounded-lg border-4 border-forest shadow-lg">
            <Image src={detailImage[s.image]} alt="" width={1800} height={1200} className="aspect-[4/3] w-full object-cover" />
          </figure>
        </Container>
      </section>

      {/* What we provide */}
      <section className="border-y border-line bg-linen py-20">
        <Container>
          <div className="flex items-center gap-3">
            <IconTile icon={s.icon} size="sm" />
            <h2 className="text-3xl font-semibold">What we provide</h2>
          </div>
          <div className="mt-8 max-w-2xl rounded-lg border border-line bg-white p-7">
            <h3 className="text-lg font-semibold">{s.listTitle}</h3>
            <div className="mt-5"><CheckList items={s.items} cols={s.items.length > 4 ? 2 : 1} /></div>
            {s.note && <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{s.note}</p>}
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section className="bg-forest py-20 sm:py-24">
        <Container>
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold text-cream sm:text-4xl">How we deliver {short}</h2>
          <p className="mt-4 max-w-2xl text-lg text-sand/80">Every assignment follows the same risk-based cycle, from mobilisation to handover.</p>
          <div className="mt-12"><NumberedSteps steps={phases} /></div>
        </Container>
      </section>

      <HseBand />
      <OtherServices current={s.slug} />
      <CtaBand title={`Discuss your ${short} requirement`} service={s.slug} />
    </>
  );
}
