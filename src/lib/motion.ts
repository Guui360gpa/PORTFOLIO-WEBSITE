// Entrance motion (DESIGN.md §7): reveal + 60ms stagger, masked titles and a
// one-off "decoding" effect on mono labels. Everything is skipped under
// prefers-reduced-motion (the <html class="motion"> flag is never set).

const STAGGER_MS = 60;
const MAX_STAGGER = 10;
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·_<>';

function decode(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: { node: Text; text: string }[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n as Text;
    if (t.data.trim()) nodes.push({ node: t, text: t.data });
  }
  const duration = 700;
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    for (const { node, text } of nodes) {
      const settled = Math.floor(text.length * p);
      let out = text.slice(0, settled);
      for (let i = settled; i < text.length; i++) {
        const c = text[i] ?? '';
        out += c.trim() ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : c;
      }
      node.data = out;
    }
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initMotion() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;

  // Stagger children of [data-stagger] containers.
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((list) => {
    Array.from(list.children).forEach((child, i) => {
      const el = child as HTMLElement;
      el.dataset.reveal = '';
      el.style.setProperty('--delay', `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
    });
  });

  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-mask], [data-decode]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        if (el.hasAttribute('data-decode')) decode(el);
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => io.observe(el));
}
