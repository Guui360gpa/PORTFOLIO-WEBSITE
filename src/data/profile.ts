// Source of truth: PORTFOLIO_DADOS.md §1 (identity), §2 (about) and §3 (areas).

export interface FocusArea {
  id: 'backend' | 'dados';
  name: string;
  items: readonly string[];
}

export const profile = {
  name: 'Guilherme Paiva Alves',
  shortName: 'Guilherme Paiva',
  initials: 'GPA',
  title: 'Desenvolvedor Backend Java',
  dataTitle: 'Análise de Dados & BI',
  tagline: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL'],
  dataTagline: ['SQL', 'Python', 'Excel', 'Power BI'],
  impact: 'Construo APIs REST robustas com Java e Spring Boot — e transformo dados em decisões.',
  status: 'Em busca da primeira oportunidade (estágio / júnior)',
  hero: {
    availability: 'Disponível para estágio',
    headline: ['Construindo', 'APIs que', 'sustentam dados'],
    verbs: ['Modelar', 'Integrar', 'Entregar'],
  },
  coordinates: '23.5329° S, 46.7919° W',
  location: {
    city: 'Osasco',
    region: 'SP',
    country: 'Brasil',
    countryCode: 'BR',
    timeZone: 'America/Sao_Paulo',
  },
  email: 'guipaiva.alves14@gmail.com',
  /**
   * Phone / WhatsApp. Public by decision (CLAUDE.md › Privacidade), but it must
   * never be rendered as plain text in static HTML: components assemble it on
   * the client from these digits.
   */
  phone: {
    display: '(11) 91273-1727',
    e164: '5511912731727',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/guilherme-paiva-alves/',
    github: 'https://github.com/Guui360gpa',
  },
  cv: {
    backend: {
      label: 'Backend Java',
      href: '/cv/curriculo-guilherme-paiva-backend-java.pdf',
    },
    dados: {
      label: 'Dados & BI',
      href: '/cv/curriculo-guilherme-paiva-dados-bi.pdf',
    },
  },
  photo: {
    src: '/images/profile.webp',
    alt: 'Foto de Guilherme Paiva Alves em preto e branco',
    width: 540,
    height: 540,
  },
  languages: [
    { name: 'Português', level: 'nativo/fluente' },
    { name: 'Inglês', level: 'básico/intermediário' },
  ],
  about: [
    'Sou estudante de **Desenvolvimento de Software Multiplataforma na FATEC Osasco**, com foco em desenvolvimento back-end usando Java, Spring Boot, APIs REST e bancos de dados relacionais.',
    'Tenho experiência prática em projetos acadêmicos e pessoais: APIs RESTful, autenticação e autorização com Spring Security e JWT, persistência com Spring Data JPA/Hibernate, consumo de APIs externas, conteinerização com Docker e boas práticas como POO, SOLID e Design Patterns.',
    'Também tenho base em **dados e BI** — SQL avançado, Python, Excel e Power BI — para extrair, tratar e visualizar informações que apoiem a tomada de decisão.',
    'Uso ferramentas de **IA** (Claude Code, Codex, Gemini) no meu fluxo de desenvolvimento, aplicando Prompt e Context Engineering.',
    'Busco minha primeira oportunidade profissional em tecnologia, com interesse em back-end Java e dados.',
  ],
  currentFocus: 'Spring Boot, arquitetura de software e testes automatizados (JUnit e Mockito).',
  areas: [
    {
      id: 'backend',
      name: 'Backend Java',
      items: [
        'APIs REST com Spring Boot',
        'Segurança com Spring Security + JWT',
        'Persistência com JPA/Hibernate',
        'Docker, Swagger, testes',
      ],
    },
    {
      id: 'dados',
      name: 'Dados & BI',
      items: [
        'Modelagem e consultas SQL avançadas',
        'Python para automação e tratamento de dados',
        'Excel e Power BI para indicadores e dashboards',
        'SQL Server / T-SQL (procedures, triggers, views)',
      ],
    },
  ] satisfies readonly FocusArea[],
} as const;

export type Profile = typeof profile;
