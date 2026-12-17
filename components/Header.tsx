"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { site, services, groups } from "@/lib/site";
import { Logo } from "./Logo";

const nav = [
  { href: "/how-we-work/", label: "How we work" },
  { href: "/hse-quality/", label: "HSE & Quality" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setSvcOpen(false); }, [path]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ddRef.current && !ddRef.current.contains(e.target as Node)) setSvcOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setSvcOpen(false); setOpen(false); } };
    document.addEventListener("click", close); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", esc); };
  }, []);

  const active = (href: string) => path?.startsWith(href);
  const link = "text-sm text-sand/85 hover:text-cream transition-colors";

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-forest">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-cream focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Danube Energy home"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          <div ref={ddRef} className="relative">
            <button type="button" aria-expanded={svcOpen} aria-controls="svc-menu" onClick={() => setSvcOpen((v) => !v)}
              className={`flex items-center gap-1 ${link} ${active("/services") ? "text-cream" : ""}`}>
              Services <ChevronDown className={`size-4 transition-transform ${svcOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {svcOpen && (
              <div id="svc-menu" className="absolute left-1/2 top-full mt-5 w-[760px] -translate-x-1/3 rounded-lg border border-line bg-white p-6 text-ink shadow-xl">
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                  {groups.map((g) => (
                    <div key={g.key}>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">{g.name}</p>
                      <ul className="mt-2">
                        {services.filter((s) => s.group === g.key).map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}/`} className="flex items-center gap-2.5 rounded px-2 py-1.5 text-sm hover:bg-linen">
                              <s.icon className="size-4 text-moss" aria-hidden />{s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link href="/services/" className="mt-5 flex items-center justify-between rounded-md bg-linen px-4 py-3 text-sm font-semibold hover:bg-sand">
                  View all twelve disciplines <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            )}
          </div>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`${link} ${active(n.href) ? "text-cream" : ""}`}>{n.label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={site.phoneHref} className={`flex items-center gap-2 ${link}`}><Phone className="size-4 text-amber" aria-hidden /><span className="sr-only">Call</span>{site.phone}</a>
          <a href={site.sister.href} className={`flex items-center gap-1 ${link}`}>{site.sister.name}<ArrowUpRight className="size-4" aria-hidden /><span className="sr-only">(sister company site)</span></a>
          <Link href="/contact/?type=proposal" className="rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-forest-deep hover:bg-amber-dark hover:text-cream">Request a Proposal</Link>
        </div>

        <button type="button" className="-mr-2 inline-flex size-11 items-center justify-center text-cream lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-cream/10 bg-forest px-5 pb-8 lg:hidden">
          <details className="border-b border-cream/10" open={active("/services")}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-cream">Services <ChevronDown className="size-4" aria-hidden /></summary>
            <ul className="pb-3">
              <li><Link href="/services/" className="block py-2 text-sm font-semibold text-amber">All services</Link></li>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}/`} className="flex items-center gap-2.5 py-2 text-sm text-sand/85"><s.icon className="size-4 text-amber" aria-hidden />{s.name}</Link></li>
              ))}
            </ul>
          </details>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="flex min-h-12 items-center border-b border-cream/10 text-cream">{n.label}</Link>
          ))}
          <a href={site.sister.href} className="flex min-h-12 items-center gap-1 border-b border-cream/10 text-cream">{site.sister.name}<ArrowUpRight className="size-4" aria-hidden /></a>
          <div className="mt-6 grid gap-3">
            <Link href="/contact/?type=proposal" className="flex min-h-12 items-center justify-center rounded-md bg-amber font-semibold text-forest-deep">Request a Proposal</Link>
            <a href={site.phoneHref} className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-sand/40 text-cream"><Phone className="size-4" aria-hidden />Call {site.phone}</a>
          </div>
        </div>
      )}
    </header>
  );
}
