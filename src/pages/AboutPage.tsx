import { useState } from "react";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, FileCheck2, LockKeyhole, MessageCircle, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Meta } from "../components/Meta";
import { site } from "../lib/site";

const principles = [
  {
    icon: BadgeCheck,
    title: "Rigor com contexto",
    text: "Analisamos a realidade da empresa antes de propor o âmbito e a forma de acompanhamento."
  },
  {
    icon: MessageCircle,
    title: "Comunicação acessível",
    text: "Explicamos os próximos passos de forma directa e mantemos um ponto de contacto definido."
  },
  {
    icon: LockKeyhole,
    title: "Confidencialidade",
    text: "Tratamos a informação recebida com reserva e limitamos o acesso aos dados ao necessário."
  },
  {
    icon: Sparkles,
    title: "Apoio prático",
    text: "Organizamos o trabalho em tarefas claras, com responsabilidades e prazos acordados."
  }
];

export function AboutPage() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <>
      <Meta
        title="Sobre Nós"
        description={`Conheça a missão, os valores e a equipa da ${site.company}, empresa de contabilidade e auditoria em Angola.`}
        path="/sobre"
      />
      <section className="page-intro">
        <div className="container-wide">
          <p className="eyebrow">SOBRE NÓS</p>
          <h1>Rigor profissional. Relações próximas.</h1>
          <p>Conheça a nossa abordagem ao trabalho contabilístico, fiscal e financeiro e a forma como acompanhamos cada empresa.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow">A NOSSA HISTÓRIA</p>
            <h2 className="section-title">Ao lado de quem faz crescer as empresas.</h2>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
              <p>
                A {site.company} nasceu com o propósito de apoiar empresas a gerir melhor a sua informação contabilística, fiscal e financeira. Trabalhamos ao lado dos gestores, com atenção ao contexto e à realidade de cada organização.
              </p>
              <p>
                A nossa missão é prestar serviços profissionais com rigor, confidencialidade e comunicação clara, contribuindo para decisões mais informadas e para uma gestão responsável.
              </p>
            </div>
            <button type="button" className="text-link mt-5" aria-expanded={storyOpen} onClick={() => setStoryOpen((open) => !open)}>
              {storyOpen ? "Ocultar campos por preencher" : "Ver campos para completar"}
              <ArrowRight className={storyOpen ? "rotate-90" : ""} size={16} aria-hidden="true" />
            </button>
            {storyOpen && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                <strong>Personalize antes de publicar:</strong> [EXEMPLO — substituir pela história real, ano de fundação, percurso da empresa e marcos verificáveis.]
              </div>
            )}
          </div>
          <div className="about-mission-card">
            <span className="about-mission-icon"><BriefcaseBusiness size={22} aria-hidden="true" /></span>
            <p className="eyebrow eyebrow-light">A NOSSA MISSÃO</p>
            <h2>Informação fiável para decisões responsáveis.</h2>
            <p>Apoiar organizações com serviços profissionais, rigorosos e próximos, sempre com um âmbito de trabalho claro e acordado.</p>
            <div className="about-mission-values"><span>Rigor</span><span>Ética</span><span>Confidencialidade</span><span>Responsabilidade</span></div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-mist">
        <div className="container-wide">
          <div className="section-heading">
            <p className="eyebrow">OS NOSSOS PRINCÍPIOS</p>
            <h2>Uma forma de trabalhar transparente.</h2>
            <p>Uma relação profissional sólida começa com escuta, expectativas bem definidas e acompanhamento responsável.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon: Icon, title, text }) => (
              <article className="advantage-card" key={title}>
                <span className="advantage-icon"><Icon size={21} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">A EQUIPA</p>
            <h2 className="section-title">Profissionais dedicados à sua empresa.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">Conheça quem acompanha o seu trabalho. Substitua os campos demonstrativos por nomes, fotografias e qualificações autorizados e verificados.</p>
            <div className="team-credentials team-credentials-light">
              <FileCheck2 size={17} aria-hidden="true" />
              <span>Certificações / filiações: <strong>[INDICAR APENAS CREDENCIAIS VERIFICADAS]</strong></span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["[NOME DO/A PROFISSIONAL]", "[CARGO / ÁREA]", "[QUALIFICAÇÕES]"],
              ["[NOME DO/A PROFISSIONAL]", "[CARGO / ÁREA]", "[QUALIFICAÇÕES]"]
            ].map(([name, role, qualifications], index) => (
              <article className="team-profile-card" key={`${name}-${index}`}>
                <div className="team-profile-photo" role="img" aria-label="Espaço reservado para fotografia da equipa">
                  <UsersRound size={42} strokeWidth={1.3} aria-hidden="true" />
                  <span>[FOTO]</span>
                </div>
                <h3>{name}</h3>
                <p className="team-role">{role}</p>
                <p className="team-qualification">{qualifications}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container-wide flex flex-col items-center justify-between gap-5 py-11 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-gold">A nossa abordagem</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Conte-nos o que a sua empresa precisa.</h2>
          </div>
          <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy px-5 font-semibold text-white transition-colors hover:bg-[#173c65]" to="/contactos">
            Contactar equipa <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
