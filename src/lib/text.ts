const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Minimal inline markdown: escapes HTML and turns **bold** into <strong>. */
export const inlineMd = (s: string) =>
  escape(s).replace(/\*\*(.+?)\*\*/g, '<strong class="font-medium text-text-1">$1</strong>');
