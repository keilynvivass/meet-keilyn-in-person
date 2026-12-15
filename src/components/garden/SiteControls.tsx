import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export function SiteControls() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const policy = ["/privacidad", "/cookies", "/terminos"].includes(pathname);
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    const sync = () => { setAnalytics(readChoice("analytics") === "granted"); void needsAnswer(["analytics"]).then((v) => { if (active) setOpen(v); }); };
    setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    sync();
    const stop = onConsentChange(sync);
    return () => { active = false; stop(); };
  }, []);
  useEffect(() => {
    const content = document.getElementById("site-page");
    if (content) content.inert = open && !policy;
    return () => { if (content) content.inert = false; };
  }, [open, policy]);
  useEffect(() => {
    if (!open || !policy || !panelRef.current) return;
    const element = panelRef.current;
    const observer = new ResizeObserver(() => document.documentElement.style.setProperty("--consent-panel-height", `${element.getBoundingClientRect().height + 24}px`));
    observer.observe(element);
    return () => { observer.disconnect(); document.documentElement.style.removeProperty("--consent-panel-height"); };
  }, [open, policy, settings]);
  const save = (choice: boolean) => { saveChoices({ analytics: choice ? "granted" : "denied" }); setOpen(false); };
  const content = <>
    <h2 id="consent-title" className="font-serif text-3xl text-ivory">{settings ? "Configuración de privacidad" : "Tu privacidad en este jardín"}</h2>
    <p id="consent-description" className="mt-3 text-base leading-relaxed text-ivory">Contamos visitas sin identificarte. Si aceptas, también medimos clics. Esto nos ayuda a mejorar el sitio.</p>
    <Link to="/privacidad" className="mt-2 inline-flex min-h-11 items-center text-blush underline">Leer la política de privacidad</Link>
    {settings ? <div className="mt-4 space-y-4">
      <p>Necesarias: siempre activas para el alojamiento y la seguridad.</p>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={analytics && !gpc} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} className="h-6 w-6 accent-[var(--blush)]" />Medición, proporcionada por Lovable</label>
      {gpc && <p role="status">Aplicamos la señal de privacidad de tu navegador; la medición opcional está desactivada.</p>}
      <button type="button" onClick={() => save(analytics && !gpc)} className="glass-pill px-5 py-3">Guardar preferencias</button>
    </div> : <>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => save(false)} className="glass-pill px-3 py-3">Rechazar todo</button>
        <button type="button" onClick={() => save(true)} className="glass-pill px-3 py-3">Aceptar todo</button>
      </div>
      <button type="button" onClick={() => setSettings(true)} className="mt-3 min-h-11 underline">Configuración de privacidad</button>
    </>}
  </>;
  return <>
    <footer className="relative z-10 border-t border-border bg-background/95 px-5 py-5 text-ivory">
      <nav aria-label="Información legal" className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm">
        <Link to="/privacidad">Privacidad</Link><Link to="/cookies">Cookies y preferencias</Link><Link to="/terminos">Términos de uso</Link>
        <button type="button" onClick={() => { setSettings(true); setAnalytics(readChoice("analytics") === "granted"); setOpen(true); }}>Configuración de privacidad</button>
      </nav>
    </footer>
    {policy ? open && <div ref={panelRef} aria-labelledby="consent-title" className="fixed inset-x-0 bottom-0 z-50 max-h-[70dvh] overflow-y-auto border-t border-gold bg-background p-5"><div className="mx-auto max-w-3xl">{content}</div></div> :
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-background/80" />
          <Dialog.Content aria-labelledby="consent-title" aria-describedby="consent-description" onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()} onInteractOutside={(e) => e.preventDefault()} className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-gold bg-background p-6 text-ivory shadow-xl">
            {content}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>}
  </>;
}
