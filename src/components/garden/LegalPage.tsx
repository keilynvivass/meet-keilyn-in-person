import { PageShell } from "@/components/garden/PageShell";
import { site } from "@/content/site";
export function LegalPage({ kind }: { kind: "privacy" | "cookies" | "terms" }) {
  const content = site.legal[kind];
  return <PageShell title={content.title} intro={content.intro} dim={0.93}>
    <p className="mb-10 rounded-2xl border border-gold/50 bg-background p-5 text-ivory">{site.legal.draft}</p>
    <div className="max-w-3xl space-y-10">{content.sections.map((s) => <section key={s.title}><h2 className="font-serif text-3xl text-blush">{s.title}</h2><p className="mt-3 text-base leading-relaxed text-ivory">{s.text}</p></section>)}</div>
    {kind === "privacy" && <a className="mt-8 inline-flex text-blush underline" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Política de privacidad de Lovable (abre en una pestaña nueva)</a>}
  </PageShell>;
}
