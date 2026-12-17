"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";
import { CheckList, IconTile } from "./ui";
import { Photo } from "./Photo";
import { svcHero } from "@/lib/media";

export function DisciplinesPanel() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % services.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + services.length) % services.length;
    else return;
    e.preventDefault(); setI(n); tabs.current[n]?.focus();
  };

  return (
    <div className="mt-12 grid overflow-hidden rounded-lg border border-line bg-white lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="Engineering disciplines" aria-orientation="vertical" onKeyDown={onKey}
        className="flex overflow-x-auto border-b border-line lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
        {services.map((sv, j) => (
          <button key={sv.slug} ref={(el) => { tabs.current[j] = el; }} role="tab" id={`tab-${sv.slug}`} aria-controls={`panel-${sv.slug}`} data-tab={j}
            aria-selected={i === j} tabIndex={i === j ? 0 : -1} onClick={() => setI(j)}
            className={`flex min-h-12 shrink-0 items-center gap-3 border-line px-5 py-3 text-left text-sm transition-colors max-lg:border-r lg:border-b lg:last:border-b-0 ${
              i === j ? "bg-forest text-cream" : "text-ink hover:bg-linen"}`}>
            <span className={`w-5 text-xs font-semibold ${i === j ? "text-amber" : "text-moss"}`}>{String(j + 1).padStart(2, "0")}</span>
            <span className="whitespace-nowrap lg:whitespace-normal">{sv.name}</span>
          </button>
        ))}
      </div>
      {services.map((s, j) => (
      <div key={s.slug} role="tabpanel" id={`panel-${s.slug}`} aria-labelledby={`tab-${s.slug}`} hidden={i !== j} data-panel={j}>
        <div className="relative aspect-[21/9] overflow-hidden"><Photo id={svcHero(s.slug)} fill sizes="(min-width: 1024px) 60vw, 100vw" /></div>
        <div className="p-6 sm:p-10">
        <div className="flex items-center gap-4">
          <IconTile icon={s.icon} />
          <h3 className="text-2xl font-semibold sm:text-3xl">{s.name}</h3>
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{s.overview[0]}</p>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-amber">{s.listTitle}</p>
        <div className="mt-4"><CheckList items={s.items} cols={2} /></div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/services/${s.slug}/`} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-forest px-5 text-sm font-semibold text-cream hover:bg-forest-deep">
            View service <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href={`/contact/?type=proposal&service=${s.slug}`} className="inline-flex min-h-11 items-center rounded-md border border-ink/25 px-5 text-sm font-semibold hover:bg-ink/5">
            Request a Proposal
          </Link>
        </div>
        </div>
      </div>
      ))}
    </div>
  );
}
