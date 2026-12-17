import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site, services, groups } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-sand/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_1.6fr_0.8fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">The engineering, procurement, installation and commissioning arm of the Danube group, serving Nigeria&apos;s energy sector.</p>
          <a href={site.sister.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber hover:text-cream">Visit Danube Services <ArrowUpRight className="size-4" aria-hidden /></a>
        </div>

        <nav aria-label="Services" className="grid gap-8 sm:grid-cols-2">
          {groups.map((g) => (
            <div key={g.key}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">{g.name}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {services.filter((s) => s.group === g.key).map((s) => (
                  <li key={s.slug}><Link href={`/services/${s.slug}/`} className="hover:text-cream">{s.name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label="Company">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">Company</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[["About", "/about/"], ["All services", "/services/"], ["How we work", "/how-we-work/"], ["HSE & Quality", "/hse-quality/"], ["Request a Proposal", "/contact/?type=proposal"], ["Contact", "/contact/"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-cream">{l}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-cream">Contact</h2>
          <div className="mt-3 space-y-3 text-sm">
            <p className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /><span className="sr-only">Address:</span>{site.address}</p>
            <p className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /><span className="sr-only">Phone:</span><a href={site.phoneHref} className="hover:text-cream">{site.phone}</a></p>
            <p className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden /><span className="sr-only">Email:</span><a href={`mailto:${site.email}`} className="break-all hover:text-cream">{site.email}</a></p>
          </div>
          <a href={site.maps} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-md border border-sand/30 px-4 text-sm font-semibold text-cream hover:bg-cream/10">
            <Navigation className="size-4" aria-hidden />Get directions<span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}. RC {site.rc}.</p>
          <p>ISO 9001:2015 · ISO 28001:2007 · Registrations available on request.</p>
        </div>
      </div>
    </footer>
  );
}
