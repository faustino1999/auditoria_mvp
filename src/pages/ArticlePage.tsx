import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { Meta } from "../components/Meta";
import { articles } from "../lib/articles";

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <section className="legal-page">
        <div className="container-narrow py-20">
          <h1>Artigo não encontrado</h1>
          <Link className="text-link mt-6" to="/#recursos">Voltar aos recursos <ArrowRight size={16} /></Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <Meta title={article.title} description={article.excerpt} path={`/recursos/${article.slug}`} />
      <article className="article-page">
        <div className="container-narrow">
          <Link className="back-link" to="/#recursos"><ArrowLeft size={16} /> Voltar aos recursos</Link>
          <p className="eyebrow mt-10">{article.category} · CONTEÚDO DE EXEMPLO</p>
          <h1>{article.title}</h1>
          <p className="article-lead">{article.excerpt}</p>
          <div className="article-byline"><Clock3 size={15} /> {article.readingTime} <span>·</span> [DATA DE PUBLICAÇÃO]</div>
          <div className="article-body">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="article-contact-cta">
            <div><strong>Precisa de apoio para a sua empresa?</strong><span>Converse com a nossa equipa sobre a sua situação.</span></div>
            <Link to="/#contactos" className="article-cta-link">Falar connosco <ArrowRight size={16} /></Link>
          </div>
        </div>
      </article>
    </>
  );
}
