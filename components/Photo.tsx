import Image from "next/image";
import { Camera } from "lucide-react";
import { media, type MediaId } from "@/lib/media";

/**
 * A photo slot. Shows the photo if one is set in lib/media.ts,
 * otherwise a placeholder in the brand colours naming the photo needed.
 * `fill` makes it cover its (relatively positioned) parent.
 */
export function Photo({ id, className = "", fill = false, priority = false, sizes = "(min-width: 1024px) 50vw, 100vw", compact = false }: {
  id: MediaId; className?: string; fill?: boolean; priority?: boolean; sizes?: string; compact?: boolean;
}) {
  const p = media[id];
  if (p.src) {
    return fill
      ? <Image src={p.src} alt={p.alt} fill priority={priority} sizes={sizes} className={`bg-forest-soft object-cover ${className}`} />
      : <Image src={p.src} alt={p.alt} width={1800} height={1200} priority={priority} sizes={sizes} className={`bg-forest-soft object-cover ${className}`} />;
  }
  return (
    <div role="img" aria-label={`Photo to come: ${p.brief}`}
      className={`flex flex-col items-center justify-center gap-2 overflow-hidden bg-forest-soft px-5 text-center text-sand ${fill ? "absolute inset-0" : "relative"} ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(232,220,200,0.05) 0 2px, transparent 2px 14px)" }}>
      <Camera className={compact ? "size-5 text-amber" : "size-7 text-amber"} aria-hidden />
      {!compact && <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber">Photo needed</span>}
      <span className={`max-w-xs leading-snug text-sand/80 ${compact ? "text-xs" : "text-sm"}`}>{p.brief}</span>
    </div>
  );
}

/** Hero background: photo, or a dark patterned field with a small note naming the photo needed. */
export function HeroPhoto({ id }: { id: MediaId }) {
  const p = media[id];
  if (p.src) return <Image src={p.src} alt={p.alt} fill priority sizes="100vw" className="-z-20 object-cover" />;
  return (
    <>
      <div className="absolute inset-0 -z-20 bg-forest" style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(232,220,200,0.05) 0 2px, transparent 2px 16px)" }} aria-hidden />
      <p className="absolute bottom-4 right-4 z-10 flex max-w-[60%] items-center gap-2 rounded-md bg-forest-deep/80 px-3 py-2 text-xs text-sand/85">
        <Camera className="size-4 shrink-0 text-amber" aria-hidden /><span><span className="font-semibold text-amber">Hero photo needed:</span> {p.brief}</span>
      </p>
    </>
  );
}
