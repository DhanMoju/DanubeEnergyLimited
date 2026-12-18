import Link from "next/link";
import Image from "next/image";
import { HeroPhoto, Photo } from "./Photo";
import { svcHero, type MediaId } from "@/lib/media";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ShieldCheck, type LucideIcon } from "lucide-react";
import { site, services, hseCommitments, credentials, type Service } from "@/lib/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-amber" : "text-amber"}`}>{children}</p>;
}

export function SectionHeader({ eyebrow, title, lede, light = false, action }: {
  eyebrow?: string; title: string; lede?: string; light?: boolean; action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-4xl ${light ? "text-cream" : "text-ink"}`}>{title}</h2>
        {lede && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-sand/80" : "text-muted"}`}>{lede}</p>}
      </div>
      {action && <div className="shrink-0 max-md:w-full md:self-auto">{action}</div>}
    </div>
  );
}

type Variant = "primary" | "outlineLight" | "outlineDark" | "dark";
const variants: Record<Variant, string> = {
  primary: "bg-amber text-forest-deep hover:bg-amber-dark hover:text-cream",
  outlineLight: "border border-sand/50 text-cream hover:bg-cream/10",
  outlineDark: "border border-ink/25 text-ink hover:bg-ink/5",
  dark: "bg-forest text-cream hover:bg-forest-deep",
};
export function Button({ href, variant = "primary", arrow = false, external = false, children }: {
  href: string; variant?: Variant; arrow?: boolean; external?: boolean; children: React.ReactNode;
}) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-sm font-semibold transition-colors max-sm:w-full sm:min-h-11 ${variants[variant]}`;
  const inner = <>{children}{arrow && <ArrowRight className="size-4" aria-hidden />}{external && <ArrowUpRight className="size-4" aria-hidden />}</>;
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) return <a href={href} className={cls}>{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

export function IconTile({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-md bg-forest text-sand ${size === "sm" ? "size-8" : "size-10"}`}>
      <Icon className={size === "sm" ? "size-4" : "size-5"} aria-hidden />
    </span>
  );
}

