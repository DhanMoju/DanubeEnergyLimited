import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Image src="/brand/mark-light.png" alt="" width={300} height={440} className="h-9 w-auto" priority />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-[0.12em] text-sand">DANUBE</span>
        <span className="mt-1 text-[10px] font-medium tracking-[0.42em] text-amber">ENERGY</span>
      </span>
    </span>
  );
}
