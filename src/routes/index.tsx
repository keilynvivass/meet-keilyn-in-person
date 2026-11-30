import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/content/site";
import { KoiFish, Lantern } from "@/components/garden/Koi";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.tagline },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navSpots = [
  "md:left-[8%] md:top-[22%]",
  "md:right-[9%] md:top-[18%]",
  "md:left-[12%] md:bottom-[20%]",
  "md:right-[14%] md:bottom-[26%]",
  "md:left-[44%] md:bottom-[9%]",
];

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <img src={site.heroImage} alt="Jardín nocturno con estanque de koi" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 garden-veil" />
      <div className="absolute inset-0 mist" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <KoiFish className="koi koi-1 absolute w-28" />
        <KoiFish className="koi koi-2 absolute w-20" color="var(--ivory)" />
        <KoiFish className="koi koi-3 absolute w-24" color="var(--gold)" />
        <Lantern className="lantern absolute left-[4%] top-0 w-10 md:w-14" />
        <Lantern className="lantern lantern-b absolute right-[6%] top-0 w-8 md:w-11" />
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className="petal" style={{ left: `${8 + i * 13}%`, animationDelay: `${i * 2.3}s` }} />
        ))}
        <span className="ripple left-[30%] top-[70%]" />
        <span className="ripple left-[68%] top-[58%] [animation-delay:3s]" />
      </div>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.4em] text-gold">{site.title}</p>
        <h1 className="mt-4 font-hand text-7xl leading-none text-ivory drop-shadow-[0_0_30px_var(--gold)] sm:text-8xl md:text-[9rem] animate-rise">
          {site.greeting}
        </h1>
        <p className="mt-6 max-w-md font-serif text-xl italic text-ivory/80">{site.tagline}</p>

        <nav aria-label="Secciones" className="mt-12 flex flex-wrap justify-center gap-3 md:contents">
          {site.nav.map((n, i) => (
            <Link key={n.to} to={n.to} className={`glass-pill float-btn px-5 py-3 text-sm md:absolute ${navSpots[i] ?? ""}`} style={{ animationDelay: `${i * -1.4}s`, animationDuration: `${6 + i}s` }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
