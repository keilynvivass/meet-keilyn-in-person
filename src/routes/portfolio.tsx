import { createFileRoute } from "@tanstack/react-router";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { site } from "@/content/site";
import { PageShell, pageHead } from "@/components/garden/PageShell";
import { Reveal } from "@/components/portfolio/Reveal";
import { QuoteForm, DiscoveryForm } from "@/components/portfolio/InquiryForms";

const p = site.portfolio;
export const Route = createFileRoute("/portfolio")({
  head: () => pageHead("Portfolio", `${p.name} — ${p.positioning}. Branding, conteúdo e estratégia digital para pequenos negócios.`, "/portfolio"),
  staticData: { sitemap: true }, component: Page,
});

const sections = [
  ["trabalhos", "Trabalhos"], ["resultados", "Resultados"], ["servicos", "Serviços"], ["sobre", "Sobre"], ["contratar", "Contratar"],
] as const;

const fmt = (n: number) => n.toLocaleString("pt-BR");
const Kicker = ({ children }: { children: React.ReactNode }) => <p className="text-xs uppercase tracking-[0.4em] text-gold">{children}</p>;
const Cta = ({ href, children, ghost }: { href: string; children: React.ReactNode; ghost?: boolean }) => (
  <a href={href} className={ghost ? "glass-pill px-6 py-3 text-sm" : "inline-block rounded-full bg-blush px-7 py-3 text-sm font-medium uppercase tracking-[0.2em] text-background transition hover:bg-gold"}>{children}</a>
);
const Pending = ({ label }: { label: string }) => <span className="italic text-ivory/80">[{label} — em breve]</span>;

