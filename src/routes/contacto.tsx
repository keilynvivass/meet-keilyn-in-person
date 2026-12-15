import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { PageShell, pageHead } from "@/components/garden/PageShell";

const c = site.contact;
export const Route = createFileRoute("/contacto")({ head: () => pageHead(c.title, c.intro, "/contacto"), staticData: { sitemap: true }, component: Page });

function Page() {
  return (
    <PageShell title={c.title} intro={c.intro}>
      <a href={`mailto:${c.email}`} className="break-all font-hand text-3xl text-blush underline-offset-8 hover:underline md:text-6xl">{c.email}</a>
      <div className="mt-10 flex flex-wrap gap-3">
        {c.links.map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="glass-pill px-5 py-3 text-sm" aria-label={`${l.label} (abre en una pestaña nueva)`}>{l.label}</a>
        ))}
      </div>
    </PageShell>
  );
}
