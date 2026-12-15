import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://hellokeilyn.com/" }],
    meta: [
      { title: site.title },
      { name: "description", content: site.tagline },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://hellokeilyn.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { sitemap: true },
  component: Index,
});

const navSpots = [
  "md:left-[8%] md:top-[22%]",
  "md:right-[9%] md:top-[18%]",
  "md:left-[12%] md:bottom-[20%]",
  "md:right-[14%] md:bottom-[26%]",
  "md:left-[44%] md:bottom-[9%]",
  "md:left-[42%] md:top-[9%]",
];

function Index() {
  return (
    <div className="pointer-events-none relative min-h-screen overflow-hidden">
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        <p className="pointer-events-auto font-serif text-sm uppercase tracking-[0.4em] text-gold">{site.title}</p>
        <h1 className="mt-4 font-hand text-7xl leading-none text-ivory drop-shadow-[0_0_30px_var(--gold)] sm:text-8xl md:text-[9rem] animate-rise">
          <span lang="en">{site.greeting}</span>
        </h1>
        <p className="mt-6 max-w-md font-serif text-xl italic text-ivory home-tagline">{site.tagline}</p>

        <nav aria-label="Secciones" className="pointer-events-auto mt-12 flex flex-wrap justify-center gap-3 md:contents">
          {site.nav.map((n, i) => (
            <Link key={n.to} to={n.to} className={`glass-pill float-btn px-5 py-3 text-sm md:absolute ${navSpots[i] ?? ""}`} style={{ animationDelay: `${i * -1.4}s`, animationDuration: `${6 + i}s` }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