function Page() {
  return (
    <PageShell lang="pt-BR" title={p.name} intro={p.positioning} dim={0.86}>
      <nav aria-label="Seções do portfolio" className="relative md:sticky md:top-[60px] z-10 -mx-5 mb-16 flex gap-1.5 overflow-x-auto px-5 py-2">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`} className="glass-pill shrink-0 px-3 py-1.5 text-xs">{label}</a>)}
      </nav>
      <Intro />
      <Taina />
      <Abrigo />
      <Services />
      <About />
      <WorkWithMe />
    </PageShell>
  );
}

function Intro() {
  return (
    <section aria-labelledby="pf-headline" className="grid items-end gap-12 md:grid-cols-[3fr_2fr]">
      <Reveal>
        <h2 lang="en" id="pf-headline" className="font-serif text-5xl leading-[0.95] text-ivory sm:text-7xl md:text-8xl">{p.headline}</h2>
        <div className="mt-10 max-w-xl space-y-4 text-lg leading-relaxed text-ivory/80">{p.intro.map((t) => <p key={t}>{t}</p>)}</div>
        <ul className="mt-8 space-y-2 border-l border-gold/50 pl-5 text-sm text-ivory/75">{p.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
        <div className="mt-10 flex flex-wrap gap-3"><Cta href="#contratar">Vamos conversar?</Cta><Cta href="#trabalhos" ghost>Ver trabalhos</Cta></div>
      </Reveal>
      <Reveal className="relative">
        {p.portrait ? (
          <img width={800} height={1000} decoding="async" src={p.portrait} alt={`Retrato de ${p.name}`} className="aspect-[4/5] w-full rounded-t-full object-cover" />
        ) : (
          <div role="img" aria-label="Espaço para retrato profissional" className="flex aspect-[4/5] w-full items-center justify-center rounded-t-full border border-dashed border-ivory/30 bg-card/30">
            <span className="font-hand text-3xl text-ivory/80">retrato em breve</span>
          </div>
        )}
        <span className="absolute -bottom-4 -left-4 font-hand text-5xl text-blush">Keilyn</span>
      </Reveal>
    </section>
  );
}

function ProjectHeader({ n, title, category }: { n: string; title: string; category: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-6 border-b border-ivory/15 pb-6">
      <span className="font-serif text-7xl leading-none text-gold md:text-9xl">{n}</span>
      <div className="min-w-0"><Kicker>{category}</Kicker><h2 className="mt-2 font-serif text-4xl text-ivory md:text-6xl">{title}</h2></div>
    </div>
  );
}

function Taina() {
  const t = p.taina;
  const [a, b, c, d, e, f] = t.gallery;
  const Img = ({ g, cls }: { g: { image: string; caption: string } | undefined; cls: string }) => g ? (
    <figure className={`group overflow-hidden rounded-[1.5rem] ${cls}`}>
      <img width={1200} height={1500} src={g.image} alt={`${t.title} — ${g.caption}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
    </figure>
  ) : null;
  return (
    <section id="trabalhos" aria-label="Trabalhos selecionados" className="mt-40 scroll-mt-32">
      <Reveal><Kicker>Selected work</Kicker></Reveal>
      <Reveal as="article" className="mt-6">
        <ProjectHeader n={t.number} title={t.title} category={t.category} />
        <img src={t.cover} alt={`${t.title} — fachada com a marca`} loading="lazy" decoding="async" width={1600} height={900} className="mt-10 aspect-[16/9] w-full rounded-[2rem] object-cover" />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {t.chapters.map((ch, i) => (
            <div key={ch.label} className={i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""}>
              <p className="font-serif text-sm text-gold">0{i + 1}</p>
              <h3 className="mt-1 font-serif text-2xl text-ivory">{ch.label}</h3>
              <p className="mt-3 leading-relaxed text-ivory/75">{ch.text || <Pending label="texto" />}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-5">
          <Img g={a} cls="col-span-2 md:col-span-4 aspect-[4/5] md:aspect-[4/3]" />
          <Img g={b} cls="col-span-1 md:col-span-2 aspect-[4/5] md:self-end" />
          <Img g={c} cls="col-span-1 md:col-span-2 aspect-[4/5]" />
          <div className="col-span-2 flex flex-col justify-center gap-6 rounded-[1.5rem] border border-ivory/15 p-8 md:col-span-4">
            <div><Kicker>Tipografia</Kicker><p className="mt-2 font-serif text-2xl text-ivory">{t.typography || <Pending label="fontes" />}</p></div>
            <div><Kicker>Paleta de cores</Kicker>
              {t.colors.length ? (
                <div className="mt-3 flex flex-wrap gap-3">{t.colors.map((c) => (
                  <div key={c.hex} className="text-center text-xs text-ivory/70"><span className="block h-16 w-16 rounded-full border border-ivory/20" style={{ background: c.hex }} />{c.name}<br />{c.hex}</div>
                ))}</div>
              ) : <p className="mt-2"><Pending label="cores" /></p>}
            </div>
          </div>
          <Img g={d} cls="col-span-1 md:col-span-2 aspect-[4/5]" />
          <Img g={e} cls="col-span-1 md:col-span-2 aspect-[4/5] md:mt-12" />
          <Img g={f} cls="col-span-2 md:col-span-2 aspect-[4/5]" />
        </div>
        <p className="mt-6 text-sm text-ivory/80">Aplicações de marca: sinalização, cardápio, papelaria e design de stories.</p>
      </Reveal>
    </section>
  );
}

function Abrigo() {
  const ab = p.abrigo, r = ab.results;
  const max = Math.max(...r.byFormat.map((x) => x.value));
  return (
    <section aria-label={ab.title} className="mt-40">
      <Reveal as="article">
        <ProjectHeader n={ab.number} title={ab.title} category={ab.category} />
        <div className="mt-12 grid gap-12 md:grid-cols-[2fr_3fr]">
          <div>
            <Kicker>Período</Kicker><p className="mt-2 font-serif text-4xl text-ivory">{ab.period}</p>
            <ul className="mt-6 flex flex-wrap gap-2">{ab.scope.map((s) => <li key={s} className="glass-pill px-3 py-1 text-xs">{s}</li>)}</ul>
          </div>
          <div>
            <p className="font-serif text-2xl leading-snug text-ivory/90 md:text-3xl">{ab.context}</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-ivory/75 sm:grid-cols-3">{ab.formats.map((f) => <li key={f} className="border-t border-ivory/15 pt-2">{f}</li>)}</ul>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ab.examples.length ? ab.examples.map((x) => (
            <figure key={x.image} className="overflow-hidden rounded-[1.5rem]"><img src={x.image} alt={x.caption} loading="lazy" className="aspect-[4/5] w-full object-cover" /></figure>
          )) : ["Post", "Reel", "Story", "Campanha"].map((x) => (
            <div key={x} className="flex aspect-[4/5] items-center justify-center rounded-[1.5rem] border border-dashed border-ivory/25 text-sm text-ivory/80">{x} · em breve</div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="mt-24 scroll-mt-32 rounded-[2.5rem] border border-ivory/15 bg-card/40 p-8 backdrop-blur-sm md:p-14">
        <div id="resultados" className="scroll-mt-40" />
        <div className="flex flex-wrap items-end justify-between gap-4"><div><Kicker>Results & performance</Kicker><h3 className="mt-2 font-serif text-3xl text-ivory md:text-5xl">O que o conteúdo gerou</h3></div><p className="text-xs text-ivory/80">{r.source}</p></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-serif text-7xl leading-none text-ivory md:text-8xl">{fmt(r.views)}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ivory/70">visualizações totais</p>
            <p className="mt-2 font-hand text-3xl text-blush">{r.viewsGrowth} <span className="font-sans text-xs text-ivory/80">vs. período anterior</span></p>
          </div>
          <div>
            <p className="font-serif text-7xl leading-none text-ivory md:text-8xl">{fmt(r.viewers)}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-ivory/70">visualizadores (contas que viram)</p>
            <p className="mt-2 font-hand text-3xl text-blush">{r.viewersGrowth} <span className="font-sans text-xs text-ivory/80">vs. período anterior</span></p>
          </div>
        </div>
        <div className="mt-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Visualizações por formato</p>
          <dl className="mt-6 space-y-5">
            {r.byFormat.map((x) => (
              <div key={x.label} className="grid grid-cols-[5rem_minmax(0,1fr)_4rem] items-center gap-4">
                <dt className="text-sm text-ivory/80">{x.label}</dt>
                <div className="h-3 overflow-hidden rounded-full bg-ivory/10" aria-hidden="true"><div className="bar-grow h-full rounded-full bg-blush" style={{ width: `${(x.value / max) * 100}%` }} /></div>
                <dd className="text-right font-serif text-xl text-ivory">{x.value.toLocaleString("pt-BR")}K</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-6">
          <p className="text-sm text-ivory/70">Setembro: <span className="font-serif text-2xl text-ivory">{r.september.value}</span> <span className="italic text-ivory/80">{r.september.metric}</span></p>
          <p className="max-w-sm text-xs text-ivory/80">Visualizações não equivalem a alcance, seguidores, leads ou vendas.</p>
        </div>
      </Reveal>
      <div className="mt-12 text-center"><Cta href="#contratar">Quero resultados assim</Cta></div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicos" aria-labelledby="pf-services" className="mt-40 scroll-mt-32">
      <Reveal><Kicker>Serviços</Kicker><h2 lang="en" id="pf-services" className="mt-3 max-w-3xl font-serif text-5xl leading-tight text-ivory md:text-7xl">What I can create for your brand.</h2></Reveal>
      <ol className="mt-14 border-t border-ivory/15">
        {p.services.map((s) => (
          <Reveal key={s.n} as="li" className="group grid gap-4 border-b border-ivory/15 py-8 transition-colors hover:bg-card/30 md:grid-cols-[6rem_2fr_3fr] md:px-4">
            <span className="font-serif text-3xl text-gold transition group-hover:text-blush">{s.n}</span>
            <h3 className="font-serif text-3xl text-ivory">{s.title}</h3>
            <div><p className="leading-relaxed text-ivory/80">{s.text}</p><p className="mt-3 text-sm italic text-blush/90">{s.problem}</p></div>
          </Reveal>
        ))}
      </ol>
      <div className="mt-10"><Cta href="#contratar">Solicitar orçamento</Cta></div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" aria-labelledby="pf-about" className="mt-40 grid scroll-mt-32 gap-10 md:grid-cols-[2fr_3fr]">
      <Reveal><Kicker>Sobre mim</Kicker><h2 lang="en" id="pf-about" className="mt-3 font-serif text-5xl leading-tight text-ivory md:text-6xl">{p.about.headline}</h2></Reveal>
      <Reveal className="space-y-5 font-serif text-xl leading-relaxed text-ivory/85 md:pt-16">{p.about.paragraphs.map((t) => <p key={t}>{t}</p>)}</Reveal>
    </section>
  );
}

function WorkWithMe() {
  const tabs = [["quote", "Solicitar orçamento"], ["discovery", "Estudo de caso"], ["contact", "Entre em contato"]] as const;
  return (
    <section id="contratar" aria-labelledby="pf-work" className="mt-40 scroll-mt-32">
      <Reveal><Kicker>Work with me</Kicker><h2 lang="en" id="pf-work" className="mt-3 max-w-4xl font-serif text-5xl leading-tight text-ivory md:text-7xl">Your next idea could be our next project.</h2></Reveal>
      <ol className="mt-14 grid gap-8 md:grid-cols-3">
        {p.process.map((s) => (
          <Reveal key={s.n} as="li" className="border-t border-gold/50 pt-5"><span className="font-serif text-gold">{s.n}</span><h3 className="mt-1 font-hand text-4xl text-blush">{s.title}</h3><p className="mt-2 text-ivory/75">{s.text}</p></Reveal>
        ))}
      </ol>
      <div className="mt-20 rounded-[2.5rem] border border-ivory/15 bg-card/40 p-6 backdrop-blur-sm md:p-12">
        <Tabs defaultValue="quote">
        <TabsList aria-label="Como você quer começar" className="flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
          {tabs.map(([id, label]) => <TabsTrigger key={id} value={id} className="glass-pill min-h-11 whitespace-normal px-4 py-2 text-sm data-[state=active]:bg-jade">{label}</TabsTrigger>)}
        </TabsList>
        <TabsContent value="quote" className="mt-10"><p className="mb-8 max-w-xl text-ivory/80">Já sabe o que precisa? Me conte o projeto e eu respondo com uma proposta.</p><QuoteForm /></TabsContent>
        <TabsContent value="discovery" className="mt-10"><p className="mb-8 max-w-xl text-ivory/80">Não sabe por onde começar? Responda estas perguntas e eu indico o melhor caminho para o seu negócio.</p><DiscoveryForm /></TabsContent>
        <TabsContent value="contact" className="mt-10">

            <div className="grid gap-6 md:grid-cols-2">
              <a href={p.instagram.url} target="_blank" rel="noreferrer" className="group rounded-[1.5rem] border border-ivory/15 p-8 transition hover:border-blush">
                <Kicker>Instagram</Kicker><p className="mt-3 font-hand text-5xl text-blush">{p.instagram.handle}</p><p className="mt-2 text-sm text-ivory/80">Mande uma mensagem direta →</p>
              </a>
              <a href={`mailto:${site.contact.email}`} className="group rounded-[1.5rem] border border-ivory/15 p-8 transition hover:border-blush">
                <Kicker>E-mail</Kicker><p className="mt-3 break-all font-serif text-2xl text-ivory md:text-3xl">{site.contact.email}</p><p className="mt-2 text-sm text-ivory/80">Escreva quando quiser →</p>
              </a>
            </div>
        </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