export function PageHero({ media, crumbs, eyebrow, title, lede, children }: {
  media: MediaId; crumbs: { label: string; href?: string }[]; eyebrow?: string; title: string; lede: string; children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <HeroPhoto id={media} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/90 via-forest/75 to-forest/45" aria-hidden />
      <Container className="py-16 sm:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-sand/70">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {c.href ? <Link href={c.href} className="hover:text-cream">{c.label}</Link> : <span className="text-cream" aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10 max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] text-cream sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand/85">{lede}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function CheckList({ items, cols = 1 }: { items: readonly string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-snug">
          <Check className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden /> <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow hover:shadow-md">
      <div className="relative">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Photo id={svcHero(s.slug)} fill compact sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />
        </div>
        <span className="absolute bottom-0 left-6 z-10 translate-y-1/2 rounded-md ring-4 ring-white"><IconTile icon={s.icon} /></span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-8">
      <h3 className="text-xl font-semibold">
        <Link href={`/services/${s.slug}/`} className="after:absolute after:inset-0">{s.name}</Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${s.name} highlights`}>
        {s.items.slice(0, 4).map((t) => (
          <li key={t} className="rounded bg-linen px-2 py-1 text-xs text-ink">{t}</li>
        ))}
      </ul>
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-amber group-hover:gap-2.5 transition-all">
        View service <ArrowRight className="size-4" aria-hidden />
      </span>
      </div>
    </article>
  );
}

export function NotSureCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-lg bg-forest p-6 text-cream">
      <div>
        <h3 className="text-xl font-semibold">Not sure where your need fits?</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-sand/80">Describe the scope and we will route it to the right discipline lead.</p>
      </div>
      <div className="mt-6"><Button href="/contact/?type=general">Talk to us</Button></div>
    </div>
  );
}

export function HseBand() {
  return (
    <section className="bg-moss text-cream">
      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div className="flex items-start gap-4">
          <ShieldCheck className="mt-1 size-7 shrink-0" aria-hidden />
          <div className="flex-1">
            <h2 className="text-2xl font-semibold">Our HSE commitment</h2>
            <Link href="/hse-quality/" className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-cream px-5 text-sm font-semibold text-forest transition-colors hover:bg-white max-sm:w-full sm:min-h-11">
              How we manage HSE &amp; quality <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {hseCommitments.map((c) => (
            <li key={c} className="flex gap-3 rounded-md bg-forest/25 px-4 py-3 text-sm">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber" aria-hidden />{c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function SisterBand() {
  return (
    <section className="bg-forest-deep">
      <Container className="py-16">
        <div className="relative overflow-hidden rounded-xl bg-forest p-8 sm:p-12">
          <Image src="/brand/mark-light.png" alt="" width={300} height={440} className="pointer-events-none absolute -bottom-16 right-4 w-48 opacity-[0.08] sm:w-64" aria-hidden />
          <div className="relative max-w-2xl">
            <Eyebrow>Sister company</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-cream sm:text-4xl">Need technical manpower, supply or security?</h2>
            <p className="mt-4 text-lg leading-relaxed text-sand/80">
              The Danube group operates through two arms: Danube Energy for engineering, procurement, installation and commissioning, and Danube Services for manpower, supply, support and security. Where a project needs both, the two teams work together.
            </p>
            <div className="mt-8"><Button href={site.sister.href} external>Visit {site.sister.name}</Button></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({ title = "Let's move your project forward.", text = "Share the scope, location and timing of your project. We will come back with a clear, practical proposal.", service }: {
  title?: string; text?: string; service?: string;
}) {
  const q = service ? `&service=${service}` : "";
  return (
    <section className="bg-amber">
      <Container className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-forest-deep">{title}</h2>
          <p className="mt-3 text-lg text-forest-deep/80">{text}</p>
          <p className="mt-3 text-sm text-forest-deep">Or call <a href={site.phoneHref} className="font-semibold underline underline-offset-4">{site.phone}</a></p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={`/contact/?type=proposal${q}`} variant="dark" arrow>Request a Proposal</Button>
          <Button href="/contact/?type=general" variant="outlineDark">Contact</Button>
        </div>
      </Container>
    </section>
  );
}

export function OtherServices({ current }: { current?: string }) {
  return (
    <section className="bg-cream">
      <Container className="py-16">
        <h2 className="text-2xl font-semibold">Other services</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.filter((s) => s.slug !== current).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}/`} className="flex min-h-12 items-center justify-between gap-3 rounded-md border border-line bg-white px-4 py-3 text-sm font-semibold hover:border-amber">
                <span className="flex items-center gap-2.5"><s.icon className="size-4 text-amber" aria-hidden />{s.name}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function NumberedSteps({ steps, light = true }: { steps: { name: string; text: string }[]; light?: boolean }) {
  return (
    <ol className={`grid overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4 ${light ? "divide-forest-soft" : ""}`}>
      {steps.map((s, i) => (
        <li key={s.name} className={`border-t p-6 sm:border-l ${light ? "border-cream/10" : "border-line"}`}>
          <span className="text-sm font-semibold text-amber">{String(i + 1).padStart(2, "0")}</span>
          <h3 className={`mt-3 text-lg font-semibold ${light ? "text-cream" : "text-ink"}`}>{s.name}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${light ? "text-sand/75" : "text-muted"}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CredentialsBand() {
  return (
    <section className="bg-sand/70">
      <Container className="grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <Eyebrow>Credentials</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Ready for tendering and prequalification.</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Copies of registrations, licences, certificates and further project references are available on request.</p>
          <div className="mt-8"><Button href="/contact/?type=documents" variant="dark" arrow>Request documentation</Button></div>
        </div>
        <dl className="divide-y divide-line rounded-lg border border-line bg-white px-6">
          {credentials.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-4 text-[15px] max-sm:grid-cols-1 max-sm:gap-1">
              <dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
