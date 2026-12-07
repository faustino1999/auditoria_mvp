import {
  BriefcaseBusiness,
  FileText,
  Landmark,
  LineChart,
  ShieldCheck,
  UsersRound
} from "lucide-react";

export const services = [
  {
    title: "Contabilidade e escrituração",
    icon: FileText,
    audience: "Para empresas que procuram registos consistentes e uma visão clara da sua actividade.",
    includes: "Organização documental, lançamentos, reconciliações e preparação de informação contabilística.",
    outcome: "Mais controlo sobre a informação financeira e apoio à tomada de decisão."
  },
  {
    title: "Auditoria e revisão de contas",
    icon: ShieldCheck,
    audience: "Para empresas que necessitam de auditoria, revisão independente ou maior confiança nos seus relatos.",
    includes: "Planeamento do trabalho, análise de evidência e comunicação de conclusões dentro do âmbito acordado.",
    outcome: "Uma avaliação estruturada dos registos e dos controlos relevantes."
  },
  {
    title: "Consultoria fiscal",
    icon: Landmark,
    audience: "Para organizações que precisam de compreender e acompanhar as suas obrigações fiscais.",
    includes: "Apoio relacionado com IVA, Imposto Industrial, retenções e organização de informação fiscal.",
    outcome: "Mais previsibilidade e melhor preparação para cumprir as responsabilidades aplicáveis."
  },
  {
    title: "Constituição e legalização de empresas",
    icon: BriefcaseBusiness,
    audience: "Para empreendedores e empresas em fase de constituição ou regularização.",
    includes: "Orientação documental e acompanhamento dos passos acordados no processo.",
    outcome: "Um processo mais organizado, alinhado com os requisitos aplicáveis."
  },
  {
    title: "Processamento salarial e obrigações laborais/INSS",
    icon: UsersRound,
    audience: "Para empresas que querem organizar o processamento salarial e as tarefas recorrentes.",
    includes: "Preparação de salários, mapas de apoio e acompanhamento das obrigações acordadas.",
    outcome: "Mais consistência na informação salarial e nos processos de suporte."
  },
  {
    title: "Consultoria financeira e relatórios de gestão",
    icon: LineChart,
    audience: "Para gestores que precisam de transformar números em informação útil para decidir.",
    includes: "Análise financeira, indicadores e relatórios de gestão ajustados às necessidades do negócio.",
    outcome: "Uma leitura mais clara do desempenho e das prioridades da empresa."
  }
];
