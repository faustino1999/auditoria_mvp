import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Meta } from "../components/Meta";
import { site } from "../lib/site";

interface LegalPageProps {
  kind: "privacy" | "terms";
}

export function LegalPage({ kind }: LegalPageProps) {
  const isPrivacy = kind === "privacy";
  const title = isPrivacy ? "Política de Privacidade" : "Termos de Uso";

  return (
    <>
      <Meta title={title} description={`${title} — ${site.company}. Texto-base para revisão e adaptação antes da publicação.`} path={isPrivacy ? "/privacidade" : "/termos"} />
      <article className="legal-page">
        <div className="container-narrow">
          <Link className="back-link" to="/"><ArrowLeft size={16} /> Voltar ao início</Link>
          <p className="eyebrow mt-10">INFORMAÇÃO LEGAL · TEXTO-BASE EDITÁVEL</p>
          <h1>{title}</h1>
          <p className="legal-updated">Última actualização: [DATA]</p>
          <div className="legal-notice">
            Este é um texto-base demonstrativo, não aconselhamento jurídico. Substitua os campos entre parênteses rectos e solicite revisão jurídica antes de publicar ou recolher dados.
          </div>
          {isPrivacy ? <PrivacyContent /> : <TermsContent />}
          <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
            Dúvidas? Contacte-nos através de <a href={`mailto:${site.email}`} className="font-semibold text-navy underline">{site.email}</a>.
          </p>
        </div>
      </article>
    </>
  );
}

function PrivacyContent() {
  return (
    <div className="legal-content">
      <h2>1. Responsável pelo tratamento</h2>
      <p>A [NOME DA EMPRESA], com sede em [MORADA COMPLETA], [CIDADE], Angola, é responsável pelo tratamento dos dados pessoais recolhidos através deste website. Para questões relacionadas com privacidade, contacte [EMAIL DE PRIVACIDADE].</p>
      <h2>2. Dados recolhidos e finalidade</h2>
      <p>O formulário de contacto recolhe nome, empresa, endereço de email, telefone, serviço de interesse e mensagem. Estes dados são usados para responder ao pedido e, quando aplicável, preparar uma proposta. Não envie documentos confidenciais ou dados pessoais de terceiros pelo formulário inicial.</p>
      <h2>3. Fundamento e conservação</h2>
      <p>O tratamento será efectuado com base no pedido de contacto e nos fundamentos legais aplicáveis. Os dados serão conservados apenas pelo período necessário para responder ao pedido, gerir a relação profissional e cumprir obrigações legais, de acordo com a política interna de conservação [DESCREVER PRAZOS E CRITÉRIOS].</p>
      <h2>4. Acesso e partilha</h2>
      <p>O acesso aos pedidos é limitado a pessoas autorizadas. Os dados podem ser tratados por fornecedores técnicos necessários à operação do website, incluindo a plataforma Supabase, sujeitos às condições contratuais aplicáveis. Não vendemos os dados dos visitantes.</p>
      <h2>5. Segurança</h2>
      <p>Adoptamos medidas técnicas e organizativas adequadas para proteger os dados. Nenhum sistema de transmissão ou armazenamento pode ser garantido como absolutamente seguro.</p>
      <h2>6. Direitos e contacto</h2>
      <p>Para exercer direitos aplicáveis ou solicitar esclarecimentos, contacte [EMAIL DE PRIVACIDADE] e indique o seu pedido. A resposta será dada nos termos da legislação aplicável em Angola.</p>
      <h2>7. Cookies e alterações</h2>
      <p>Este website não utiliza cookies publicitários de forma intencional. Se forem adicionadas ferramentas analíticas, actualize esta política e implemente os mecanismos de consentimento necessários. A versão vigente será publicada nesta página.</p>
    </div>
  );
}

function TermsContent() {
  return (
    <div className="legal-content">
      <h2>1. Identificação e aceitação</h2>
      <p>Este website é operado pela [NOME DA EMPRESA], com sede em [MORADA COMPLETA], [CIDADE], Angola. Ao utilizar o website, o visitante aceita estes termos, sujeitos à legislação aplicável.</p>
      <h2>2. Natureza da informação</h2>
      <p>Os conteúdos têm carácter geral e informativo. Não constituem aconselhamento contabilístico, fiscal, jurídico ou financeiro, nem substituem uma análise individual da situação do visitante. Obrigações e prazos devem ser confirmados junto das entidades competentes.</p>
      <h2>3. Pedido de contacto e proposta</h2>
      <p>O envio do formulário não cria, por si só, uma relação profissional nem garante a aceitação de um serviço. Qualquer trabalho depende da análise do pedido e de acordo escrito sobre o âmbito, condições e responsabilidades.</p>
      <h2>4. Propriedade intelectual</h2>
      <p>Salvo indicação em contrário, os textos, elementos gráficos e identidade deste website pertencem a [NOME DA EMPRESA] ou são utilizados com autorização. Não copie nem reutilize estes materiais sem autorização prévia.</p>
      <h2>5. Disponibilidade e ligações</h2>
      <p>Procuramos manter a informação actualizada, mas não garantimos disponibilidade contínua nem ausência de erros. As ligações a websites externos são disponibilizadas para conveniência; não controlamos os seus conteúdos ou políticas.</p>
      <h2>6. Alterações e contacto</h2>
      <p>Estes termos podem ser actualizados. A versão mais recente será publicada nesta página, com a data da última actualização. Para questões, contacte [EMAIL DE CONTACTO].</p>
    </div>
  );
}
