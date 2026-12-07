// Source of truth: PORTFOLIO_DADOS.md §6 (Experiência).

export interface Experience {
  organization: string;
  organizationDetail: string;
  role: string;
  period: string;
  current: boolean;
  highlights: readonly string[];
  tech: readonly string[];
}

export const experiences: readonly Experience[] = [
  {
    organization: 'ASA',
    organizationDetail: 'Projeto empreendedor de consultoria',
    role: 'Sócio e Desenvolvedor',
    period: '2026',
    current: false, // PORTFOLIO_DADOS.md only says "2026"
    highlights: [
      'Sócio em um projeto em fase inicial, responsável pela parte técnica e de dados.',
      'Extraí uma base de leads para planilhas do Excel e organizei as informações para contato.',
      'Desenvolvi uma automação em Python para enviar e-mails personalizados a cada lead.',
      'Conduzi uma pesquisa de campo sobre a satisfação de empresas com serviços de consultoria, para validar a proposta do projeto.',
    ],
    tech: ['Python', 'Excel'],
  },
];
