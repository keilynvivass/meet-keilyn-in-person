import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { ComingSoon, PageShell, pageHead } from "@/components/garden/PageShell";

const c = site.travel;
export const Route = createFileRoute("/diario-de-viajes")({ head: () => pageHead(c.title, c.intro, "/diario-de-viajes"), staticData: { sitemap: true }, component: Page });

function Page() {
  return (
    <PageShell title={c.title} intro={c.intro}>
      {c.entries.length === 0 ? <ComingSoon /> : (
        <div className="space-y-20">
          {c.entries.map((e, i) => (
            <article key={e.destination} className="grid items-center gap-8 md:grid-cols-2">
              <img src={e.image} alt={e.destination} loading="lazy" className={`aspect-[4/3] w-full rounded-2xl object-cover ${i % 2 ? "md:order-2" : ""}`} />
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{e.date}</p>
                <h2 className="mt-2 font-hand text-5xl text-blush">{e.destination}</h2>
                <p className="mt-4 font-serif text-xl leading-relaxed text-ivory/85">{e.story}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}
