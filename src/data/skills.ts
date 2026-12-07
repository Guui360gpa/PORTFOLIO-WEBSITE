// Source of truth: PORTFOLIO_DADOS.md §4 (Competências).

export interface Skill {
  name: string;
  /** simple-icons slug (rendered monochrome). Omitted when no icon exists. */
  icon?: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  skills: readonly Skill[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: 'linguagens',
    name: 'Linguagens',
    skills: [
      { name: 'Java', icon: 'openjdk' },
      { name: 'SQL / T-SQL' },
      { name: 'Python', icon: 'python' },
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    id: 'backend',
    name: 'Back-end',
    skills: [
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Spring Data JPA', icon: 'spring' },
      { name: 'Hibernate', icon: 'hibernate' },
      { name: 'Lombok' },
      { name: 'API REST' },
      { name: 'JSON', icon: 'json' },
      { name: 'HTTP' },
      { name: 'Maven', icon: 'apachemaven' },
    ],
  },
  {
    id: 'seguranca',
    name: 'Segurança e validação',
    skills: [
      { name: 'Spring Security', icon: 'springsecurity' },
      { name: 'JWT (+ refresh token)', icon: 'jsonwebtokens' },
      { name: 'Bean Validation' },
    ],
  },
  {
    id: 'bancos',
    name: 'Bancos de dados',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQL Server', icon: 'microsoftsqlserver' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Modelagem relacional' },
      { name: 'JOINs' },
      { name: 'Views' },
      { name: 'CTEs' },
      { name: 'Stored Procedures' },
      { name: 'Functions' },
      { name: 'Triggers' },
      { name: 'Transações' },
      { name: 'Tratamento de erros' },
      { name: 'Índices e otimização' },
    ],
  },
  {
    id: 'dados',
    name: 'Dados & BI',
    skills: [
      { name: 'Power BI', icon: 'powerbi' },
      { name: 'Excel', icon: 'microsoftexcel' },
      { name: 'Python (automação)', icon: 'python' },
      { name: 'SSMS' },
    ],
  },
  {
    id: 'desenvolvimento',
    name: 'Desenvolvimento',
    skills: [
      { name: 'POO' },
      { name: 'SOLID' },
      { name: 'Design Patterns' },
      { name: 'Clean Code' },
      { name: 'Arquitetura em camadas (Controller → Service → Repository)' },
      { name: 'GitFlow' },
      { name: 'UML' },
      { name: 'Estruturas de Dados' },
      { name: 'Algoritmos (LeetCode)', icon: 'leetcode' },
    ],
  },
  {
    id: 'ferramentas',
    name: 'Ferramentas e DevOps',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker / Docker Compose', icon: 'docker' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Swagger/OpenAPI', icon: 'swagger' },
      { name: 'IntelliJ IDEA', icon: 'intellijidea' },
    ],
  },
  {
    id: 'testes',
    name: 'Testes',
    skills: [{ name: 'JUnit 5', icon: 'junit5' }, { name: 'Mockito' }],
  },
  {
    id: 'ia',
    name: 'Inteligência Artificial',
    skills: [
      { name: 'Claude Code', icon: 'claude' },
      { name: 'Codex', icon: 'openai' },
      { name: 'ChatGPT', icon: 'openai' },
      { name: 'Google Gemini', icon: 'googlegemini' },
      { name: 'Prompt Engineering' },
      { name: 'Context Engineering' },
    ],
  },
];

export const softSkills: readonly string[] = [
  'Resolução de problemas',
  'Organização',
  'Comunicação efetiva',
  'Proatividade',
  'Vontade de aprender',
  'Trabalho em equipe',
];
