import { site } from "@/content/site";
import { Lantern } from "@/components/garden/Koi";
import { KoiPond } from "@/components/garden/KoiPond";

/** Ambient garden mounted once in __root so it never restarts between pages. */
export function GardenBackground({ paused = false }: { paused?: boolean }) {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-background">
      <img src={site.heroImage} alt="" aria-hidden="true" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <KoiPond paused={paused} />
      <div className="pointer-events-none absolute inset-0 garden-veil" />
      <div className="pointer-events-none absolute inset-0 pond-caustics" />
      <div className="pointer-events-none absolute inset-0 mist" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Lantern className="lantern absolute left-[4%] top-0 w-10 md:w-14" />
        <Lantern className="lantern lantern-b absolute right-[6%] top-0 w-8 md:w-11" />
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className="petal" style={{ left: `${8 + i * 13}%`, animationDelay: `${i * 2.3}s` }} />
        ))}
      </div>
    </div>
  );
}
