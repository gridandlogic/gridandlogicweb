import Image from "next/image";
import { site } from "@/app/data/site";
import { cn } from "@/app/lib/utils";


export function Logo({ className, showWordmark = true, size = 38 }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="studio-mark shrink-0" style={{ width: size, height: size }}>
      <Image
        src={site.logo}
        alt={showWordmark ? "" : site.name}
        width={size}
        height={size}
        priority
        className="shrink-0"
      />
      </span>
      {showWordmark ? (
        <span className="text-[1.08rem] font-bold tracking-[-0.045em] text-ink">
          Grid <span className="text-ink">&amp;</span> Logic
        </span>
      ) : null}
    </span>
  );
}
