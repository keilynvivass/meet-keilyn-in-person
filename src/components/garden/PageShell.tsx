import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { site } from "@/content/site";

/** `dim` controls how much the shared garden background is darkened behind this page's text. */
export function PageShell({ title, intro, children, dim = 0.82, lang = "es" }: { title: string; intro: string; children: ReactNode; dim?: number; lang?: string }) {
  return (
    <div lang={lang} className="relative min-h-screen text-foreground">
      <div className="pointer-events-none fixed inset-0 bg-background" style={{ opacity: dim }} aria-hidden="true" />
      <header className="relative md:sticky md:top-0 isolate z-20 border-b border-border/50 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link to="/" className="font-hand text-2xl text-blush">{site.title}</Link>
          <nav aria-label="Secciones" className="flex flex-wrap gap-1.5">
            {site.nav.map((n) => (
              <Link key={n.to} to={n.to} className="glass-pill px-3 py-1.5 text-xs" activeProps={{ className: "glass-pill-active" }}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-14 animate-page">
        <h1 className="font-hand text-6xl text-ivory md:text-7xl">{title}</h1>
        <p className="mt-3 max-w-xl font-serif text-xl italic text-muted-foreground">{intro}</p>
        <div className="mt-12">{children}</div>
      </div>
    </div>
  );
}

export function ComingSoon() {
  return (
    <div className="flex min-h-[38vh] flex-col items-center justify-center rounded-[2rem] border border-border/50 bg-card/35 px-6 text-center backdrop-blur-sm">
      <span className="mb-5 h-px w-16 bg-gold/60" aria-hidden="true" />
      <p className="font-hand text-6xl text-blush md:text-7xl">muy pronto</p>
      <span className="mt-5 h-px w-16 bg-gold/60" aria-hidden="true" />
    </div>
  );
}

export function pageHead(title: string, description: string, path: string) {
  const t = `${title} · ${site.title}`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://hellokeilyn.com${path}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `https://hellokeilyn.com${path}` }],
  };
}
