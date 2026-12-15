import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";
import { PageShell, pageHead } from "@/components/garden/PageShell";

const c = site.about;
export const Route = createFileRoute("/sobre-mi")({ head: () => pageHead(c.title, c.paragraphs[0] ?? "", "/sobre-mi"), staticData: { sitemap: true }, component: Page });

function Page() {
  return (
    <PageShell title={c.title} intro={site.greeting}>
      <div className="grid gap-12 md:grid-cols-[2fr_3fr]">
        <img src={c.image} alt="Flor de loto iluminada en el jardín nocturno" loading="lazy" decoding="async" width={800} height={800} className="aspect-square w-full rounded-[2rem] object-cover" />
        <div className="space-y-5 font-serif text-xl leading-relaxed text-ivory/85">
          {c.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="flex flex-wrap gap-2 pt-4 font-sans">
            {c.interests.map((x) => <span key={x} className="glass-pill px-4 py-1.5 text-sm">{x}</span>)}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
