export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  paragraphs: string[];
}

export const articles: Article[] = [
  {
    slug: "organizacao-contabil-pme",
    category: "Gestão",
    title: "Uma rotina contabilística organizada começa nos documentos",
    excerpt:
      "Práticas simples para manter os registos da sua empresa mais claros e facilitar o acompanhamento do negócio.",
    readingTime: "4 min de leitura",
    paragraphs: [
      "Este conteúdo é um exemplo editorial e deve ser revisto antes da publicação.",
      "Uma rotina regular de organização ajuda a empresa a reunir facturas, recibos, extractos bancários, contratos e comprovativos de pagamento. Guardar os documentos por período e categoria facilita a conferência e reduz o tempo necessário para esclarecer dúvidas.",
      "Defina quem recolhe e valida cada documento, estabeleça um calendário interno e mantenha um arquivo digital com cópias legíveis. O método deve ser adequado ao volume e à actividade da empresa.",
      "As obrigações e os documentos necessários variam conforme o enquadramento da empresa. Confirme sempre os requisitos aplicáveis com um profissional habilitado e com as entidades competentes."
    ]
  },
  {
    slug: "preparar-auditoria",
    category: "Auditoria",
    title: "Como preparar a empresa para uma auditoria",
    excerpt:
      "O que organizar antes do trabalho de auditoria para tornar o processo mais claro e eficiente.",
    readingTime: "5 min de leitura",
    paragraphs: [
      "Este conteúdo é um exemplo editorial e não substitui aconselhamento profissional.",
      "Comece por identificar o período e o âmbito do trabalho, os responsáveis internos e os documentos disponíveis. Um ponto de contacto central ajuda a organizar pedidos de informação e a acompanhar respostas.",
      "Reúna demonstrações financeiras, registos contabilísticos, contratos, extractos e documentação de suporte relevante. Registe também as questões pendentes e as alterações importantes ocorridas no período.",
      "Os requisitos de auditoria dependem da legislação em vigor, do sector e da situação concreta da entidade. Confirme o enquadramento antes de definir o calendário e o âmbito."
    ]
  },
  {
    slug: "rotina-fiscal",
    category: "Fiscalidade",
    title: "Uma rotina fiscal previsível para a sua PME",
    excerpt:
      "Como acompanhar responsabilidades e preparar a informação fiscal sem depender de lembretes de última hora.",
    readingTime: "4 min de leitura",
    paragraphs: [
      "Este conteúdo é um exemplo editorial. Prazos, taxas e procedimentos devem ser confirmados junto das fontes oficiais antes da publicação.",
      "Mantenha uma lista das obrigações aplicáveis à actividade da empresa, os documentos de suporte e os responsáveis por cada tarefa. Reveja a lista quando houver alterações na actividade ou no enquadramento da empresa.",
      "A conciliação periódica dos registos e a preparação antecipada da documentação permitem identificar informação em falta com tempo para a esclarecer.",
      "O calendário fiscal pode variar conforme o imposto, o regime e a situação da empresa. Consulte a Administração Geral Tributária (AGT) ou um profissional qualificado para confirmar as obrigações e os prazos actuais."
    ]
  }
];
