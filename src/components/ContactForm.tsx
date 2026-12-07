import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { serviceOptions } from "../lib/site";
import { supabase } from "../lib/supabase";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface ContactFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export function ContactForm({
  selectedService,
  onServiceChange
}: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "unconfigured">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!supabase) {
      setStatus("unconfigured");
      setErrorMessage("O formulário ainda não está ligado ao sistema de recepção. Contacte-nos por telefone ou email.");
      return;
    }

    const formData = new FormData(form);
    const lead = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim()
    };

    setStatus("submitting");
    setErrorMessage("");
    const { error } = await supabase.from("leads").insert(lead);
    if (error) {
      setStatus("error");
      setErrorMessage("Não foi possível enviar o pedido neste momento. Tente novamente ou use os nossos contactos directos.");
      return;
    }

    form.reset();
    onServiceChange("");
    setStatus("success");
  }

  return (
    <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
      <div className="mb-7">
        <h3 className="font-display text-2xl font-semibold text-navy">Peça uma proposta</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Preencha os campos e responderemos assim que possível. Os campos com * são obrigatórios.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome completo *" htmlFor="name">
          <Input id="name" name="name" autoComplete="name" minLength={2} maxLength={120} required placeholder="O seu nome" />
        </Field>
        <Field label="Empresa *" htmlFor="company">
          <Input id="company" name="company" autoComplete="organization" minLength={2} maxLength={160} required placeholder="Nome da empresa" />
        </Field>
        <Field label="Email profissional *" htmlFor="email">
          <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="nome@empresa.ao" />
        </Field>
        <Field label="Telefone *" htmlFor="phone">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" minLength={6} maxLength={40} required placeholder="+244 ..." />
        </Field>
        <Field label="Serviço de interesse *" htmlFor="service" className="sm:col-span-2">
          <select id="service" name="service" className="field-control" required value={selectedService} onChange={(event) => onServiceChange(event.target.value)}>
            <option value="" disabled>Seleccione um serviço</option>
            {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            <option value="Outro / ainda não definido">Outro / ainda não definido</option>
          </select>
        </Field>
        <Field label="Como podemos ajudar? *" htmlFor="message" className="sm:col-span-2">
          <Textarea id="message" name="message" minLength={10} maxLength={3000} required placeholder="Descreva brevemente o que a sua empresa procura. Não inclua dados confidenciais." />
        </Field>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-600">
        <input type="checkbox" required className="mt-1 accent-navy" />
        <span>Autorizo o contacto para resposta a este pedido e confirmo que li a <Link className="font-semibold text-navy underline" to="/privacidade">Política de Privacidade</Link>.</span>
      </label>
      <Button type="submit" className="mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "A enviar pedido..." : "Enviar pedido de contacto"}
        {status !== "submitting" && <ArrowRight size={17} aria-hidden="true" />}
      </Button>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500"><LockKeyhole size={13} aria-hidden="true" /> Os seus dados serão tratados de forma confidencial.</p>
      <div className="mt-4" aria-live="polite">
        {status === "success" && <p className="form-message form-success" role="status">Pedido enviado com sucesso. Obrigado pelo contacto; a nossa equipa irá responder-lhe.</p>}
        {(status === "error" || status === "unconfigured") && <p className="form-message form-error" role="alert">{errorMessage}</p>}
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  className = "",
  children
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">{label}</label>
      {children}
    </div>
  );
}
