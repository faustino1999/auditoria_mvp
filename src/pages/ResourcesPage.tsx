import { ArrowRight, Landmark, ShieldCheck, WalletCards } from "lucide-react";
import { Link } from "react-router-dom";
import { Meta } from "../components/Meta";
import { articles } from "../lib/articles";

const articleIcons = [WalletCards, ShieldCheck, Landmark];

export function ResourcesPage() {
  return (
    <>
      <Meta
        title="Recursos para Empresas"
        description="Artigos de exemplo sobre organização contabilística, auditoria e rotina fiscal para pequenas e médias empresas em Angola."
        path="/recursos"
      />
      <section className="page-intro">
        <div className="container-wide">
          <p className="eyebrow">RECURSOS PARA EMPRESAS</p>
          <h1>Informação prática para gerir melhor.</h1>
          <p>Artigos para apoiar gestores de PMEs a organizar informação, preparar processos e acompanhar temas importantes do negócio.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="resources-notice">
            <span className="resources-notice-icon">i</span>
            <p><strong>Conteúdo demonstrativo.</strong> Os artigos abaixo são exemplos editoriais. Revise e confirme prazos, procedimentos e enquadramento legal junto das fontes oficiais antes de publicar.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => {
              const Icon = articleIcons[index % articleIcons.length];
              return (
                <article className="article-card" key={article.slug}>
                  <div className={`article-art article-art-${index + 1}`} aria-hidden="true">
                    <Icon />
                    <span>NOTA DE GESTÃO</span>
                  </div>
                  <div className="article-card-content">
                    <div className="article-meta"><span>{article.category}</span><span>{article.readingTime}</span></div>
                    <h2><Link to={`/recursos/${article.slug}`}>{article.title}</Link></h2>
                    <p>{article.excerpt}</p>
                    <Link className="text-link mt-5" to={`/recursos/${article.slug}`}>
                      Ler artigo <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
