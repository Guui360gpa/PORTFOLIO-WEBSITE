// "Impacto" block (DESIGN.md §6): every number is counted from the data, never typed by hand.
import { getCollection } from 'astro:content';
import { courses } from './education';
import { skillGroups } from './skills';

export interface ImpactItem {
  value: number;
  unit: string;
  description: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

export async function getImpact(): Promise<ImpactItem[]> {
  const projects = await getCollection('projects');
  const byCategory = (c: 'backend' | 'dados' | 'estudos') =>
    projects.filter((p) => p.data.category === c).length;

  const completedCourses = courses.filter((c) => c.status === 'Concluído').length;
  const skillCount = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);

  return [
    {
      value: projects.length,
      unit: 'Repositórios',
      description: 'Projetos públicos no GitHub, do back-end aos estudos de algoritmos.',
    },
    {
      value: byCategory('backend'),
      unit: 'Projetos back-end',
      description: 'APIs REST e integrações com Java e Spring Boot.',
    },
    {
      value: byCategory('dados'),
      unit: 'Bancos SQL',
      description: 'Bancos de dados relacionais modelados em SQL Server.',
    },
    {
      value: courses.length,
      unit: 'Cursos e certificações',
      description: `${completedCourses} concluídos, entre Alura, Oracle, SENAC e Fundação Bradesco.`,
    },
    {
      value: skillCount,
      unit: 'Competências',
      description: `Distribuídas em ${skillGroups.length} categorias, incluindo IA.`,
    },
    {
      value: byCategory('estudos'),
      unit: 'Estudos',
      description: 'Repositórios de estruturas de dados, padrões de projeto e algoritmos.',
    },
  ];
}

export { pad };
