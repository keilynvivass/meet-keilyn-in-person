import { useState, useRef, useId, createContext, useContext, cloneElement, isValidElement, type ReactElement, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { site } from "@/content/site";

const p = site.portfolio;
const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  business_name: opt(150),
  email: z.string().trim().email("E-mail inválido").max(255),
  whatsapp: opt(40),
  service: z.string().trim().min(1, "Escolha um serviço").max(100),
  budget: opt(60),
  description: z.string().trim().min(1, "Conte um pouco sobre o projeto").max(3000),
});

export const discoverySchema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  business: z.string().trim().min(1, "Conte sobre o seu negócio").max(2000),
  challenge: z.string().trim().min(1, "Conte seu maior desafio").max(2000),
  goals: z.string().trim().min(1, "Conte seus objetivos").max(2000),
  tried: opt(2000),
  improve: opt(2000),
  link: opt(300),
});

const Errors = createContext<Record<string, string>>({});
const limits: Record<string, number> = { name: 100, business_name: 150, email: 255, whatsapp: 40, description: 3000, business: 2000, challenge: 2000, goals: 2000, tried: 2000, improve: 2000, link: 300 };

type Status = { kind: "idle" | "sending" | "ok" } | { kind: "error"; msg: string };

function useSubmit(table: "quote_requests" | "discovery_requests", schema: z.ZodTypeAny) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const pending = useRef(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget;
    setErrors({});
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
      setStatus({ kind: "error", msg: "Verifique os campos indicados antes de enviar." });
      const first = form.elements.namedItem(String(parsed.error.issues[0]?.path[0]));
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setStatus({ kind: "sending" });
    pending.current = true;
    try {
      const { error } = await supabase.from(table).insert(parsed.data as never);
      if (error) { setStatus({ kind: "error", msg: "Não foi possível enviar agora. Tente novamente ou me chame no Instagram." }); return; }
      form.reset();
      setStatus({ kind: "ok" });
    } catch {
      setStatus({ kind: "error", msg: "Não foi possível enviar. Verifique sua conexão e tente novamente." });
    } finally { pending.current = false; }
  };
  return { status, onSubmit, errors };
}

function Field({ label, name, type = "text", required, area, children }: { label: string; name: string; type?: string; required?: boolean; area?: boolean; children?: React.ReactNode }) {
  const unique = useId();
  const id = `f-${name}-${unique}`;
  const error = useContext(Errors)[name];
  const accessible = { id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined };
  const autoComplete = name === "name" ? "name" : name === "email" ? "email" : name === "whatsapp" ? "tel" : name === "business_name" ? "organization" : "off";
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-ivory/70">{label}{required && <span className="text-blush"> *</span>}</span>
      {isValidElement(children) ? cloneElement(children as ReactElement<{ id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }>, accessible) : (area ? <textarea {...accessible} name={name} required={required} maxLength={limits[name]} rows={4} className="pf-field" /> : <input {...accessible} name={name} type={type} required={required} maxLength={limits[name]} autoComplete={autoComplete} className="pf-field" />)}
      {error && <span id={`${id}-error`} className="mt-2 block text-sm text-blush">{error}</span>}
    </label>
  );
}

function Footer({ status, cta }: { status: Status; cta: string }) {
  if (status.kind === "ok") return <p role="status" className="font-hand text-3xl text-blush">Recebido! Vou responder em breve.</p>;
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={status.kind === "sending"} className="rounded-full bg-blush px-7 py-3 text-sm font-medium uppercase tracking-[0.2em] text-background transition hover:bg-gold disabled:opacity-60">
        {status.kind === "sending" ? "Enviando…" : cta}
      </button>
      {status.kind === "error" && <p role="alert" className="text-sm text-blush">{status.msg}</p>}
    </div>
  );
}

export function QuoteForm() {
  const { status, onSubmit, errors } = useSubmit("quote_requests", quoteSchema);
  return (
    <Errors.Provider value={errors}><form aria-label="Formulário de contato" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Nome" name="name" required />
      <Field label="Nome do negócio" name="business_name" />
      <Field label="E-mail" name="email" type="email" required />
      <Field label="WhatsApp" name="whatsapp" type="tel" />
      <Field label="Serviço de interesse" name="service" required>
        <select id="f-service" name="service" required defaultValue="" className="pf-field">
          <option value="" disabled>Escolha…</option>
          {p.services.map((s) => <option key={s.n} value={s.title}>{s.title}</option>)}
          <option value="Outro">Outro</option>
        </select>
      </Field>
      <Field label="Orçamento estimado" name="budget">
        <select id="f-budget" name="budget" defaultValue="" className="pf-field">
          <option value="">Escolha…</option>
          {p.budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2"><Field label="Descrição do projeto" name="description" area required /></div>
      <p className="sm:col-span-2 text-sm leading-relaxed text-ivory/85">Campos com * são obrigatórios. Os demais são opcionais. Usamos seus dados para avaliar e responder ao pedido; não para publicidade. Não envie dados sensíveis ou de menores. Consultas sem resposta: seis meses, salvo obrigação legal. <Link to="/privacidad" className="text-blush underline">Política de privacidade</Link>.</p>
      <div className="sm:col-span-2"><Footer status={status} cta="Solicitar orçamento" /></div>
    </form></Errors.Provider>
  );
}

export function DiscoveryForm() {
  const { status, onSubmit, errors } = useSubmit("discovery_requests", discoverySchema);
  return (
    <Errors.Provider value={errors}><form aria-label="Formulário de contato" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Nome" name="name" required />
      <Field label="E-mail" name="email" type="email" required />
      <div className="sm:col-span-2"><Field label="Me conte sobre o seu negócio" name="business" area required /></div>
      <div className="sm:col-span-2"><Field label="Qual é o seu maior desafio com redes sociais ou comunicação digital?" name="challenge" area required /></div>
      <Field label="Quais são os objetivos do seu negócio?" name="goals" area required />
      <Field label="O que você já tentou?" name="tried" area />
      <Field label="O que você gostaria de melhorar?" name="improve" area />
      <Field label="Link do Instagram ou site" name="link" />
      <p className="sm:col-span-2 text-sm leading-relaxed text-ivory/85">Campos com * são obrigatórios. Os demais são opcionais. Usamos seus dados para avaliar e responder ao pedido; não para publicidade. Não envie dados sensíveis ou de menores. Consultas sem resposta: seis meses, salvo obrigação legal. <Link to="/privacidad" className="text-blush underline">Política de privacidade</Link>.</p>
      <div className="sm:col-span-2"><Footer status={status} cta="Enviar questionário" /></div>
    </form></Errors.Provider>
  );
}
