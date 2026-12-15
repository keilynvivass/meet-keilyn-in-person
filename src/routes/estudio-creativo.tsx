import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { ComingSoon, PageShell, pageHead } from "@/components/garden/PageShell";

const c = site.studio;
export const Route = createFileRoute("/estudio-creativo")({ head: () => pageHead(c.title, c.intro, "/estudio-creativo"), staticData: { sitemap: true }, component: Page });

function Page() {
  return (
    <PageShell title={c.title} intro={c.intro}>
      {c.projects.length === 0 ? <ComingSoon /> : (
        <div className="grid gap-8 md:grid-cols-3">
          {c.projects.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-2xl border border-border/60 bg-card">
              <img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">{p.category}</p>
                <h2 className="mt-2 font-serif text-2xl text-ivory">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-blush underline">Ver proyecto</a>}
              </div>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}
