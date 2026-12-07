import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Meta } from "../components/Meta";
import { services } from "../lib/services";

export function ServicesPage() {
  return (
    <>
      <Meta
        title="Serviços de Contabilidade e Auditoria"
        description="Conheça os serviços de contabilidade, auditoria, fiscalidade, processamento salarial e consultoria para empresas em Angola."
        path="/servicos"
      />
      <section className="page-intro">
        <div className="container-wide">
          <p className="eyebrow">SERVIÇOS PARA EMPRESAS</p>
          <h1>Apoio especializado para gerir com confiança.</h1>
          <p>Conheça as áreas em que podemos apoiar a sua empresa. O âmbito de cada serviço é definido depois de compreendermos a sua actividade e necessidades.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="service-card service-page-card" key={service.title}>
                  <div className="service-card-head">
                    <span className="service-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="service-number">0{index + 1}</span>
                  </div>
                  <h2>{service.title}</h2>
                  <dl className="service-details">
                    <div><dt>Para quem</dt><dd>{service.audience}</dd></div>
                    <div><dt>O que inclui</dt><dd>{service.includes}</dd></div>
                    <div><dt>Resultado</dt><dd>{service.outcome}</dd></div>
                  </dl>
                  <Link className="text-link mt-6" to={`/contactos?servico=${encodeURIComponent(service.title)}`}>
                    Pedir proposta para este serviço <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-mist">
        <div className="container-wide grid items-center gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">ÂMBITO AJUSTADO</p>
            <h2 className="section-title">Cada empresa tem necessidades diferentes.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Começamos por conhecer a actividade e os objectivos da empresa.",
              "Confirmamos o âmbito e a informação necessária para o trabalho.",
              "Apresentamos uma proposta clara antes de iniciar qualquer serviço.",
              "Acompanhamos as tarefas e comunicamos os próximos passos."
            ].map((text) => (
              <p className="flex items-start gap-3 text-sm leading-6 text-slate-600" key={text}>
                <Check className="mt-1 shrink-0 text-gold" size={17} aria-hidden="true" />
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container-wide flex flex-col items-center justify-between gap-5 py-11 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-4">
            <ShieldCheck className="hidden text-gold sm:block" size={30} aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-navy">Não sabe qual serviço precisa?</h2>
              <p className="mt-1 text-sm text-slate-600">Explique-nos a situação e ajudamos a identificar os próximos passos.</p>
            </div>
          </div>
          <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy px-5 font-semibold text-white transition-colors hover:bg-[#173c65]" to="/contactos">
            Falar connosco <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
