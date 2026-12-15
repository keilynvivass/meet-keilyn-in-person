import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { ComingSoon, PageShell, pageHead } from "@/components/garden/PageShell";

const c = site.photography;
export const Route = createFileRoute("/fotografia")({ head: () => pageHead(c.title, c.intro, "/fotografia"), staticData: { sitemap: true }, component: Page });

function Page() {
  return (
    <PageShell title={c.title} intro={c.intro}>
      {c.photos.length === 0 ? <ComingSoon /> : (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {c.photos.map((p) => (
            <figure key={p.title} className="group mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-border/60 bg-card">
              <img src={p.image} alt={p.title} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
              <figcaption className="p-4">
                <p className="font-hand text-2xl text-blush">{p.title}</p>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </PageShell>
  );
}
