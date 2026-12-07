// In-page anchors + `content-visibility: auto`: sections above the target only
// have an estimated height until rendered, so a plain jump can land off target.
// Jump, then re-align for a few frames until the target settles.

function settle(target: HTMLElement, frames = 8) {
  let last = Number.NaN;
  const step = (left: number) => {
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    const top = target.getBoundingClientRect().top;
    if (left > 0 && Math.abs(top - last) > 1) {
      last = top;
      requestAnimationFrame(() => step(left - 1));
    }
  };
  step(frames);
}

export function initAnchors() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute('href')?.slice(1);
    if (!link || !id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    history.pushState(null, '', `#${id}`);
    settle(target);
    // Move focus for keyboard and screen-reader users without scrolling again.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  const initial = location.hash.slice(1);
  const target = initial ? document.getElementById(decodeURIComponent(initial)) : null;
  if (target) requestAnimationFrame(() => settle(target));
}
