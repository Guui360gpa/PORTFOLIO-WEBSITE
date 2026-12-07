// One-page section map (CLAUDE.md › "Seções do site"). Index drives the "NN / 08" headers.

export interface Section {
  id: string;
  index: number;
  name: string;
  /** Display title (display-l) of the section header. */
  title: string;
  /** Shown in the top navigation. */
  nav: boolean;
}

export const sections: readonly Section[] = [
  { id: 'inicio', index: 1, name: 'Início', title: 'Início', nav: false },
  { id: 'sobre', index: 2, name: 'Sobre', title: 'Sobre mim', nav: true },
  { id: 'areas', index: 3, name: 'Áreas', title: 'Áreas de atuação', nav: false },
  { id: 'competencias', index: 4, name: 'Competências', title: 'Competências', nav: false },
  { id: 'projetos', index: 5, name: 'Projetos', title: 'Projetos', nav: true },
  { id: 'experiencia', index: 6, name: 'Experiência', title: 'Experiência', nav: true },
  { id: 'formacao', index: 7, name: 'Formação', title: 'Formação & Certificações', nav: false },
  { id: 'contato', index: 8, name: 'Contato', title: 'Vamos conversar', nav: true },
];

export const sectionTotal = sections.length;

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const navSections = sections.filter((s) => s.nav);

export const getSection = (id: string): Section => {
  const s = sections.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown section: ${id}`);
  return s;
};
