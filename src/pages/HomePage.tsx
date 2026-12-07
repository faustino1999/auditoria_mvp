import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  ChevronDown,
  CircleHelp,
  FileCheck2,
  Layers3,
  Landmark,
  LineChart,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
  Clock3
} from "lucide-react";
import { Meta } from "../components/Meta";
import { LocalBusinessSchema } from "../components/LocalBusinessSchema";
import { ContactForm } from "../components/ContactForm";
import { articles } from "../lib/articles";
import { serviceOptions, site } from "../lib/site";
import { services } from "../lib/services";

const advantages = [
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

const faqs = [
  {
    question: "Que documentos devo preparar para pedir uma proposta?",
    answer: "Para uma primeira conversa, basta partilhar o sector, a dimensão aproximada da empresa, o serviço pretendido e o principal desafio. Só enviaremos uma lista de documentos depois de compreendermos o âmbito e com os cuidados de confidencialidade adequados."
  },
  {
    question: "A minha empresa é obrigada a realizar auditoria?",
    answer: "A obrigação depende do enquadramento legal, da dimensão, da actividade e da situação concreta da entidade. Podemos ajudar a analisar o caso, mas a avaliação deve ser confirmada com base na legislação em vigor e nos dados da empresa."
  },
  {
    question: "Prestam apoio em IVA e Imposto Industrial?",
    answer: "A consultoria fiscal pode abranger IVA, Imposto Industrial, retenções e organização de informação, de acordo com o serviço acordado. O âmbito e as obrigações aplicáveis são confirmados caso a caso."
  },
  {
    question: "Podem apoiar uma empresa que já está em actividade?",
    answer: "Sim. Podemos começar por compreender o estado dos registos e as necessidades actuais, identificar prioridades e acordar os passos seguintes. O trabalho concreto depende da informação disponível e do âmbito contratado."
  },
  {
    question: "Como é calculado o valor dos serviços?",
    answer: "A proposta é preparada depois de avaliarmos o serviço, o volume de trabalho, a periodicidade e a complexidade. Não publicamos preços genéricos porque cada empresa tem necessidades diferentes."
  },
  {
    question: "Que informação devo enviar pelo formulário?",
    answer: "Indique os seus contactos, a empresa, o serviço de interesse e uma breve descrição do que pretende. Evite incluir dados pessoais ou documentação confidencial nesta primeira mensagem."
  }
];

export function HomePage() {
  const [selectedService, setSelectedService] = useState("");
  const whatsappUrl = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de solicitar uma consulta/proposta.")}`
    : "";

  return (
    <>
      <Meta
        title="Contabilidade, Auditoria e Consultoria"
        description="Apoio contabilístico, fiscal e financeiro para empresas em Angola. Peça uma proposta adaptada à realidade do seu negócio."
      />
      <LocalBusinessSchema />
      <section className="hero-section">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="container-wide relative grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.08fr_.92fr] lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> CONTABILIDADE · AUDITORIA · CONSULTORIA</p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Decisões seguras começam com <span className="text-gold-light">contas claras.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Apoiamos empresas em Angola com rigor contabilístico, orientação fiscal e informação financeira para gerir com confiança.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contactos" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 font-semibold text-navy transition-colors hover:bg-[#c7a86c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:w-auto">
                Pedir Proposta <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl || "#contactos"}
                target={whatsappUrl ? "_blank" : undefined}
                rel={whatsappUrl ? "noreferrer" : undefined}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/35 px-5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <MessageCircle size={18} aria-hidden="true" /> Falar no WhatsApp
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-300">
              <LockKeyhole size={15} aria-hidden="true" /> Primeira conversa confidencial e sem compromisso.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="hero-art-card">
              <div className="hero-art-top">
                <span className="hero-art-kicker">VISÃO DE GESTÃO</span>
                <span className="hero-art-icon"><LineChart size={18} aria-hidden="true" /></span>
              </div>
              <div className="hero-art-title">Informação que ajuda a avançar.</div>
              <div className="hero-chart" aria-label="Ilustração decorativa de relatório financeiro">
                <div className="chart-labels"><span>Receitas</span><span>Custos</span></div>
                <div className="chart-lines">
                  <span /><span /><span /><span />
                </div>
                <div className="chart-bars" aria-hidden="true">
                  {[37, 55, 45, 70, 59, 78, 64, 87].map((height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="chart-months"><span>Jan</span><span>Mar</span><span>Mai</span><span>Jul</span></div>
              </div>
              <div className="hero-art-footer">
                <span><span className="status-dot" /> Acompanhamento estruturado</span>
                <span className="hero-art-footer-icon"><FileCheck2 size={16} aria-hidden="true" /></span>
              </div>
            </div>
            <div className="hero-float-note">
              <span className="hero-float-icon"><Check size={18} aria-hidden="true" /></span>
              <span><strong>Clareza em cada etapa</strong><small>Processo acompanhado</small></span>
            </div>
            <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          </div>
        </div>
        <a href="#indicadores" className="hero-scroll" aria-label="Descer para ver os indicadores">
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </section>

      <section id="indicadores" className="trust-strip">
        <div className="container-wide grid grid-cols-2 divide-x divide-slate-200 py-7 md:grid-cols-4">
          {[
            { label: "anos de experiência", icon: Award },
            { label: "clientes acompanhados", icon: UsersRound },
            { label: "sectores de actividade", icon: Layers3 },
            { label: "presença em Angola", icon: MapPin }
          ].map(({ label, icon: Icon }) => (
            <div key={label} className="trust-metric px-3 text-center sm:px-6">
              <span className="trust-metric-icon"><Icon size={17} strokeWidth={1.8} aria-hidden="true" /></span>
              <span className="trust-metric-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="servicos" className="section-padding scroll-mt-24">
        <div className="container-wide">
          <div className="section-heading">
            <p className="eyebrow">O QUE FAZEMOS</p>
            <h2>Serviços para cada etapa<br className="hidden sm:block" /> do seu negócio.</h2>
            <p>Do cumprimento das obrigações à informação que apoia decisões, com um âmbito ajustado às necessidades da sua empresa.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="service-card group" key={service.title}>
                  <div className="service-card-head">
                    <span className="service-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="service-number">0{index + 1}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <dl className="service-details">
                    <div><dt>Para quem</dt><dd>{service.audience}</dd></div>
                    <div><dt>O que inclui</dt><dd>{service.includes}</dd></div>
                    <div><dt>Resultado</dt><dd>{service.outcome}</dd></div>
                  </dl>
                  <a className="text-link mt-6" href="#contactos" onClick={() => setSelectedService(serviceOptions[index])}>
                    Conversar sobre este serviço <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-mist">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">PORQUÊ TRABALHAR CONNOSCO</p>
            <h2 className="section-title">Mais do que números. Um parceiro de confiança.</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Uma relação de trabalho sólida começa com escuta, transparência e expectativas bem definidas.
            </p>
            <a className="text-link mt-7" href="#sobre">
              Conheça a nossa abordagem <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map(({ icon: Icon, title, text }) => (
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
        <div className="container-wide">
          <div className="section-heading">
            <p className="eyebrow">COMO TRABALHAMOS</p>
            <h2>Um processo claro,<br className="hidden sm:block" /> do primeiro contacto à entrega.</h2>
          </div>
          <div className="process-grid mt-14">
            {[
              ["01", "Escutamos", "Compreendemos a actividade, os desafios e os objectivos da sua empresa."],
              ["02", "Analisamos", "Avaliamos o contexto e definimos o âmbito de trabalho adequado."],
              ["03", "Propomos", "Apresentamos uma proposta clara, com tarefas e condições acordadas."],
              ["04", "Acompanhamos", "Executamos o trabalho e mantemos comunicação sobre cada etapa."]
            ].map(([number, title, text]) => (
              <article key={number} className="process-step">
                <span className="process-number">{number}</span>
                <span className="process-line" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="section-padding bg-navy text-white scroll-mt-20">
        <div className="container-wide">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_.85fr]">
            <div>
              <p className="eyebrow eyebrow-light">SOBRE NÓS</p>
              <h2 className="section-title text-white">Rigor profissional.<br />Relações próximas.</h2>
              <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-300">
                <p>
                  A {site.company} nasceu com o propósito de apoiar empresas a gerir melhor a sua informação contabilística, fiscal e financeira. Trabalhamos ao lado dos gestores, com atenção ao contexto e à realidade de cada organização.
                </p>
                <p>
                  A nossa missão é prestar serviços profissionais com rigor, confidencialidade e comunicação clara, contribuindo para decisões mais informadas e para uma gestão responsável.
                </p>
                <p className="text-sm text-slate-400">[EXEMPLO — substituir pela história real, ano de fundação e percurso da empresa.]</p>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="about-principle">
                  <span>Missão</span>
                  <p>Apoiar organizações com informação fiável e serviço próximo.</p>
                </div>
                <div className="about-principle">
                  <span>Valores</span>
                  <p>Rigor, ética, confidencialidade e responsabilidade.</p>
                </div>
              </div>
            </div>
            <div className="team-panel">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow eyebrow-light">A EQUIPA</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">Profissionais dedicados.</h3>
                </div>
                <UsersRound className="mb-1 text-gold-light" size={27} aria-hidden="true" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["[FOTO]", "[NOME DO/A PROFISSIONAL]", "[CARGO / ÁREA]", "[QUALIFICAÇÕES]"],
                  ["[FOTO]", "[NOME DO/A PROFISSIONAL]", "[CARGO / ÁREA]", "[QUALIFICAÇÕES]"]
                ].map(([photo, name, role, qualifications], index) => (
                  <article key={`${name}-${index}`} className="team-card">
                    <div className="team-photo" role="img" aria-label="Espaço reservado para fotografia da equipa">
                      <span>{photo}</span>
                      <UsersRound size={32} strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <h4>{name}</h4>
                    <p className="team-role">{role}</p>
                    <p className="team-qualification">{qualifications}</p>
                  </article>
                ))}
              </div>
              <div className="team-credentials">
                <FileCheck2 size={17} aria-hidden="true" />
                <span>Certificações / filiações: <strong>[INDICAR APENAS CREDENCIAIS VERIFICADAS]</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="section-heading">
            <p className="eyebrow">O QUE DIZEM SOBRE NÓS</p>
            <h2>Relações construídas com confiança.</h2>
            <p>Os testemunhos abaixo são exemplos de apresentação. Substitua-os por comentários autorizados dos seus clientes.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["“[EXEMPLO] A equipa ajudou-nos a organizar melhor os nossos processos e a compreender a informação financeira.”", "[NOME DO/A CLIENTE]", "[CARGO], [EMPRESA]"],
              ["“[EXEMPLO] Tivemos um acompanhamento claro e uma comunicação sempre directa ao longo do trabalho.”", "[NOME DO/A CLIENTE]", "[CARGO], [EMPRESA]"],
              ["“[EXEMPLO] O apoio recebido contribuiu para decisões mais informadas na gestão da empresa.”", "[NOME DO/A CLIENTE]", "[CARGO], [EMPRESA]"]
            ].map(([quote, person, role], index) => (
              <figure className="testimonial-card" key={`${person}-${index}`}>
                <div className="testimonial-stars" aria-label="Classificação demonstrativa">★★★★★</div>
                <blockquote>{quote}</blockquote>
                <figcaption><strong>{person}</strong><span>{role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="recursos" className="section-padding bg-mist scroll-mt-20">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="section-heading !mx-0 !text-left">
              <p className="eyebrow">RECURSOS PARA EMPRESAS</p>
              <h2>Ideias práticas para gerir melhor.</h2>
              <p>Conteúdo demonstrativo para informar e apoiar gestores de PMEs.</p>
            </div>
            <span className="mb-1 inline-flex items-center gap-2 text-xs font-medium text-slate-500"><CircleHelp size={15} /> Exemplos a rever antes de publicar</span>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {articles.map((article, index) => (
              <article className="article-card" key={article.slug}>
                <div className={`article-art article-art-${index + 1}`} aria-hidden="true">
                  {index === 0 ? <WalletCards /> : index === 1 ? <ShieldCheck /> : <Landmark />}
                  <span>NOTA DE GESTÃO</span>
                </div>
                <div className="article-card-content">
                  <div className="article-meta"><span>{article.category}</span><span>{article.readingTime}</span></div>
                  <h3><Link to={`/recursos/${article.slug}`}>{article.title}</Link></h3>
                  <p>{article.excerpt}</p>
                  <Link className="text-link mt-5" to={`/recursos/${article.slug}`}>
                    Ler artigo <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow">
          <div className="section-heading">
            <p className="eyebrow">PERGUNTAS FREQUENTES</p>
            <h2>Respostas para começar.</h2>
            <p>Tem uma dúvida específica? Fale connosco sobre a realidade da sua empresa.</p>
          </div>
          <div className="faq-list mt-9">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="faq-item" open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contactos" className="section-padding contact-section scroll-mt-20">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">FALE CONNOSCO</p>
              <h2 className="section-title text-white">Vamos conversar sobre a sua empresa?</h2>
              <p className="mt-5 leading-7 text-slate-300">
                Partilhe connosco o que precisa. A nossa equipa entrará em contacto para compreender melhor o seu pedido e os próximos passos.
              </p>
              <div className="mt-9 grid gap-5">
                <ContactDetail icon={MapPin} label="Morada" value={`${site.address}`} />
                <ContactDetail icon={Phone} label="Telefone" value={site.phone} />
                <ContactDetail icon={Mail} label="Email" value={site.email} />
                <ContactDetail icon={Clock3} label="Horário" value={site.hours} />
              </div>
              <a
                className="contact-whatsapp mt-8"
                href={whatsappUrl || "#contact-form"}
                target={whatsappUrl ? "_blank" : undefined}
                rel={whatsappUrl ? "noreferrer" : undefined}
              >
                <MessageCircle size={19} aria-hidden="true" />
                {whatsappUrl ? "Falar pelo WhatsApp" : "Configure o WhatsApp para activar"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <div className="map-placeholder mt-9">
                <MapPin size={20} aria-hidden="true" />
                <div><strong>{site.city}, Angola</strong><span>Mapa demonstrativo — actualizar com a morada exacta.</span></div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.city}, Angola`)}`} target="_blank" rel="noreferrer" aria-label="Abrir localização no Google Maps">
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <ContactForm selectedService={selectedService} onServiceChange={setSelectedService} />
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container-wide flex flex-col items-center justify-between gap-6 py-11 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.14em] text-gold">O próximo passo é simples</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">Peça uma conversa inicial com a nossa equipa.</h2>
          </div>
          <a href="#contactos" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy px-5 font-semibold text-white transition-colors hover:bg-[#173c65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2">Pedir uma proposta <ArrowRight size={17} /></a>
        </div>
      </section>
    </>
  );
}

function ContactDetail({
  icon: Icon,
  label,
  value
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="contact-detail">
      <span className="contact-detail-icon"><Icon size={18} aria-hidden="true" /></span>
      <span><small>{label}</small><strong>{value}</strong></span>
    </div>
  );
}

