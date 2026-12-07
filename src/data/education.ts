// Source of truth: PORTFOLIO_DADOS.md §5 (Formação) and §7 (Cursos e certificações).

export interface Degree {
  course: string;
  institution: string;
  period: string;
  status: string;
  current: boolean;
}

export const degrees: readonly Degree[] = [
  {
    course: 'Superior Técnico (Tecnólogo) em Desenvolvimento de Software Multiplataforma',
    institution: 'FATEC Osasco',
    period: '2026 — previsão final de 2028',
    status: 'Cursando o 2º semestre',
    current: true,
  },
  {
    course: 'Ensino Médio',
    institution: 'Colégio Nossa Senhora da Misericórdia',
    period: 'Concluído em 2025',
    status: 'Concluído',
    current: false,
  },
];

export const academicSubjects: readonly string[] = [
  'Estrutura de Dados (Java e Python)',
  'Banco de Dados',
  'Teoria dos Conjuntos',
  'Programação Java',
];

export type CourseStatus = 'Concluído' | 'Em andamento';

export interface Course {
  name: string;
  institution: string;
  status: CourseStatus;
}

/** Listed only: no certificate links or buttons (decision in PORTFOLIO_DADOS.md §7). */
export const courses: readonly Course[] = [
  { name: 'Carreira Backend Java', institution: 'Alura', status: 'Em andamento' },
  { name: 'Java: Persistência de dados e consultas com Spring Data JPA', institution: 'Alura', status: 'Concluído' },
  { name: 'SOLID com Java', institution: 'Alura', status: 'Concluído' },
  { name: 'Git e GitHub', institution: 'Alura', status: 'Concluído' },
  { name: 'PostgreSQL / SQL e Banco de Dados', institution: 'Alura', status: 'Concluído' },
  { name: 'Formação Avançando em Java', institution: 'Alura', status: 'Concluído' },
  { name: 'Java Foundations', institution: 'Oracle', status: 'Concluído' },
  { name: 'Lógica de Programação e Python', institution: 'SENAC', status: 'Concluído' },
  { name: 'Excel e Power BI', institution: 'Bradesco (Fundação Bradesco)', status: 'Concluído' },
  { name: 'Python', institution: 'Curso em Vídeo', status: 'Concluído' },
  { name: 'HTML5 e CSS3', institution: 'Curso em Vídeo', status: 'Concluído' },
];
